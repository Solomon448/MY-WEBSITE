import React, { useEffect } from 'react';
import { Project, Service } from '../types';

interface SeoHeadProps {
  selectedProject: Project | null;
  selectedService: Service | null;
  aboutModalOpen: boolean;
}

const DEFAULT_TITLE = 'Solomon Elijah (ELIJDEV) – Web Designer & Shopify Specialist';
const DEFAULT_DESCRIPTION =
  'High-converting Shopify stores, custom WordPress websites, and WhatsApp AI automation by Solomon Elijah. Book a strategy call to grow your business.';

function upsertMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attributeName}="${attributeValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  selectedProject,
  selectedService,
  aboutModalOpen,
}) => {
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    upsertCanonicalLink(canonicalUrl);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:url', canonicalUrl);
  }, []);

  useEffect(() => {
    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESCRIPTION;

    if (selectedProject) {
      title = `${selectedProject.title} | Solomon Elijah (ELIJDEV)`;
      description = selectedProject.description;
    } else if (selectedService) {
      title = `${selectedService.title} | Solomon Elijah (ELIJDEV)`;
      description = selectedService.shortDescription;
    } else if (aboutModalOpen) {
      title = 'About Solomon Elijah | Web Designer & Shopify Specialist';
      description =
        'Learn about Solomon Elijah (ELIJDEV) — 5+ years crafting conversion-focused Shopify stores, WordPress platforms, and digital growth systems.';
    }

    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
  }, [selectedProject, selectedService, aboutModalOpen]);

  return null;
};

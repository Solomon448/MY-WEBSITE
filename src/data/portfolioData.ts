import { Project, Service, Testimonial, ProcessStep, MarqueeShowcaseItem } from '../types';

export const HERO_IMAGE = 'https://res.cloudinary.com/akfcvfrw/image/upload/v1785896302/Untitled_design__10_-removebg-preview_zhmqs4.png';

export const PROJECTS: Project[] = [
  {
    id: 'mteriaal-modaz-fashion',
    title: 'Mteriaal & Modaz Fashion',
    category: 'SHOPIFY • FASHION ECOMMERCE',
    categoryTag: 'SHOPIFY',
    description: 'An editorial fashion storefront combining lookbook storytelling, studio hardware mockups, and conversion-focused product discovery.',
    desktopImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293898/Mteriaal_Fashion_Website_Monitor_in_Greenery_l7uyyk.png',
    mobileImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1785854041/new_3_screen_r2xsfn.png',
    galleryImages: [
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293898/Mteriaal_Fashion_Website_Monitor_in_Greenery_l7uyyk.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293887/Mteriaal_Monitor_Studio_Mockup_pn8sok.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1785854042/F_screen_jp8t3t.png',
    ],
    videoUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796294303/Modaz_Scroll_Mockup_w5kvyo.mp4',
    metrics: [
      { label: 'Conversion Increase', value: '+142%' },
      { label: 'Avg Order Value', value: '+$38' },
      { label: 'Page Speed Score', value: '98/100' },
    ],
    client: 'Mteriaal & Modaz Studio',
    year: '2026',
    liveUrl: 'https://www.behance.net/solomonelijah05',
    fullStory: 'Mteriaal & Modaz required a complete custom Shopify store redesign to transition from a generic template to a high-fashion, immersive shopping destination. By optimizing product page hierarchy, implementing instant slide-out carts, and adding smooth editorial lookbook scrolling, we elevated brand perception and conversion.',
    keyFeatures: [
      'Custom Shopify Liquid theme architecture',
      'Shoppable editorial lookbook & scroll transitions',
      'One-click sticky add-to-cart drawer',
      'Custom size guide modal with unit converter',
      'Klaviyo email capture integration'
    ],
    toolsUsed: ['Shopify', 'Liquid', 'Tailwind CSS', 'Figma', 'Klaviyo', 'Motion']
  },
  {
    id: 'amora-beauty-skincare',
    title: 'Amora Renae & Luxury Beauty',
    category: 'SHOPIFY • BEAUTY & HAIR',
    categoryTag: 'SHOPIFY',
    description: 'A luxury hair and skincare ecommerce experience built around product education, visual trust, and effortless repeat orders.',
    desktopImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293900/Amora_Renae_Luxury_Hair_Collection_1_to3yxq.png',
    mobileImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1785937270/lune_lj2y0y.png',
    galleryImages: [
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293900/Amora_Renae_Luxury_Hair_Collection_1_to3yxq.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293917/Luxury_Pink_Beauty_Website_Mockup_ph1f1w.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1785854043/bon_skincare_ea7fns.png',
    ],
    videoUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796294275/Jennifer_Scroll_Mockup_inntfs.mp4',
    metrics: [
      { label: 'Subscription Rate', value: '+210%' },
      { label: 'Mobile Sales Share', value: '78%' },
      { label: 'Bounce Rate', value: '-34%' },
    ],
    client: 'Amora Renae & Luxe Beauty',
    year: '2026',
    liveUrl: 'https://www.behance.net/solomonelijah05',
    fullStory: 'Luxury beauty and hair collections demand an elevated digital showroom. We engineered bespoke collection pages, texture close-ups, and an interactive routine discovery flow that increased average order value and boosted mobile checkout completion.',
    keyFeatures: [
      'Interactive routine & shade selector flow',
      'Recurring subscription checkout integration',
      'Verified review & before/after sliders',
      'Ingredient & texture spotlight drawers',
      'Ultra-fast mobile media optimization'
    ],
    toolsUsed: ['Shopify Plus', 'Recharge API', 'JavaScript ES6', 'Figma', 'Judge.me']
  },
  {
    id: 'xclsv-luxury-diamonds',
    title: 'XCLSV Luxury Diamonds',
    category: 'ECOMMERCE • FINE JEWELRY',
    categoryTag: 'ECOMMERCE',
    description: 'High-ticket luxury diamond and fine jewelry storefront engineered for high-trust visual storytelling and private consultations.',
    desktopImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293885/XCLSV_Luxury_Diamond_Scroll_Mockup_fzibqh.png',
    mobileImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293930/storevaldo_j1t1hl.png',
    galleryImages: [
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293885/XCLSV_Luxury_Diamond_Scroll_Mockup_fzibqh.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293930/storevaldo_j1t1hl.png',
    ],
    videoUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796294051/Azad_Design_Showcase_ELIJDEV_i1odpk.mp4',
    metrics: [
      { label: 'Revenue Growth', value: '+165%' },
      { label: 'Avg Inquiry Value', value: '4.2x' },
      { label: 'Page Speed Score', value: '97/100' },
    ],
    client: 'XCLSV & Azad Showcase',
    year: '2026',
    liveUrl: 'https://www.behance.net/solomonelijah05',
    fullStory: 'Selling fine jewelry online requires editorial polish and unmistakable credibility. We crafted a high-contrast dark luxury storefront with macro product framing, certified authenticity highlights, and seamless private appointment booking.',
    keyFeatures: [
      'Editorial dark-mode luxury jewelry UI',
      'Custom ring & carat specification selectors',
      'Private concierge & WhatsApp consultation triggers',
      'High-resolution zoom & motion showcase',
      'Global multi-currency checkout'
    ],
    toolsUsed: ['Shopify', 'Figma', 'Custom Liquid', 'Motion', 'Tailwind CSS']
  },
  {
    id: 'light-priestess-temple',
    title: 'Light Priestess Temple',
    category: 'WORDPRESS • WELLNESS & EDITORIAL',
    categoryTag: 'WORDPRESS',
    description: 'An atmospheric, serene digital sanctuary designed for event bookings, community storytelling, and high-trust enquiries.',
    desktopImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293902/Light_Priestess_Temple_Homepage_Mockup_vdumhn.png',
    mobileImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293890/Preferred_Childhood_Moments_Homepage_1_jmnchi.png',
    galleryImages: [
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293902/Light_Priestess_Temple_Homepage_Mockup_vdumhn.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293890/Preferred_Childhood_Moments_Homepage_1_jmnchi.png',
    ],
    videoUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796293957/LightPriestessTemple_Promo_ELIJDEV_16x9_rnsovp.mp4',
    metrics: [
      { label: 'Inquiry Rate', value: '+185%' },
      { label: 'Qualified Leads', value: '4.8x' },
      { label: 'Avg Session Time', value: '3m 42s' },
    ],
    client: 'Light Priestess Temple',
    year: '2026',
    liveUrl: 'https://www.behance.net/solomonelijah05',
    fullStory: 'Light Priestess Temple needed an immersive, emotionally resonant web experience to present retreats, teachings, and private sessions. We designed an editorial layout paired with custom motion promo media and automated booking.',
    keyFeatures: [
      'Custom editorial layout & warm visual direction',
      'Integrated session & retreat booking funnel',
      'Promo video storytelling showcase',
      'Responsive mobile-first navigation',
      'Full Schema.org & Technical SEO setup'
    ],
    toolsUsed: ['WordPress', 'Elementor Pro', 'ACF Pro', 'GSAP', 'Calendly']
  },
  {
    id: 'vickmix-umiko-commerce',
    title: 'VickMix & Umiko Brand Hub',
    category: 'ECOMMERCE • CONSUMER BRAND',
    categoryTag: 'ECOMMERCE',
    description: 'Vibrant consumer brand storefront and social campaign system built for rapid product discovery and viral social traffic conversion.',
    desktopImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293925/vickmix_hudgy7.png',
    mobileImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293881/umiko_instagram_post_vcrbly.png',
    galleryImages: [
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293925/vickmix_hudgy7.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293881/umiko_instagram_post_vcrbly.png',
    ],
    videoUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796294278/VickMix_Scroll_Mockup_ckbruy.mp4',
    metrics: [
      { label: 'Add-to-Cart Lift', value: '+128%' },
      { label: 'Social Conversion', value: '3.9x' },
      { label: 'Page Speed Score', value: '96/100' },
    ],
    client: 'VickMix & Umiko',
    year: '2026',
    liveUrl: 'https://www.behance.net/solomonelijah05',
    fullStory: 'Designed to convert social-first audiences straight from Instagram and TikTok into paying customers, the VickMix & Umiko showcase pairs punchy visual merchandising with friction-free bundle checkouts.',
    keyFeatures: [
      'Social-to-store landing architecture',
      'Animated scroll-triggered product reveals',
      'One-tap bundle & quantity discounts',
      'Unified brand identity & campaign assets',
      'Mobile thumb-zone checkout optimization'
    ],
    toolsUsed: ['Shopify', 'Figma', 'JavaScript', 'Tailwind CSS', 'Meta Pixel']
  },
  {
    id: 'misa-home-timeless-living',
    title: 'MISA HOME Timeless Living',
    category: 'WORDPRESS • INTERIOR & LIVING',
    categoryTag: 'WORDPRESS',
    description: 'A refined interior and lifestyle showcase engineered to highlight timeless spaces, architectural photography, and qualified consultations.',
    desktopImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293880/MISA_HOME_Timeless_Living_Mockup_bczikg.png',
    mobileImage: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293913/ChatGPT_Image_Sep_28_2026_07_44_52_PM_chf4sg.png',
    galleryImages: [
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293880/MISA_HOME_Timeless_Living_Mockup_bczikg.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293913/ChatGPT_Image_Sep_28_2026_07_44_52_PM_chf4sg.png',
      'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293932/ChatGPT_Image_Sep_24_2026_12_15_20_AM_rcyzyv.png',
    ],
    metrics: [
      { label: 'Consultation Leads', value: '+190%' },
      { label: 'Monthly Inquiries', value: '450+/mo' },
      { label: 'Google Ranking', value: '#1 Local' },
    ],
    client: 'MISA HOME Living',
    year: '2026',
    liveUrl: 'https://www.behance.net/solomonelijah05',
    fullStory: 'MISA HOME needed an elevated, gallery-inspired website to reflect the calm elegance of their interior living collections. We built a spacious, minimalist web experience with seamless inquiry capture.',
    keyFeatures: [
      'Architectural magazine-style grid system',
      'Interactive portfolio & room lookbook filter',
      'Direct consultation scheduling flow',
      'High-performance lazy-loaded imagery',
      'Local & Technical SEO optimization'
    ],
    toolsUsed: ['WordPress', 'Elementor Pro', 'Figma', 'Tailwind CSS', 'Yoast SEO']
  }
];

export const MARQUEE_SHOWCASE_ROW_1: MarqueeShowcaseItem[] = [
  {
    id: 'mq-1',
    title: 'MISA HOME Timeless Living',
    category: 'Interior & Living',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293880/MISA_HOME_Timeless_Living_Mockup_bczikg.png',
    mediaType: 'image',
    projectId: 'misa-home-timeless-living',
  },
  {
    id: 'mq-2',
    title: 'Modaz Fashion Scroll',
    category: 'Shopify Fashion',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796294303/Modaz_Scroll_Mockup_w5kvyo.mp4',
    mediaType: 'video',
    posterUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293898/Mteriaal_Fashion_Website_Monitor_in_Greenery_l7uyyk.png',
    projectId: 'mteriaal-modaz-fashion',
  },
  {
    id: 'mq-3',
    title: 'XCLSV Luxury Diamonds',
    category: 'Fine Jewelry',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293885/XCLSV_Luxury_Diamond_Scroll_Mockup_fzibqh.png',
    mediaType: 'image',
    projectId: 'xclsv-luxury-diamonds',
  },
  {
    id: 'mq-4',
    title: 'Amora Renae Luxury Hair',
    category: 'Beauty Ecommerce',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293900/Amora_Renae_Luxury_Hair_Collection_1_to3yxq.png',
    mediaType: 'image',
    projectId: 'amora-beauty-skincare',
  },
  {
    id: 'mq-5',
    title: 'Light Priestess Promo',
    category: 'Editorial Showcase',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796293957/LightPriestessTemple_Promo_ELIJDEV_16x9_rnsovp.mp4',
    mediaType: 'video',
    posterUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293902/Light_Priestess_Temple_Homepage_Mockup_vdumhn.png',
    projectId: 'light-priestess-temple',
  },
  {
    id: 'mq-6',
    title: 'Mteriaal Studio Mockup',
    category: 'Fashion UI',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293887/Mteriaal_Monitor_Studio_Mockup_pn8sok.png',
    mediaType: 'image',
    projectId: 'mteriaal-modaz-fashion',
  },
  {
    id: 'mq-7',
    title: 'Storevaldo Storefront',
    category: 'Ecommerce UI',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293930/storevaldo_j1t1hl.png',
    mediaType: 'image',
    projectId: 'xclsv-luxury-diamonds',
  },
];

export const MARQUEE_SHOWCASE_ROW_2: MarqueeShowcaseItem[] = [
  {
    id: 'mq-8',
    title: 'Azad Design Showcase',
    category: 'Motion & Web',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796294051/Azad_Design_Showcase_ELIJDEV_i1odpk.mp4',
    mediaType: 'video',
    posterUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293885/XCLSV_Luxury_Diamond_Scroll_Mockup_fzibqh.png',
    projectId: 'xclsv-luxury-diamonds',
  },
  {
    id: 'mq-9',
    title: 'Luxury Pink Beauty',
    category: 'Beauty & Skincare',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293917/Luxury_Pink_Beauty_Website_Mockup_ph1f1w.png',
    mediaType: 'image',
    projectId: 'amora-beauty-skincare',
  },
  {
    id: 'mq-10',
    title: 'VickMix Scroll Mockup',
    category: 'Brand Storefront',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796294278/VickMix_Scroll_Mockup_ckbruy.mp4',
    mediaType: 'video',
    posterUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293925/vickmix_hudgy7.png',
    projectId: 'vickmix-umiko-commerce',
  },
  {
    id: 'mq-11',
    title: 'Preferred Childhood Moments',
    category: 'Homepage UI',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293890/Preferred_Childhood_Moments_Homepage_1_jmnchi.png',
    mediaType: 'image',
    projectId: 'light-priestess-temple',
  },
  {
    id: 'mq-12',
    title: 'Jennifer Scroll Mockup',
    category: 'Conversion Design',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/video/upload/v1796294275/Jennifer_Scroll_Mockup_inntfs.mp4',
    mediaType: 'video',
    posterUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293917/Luxury_Pink_Beauty_Website_Mockup_ph1f1w.png',
    projectId: 'amora-beauty-skincare',
  },
  {
    id: 'mq-13',
    title: 'Umiko Brand Campaign',
    category: 'Creative Direction',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293881/umiko_instagram_post_vcrbly.png',
    mediaType: 'image',
    projectId: 'vickmix-umiko-commerce',
  },
  {
    id: 'mq-14',
    title: 'Modern Concept Showcase',
    category: 'Web Experience',
    mediaUrl: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1796293913/ChatGPT_Image_Sep_28_2026_07_44_52_PM_chf4sg.png',
    mediaType: 'image',
    projectId: 'misa-home-timeless-living',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'shopify-design',
    number: '01',
    title: 'SHOPIFY WEBSITE DESIGN',
    shortDescription: 'High-converting Shopify stores designed to improve trust, showcase products, and increase sales.',
    fullDescription: 'We craft custom, bespoke Shopify storefronts tailored to your brand identity and optimized for maximum conversion. From product page layouts to custom checkout flows, every detail is engineered to drive revenue.',
    benefits: [
      'Custom Shopify Liquid development (no slow bulky apps)',
      'Mobile-first shopping experience optimized for 80%+ smartphone traffic',
      'Optimized product galleries with video & 3D model support',
      'High-converting upsell & cross-sell cart drawer features'
    ],
    deliverables: [
      'Complete Shopify Store Design & Setup',
      'Custom Homepage, Collection, & Product Pages',
      'Cart Drawer & One-Click Upsells',
      'Payment Gateway & Shipping Rate Config',
      'Email Marketing (Klaviyo/Omnisend) Integration',
      'Post-launch 30-day technical support'
    ],
    turnaroundTime: '2 - 3 Weeks',
    idealFor: 'D2C Brands, Fashion, Beauty, Electronics & General Ecommerce Businesses'
  },
  {
    id: 'ecommerce-design',
    number: '02',
    title: 'ECOMMERCE WEBSITE DESIGN',
    shortDescription: 'Strategic online shopping experiences built around customer journeys and conversion.',
    fullDescription: 'Comprehensive ecommerce engineering that spans user research, wireframing, high-fidelity UI/UX design, and seamless tech integration. Built to scale as your catalog and order volume expands.',
    benefits: [
      'Frictionless checkout paths reducing cart abandonment',
      'Smart search, instant filtering, and recommendation engines',
      'Trust badge placements, social proof sliders, and customer reviews',
      'Fast page load speeds under 1.5 seconds'
    ],
    deliverables: [
      'Customer Journey Mapping & Wireframes',
      'Custom UI/UX Design System in Figma',
      'Inventory & Product Catalog Architecture',
      'Custom Product Bundling & Quiz Finders',
      'Analytics & Conversion Funnel Tracking'
    ],
    turnaroundTime: '3 - 4 Weeks',
    idealFor: 'Growing brands needing custom shopping functionality and high scalability'
  },
  {
    id: 'wordpress-design',
    number: '03',
    title: 'WORDPRESS WEBSITE DESIGN',
    shortDescription: 'Professional, responsive, and easy-to-manage websites for service-based businesses.',
    fullDescription: 'Clean, modern, and lightning-fast WordPress websites built with intuitive page builders (Elementor Pro / Gutenberg) so you can edit your content effortlessly without technical headaches.',
    benefits: [
      '100% custom design reflecting your brand prestige',
      'Easy-to-use CMS dashboard for simple text & image edits',
      'SEO-friendly clean code structure for top search rankings',
      'Integrated lead capture forms and automated booking tools'
    ],
    deliverables: [
      'Custom WordPress Theme Development',
      'Responsive Page Layouts (Home, About, Services, Contact, Blog)',
      'Lead Generation & Inquiry Forms',
      'Security & Speed Optimization (Caching & CDN)',
      'Video Walkthrough Client Training'
    ],
    turnaroundTime: '2 - 3 Weeks',
    idealFor: 'Consultants, Agencies, Interior Designers, Real Estate, Clinics & Service Providers'
  },
  {
    id: 'redesign-optimization',
    number: '04',
    title: 'WEBSITE REDESIGN & OPTIMIZATION',
    shortDescription: 'Transform outdated websites into modern, fast, user-friendly, and conversion-focused experiences.',
    fullDescription: 'Is your current website losing potential clients due to slow speeds, outdated visuals, or poor mobile responsiveness? We revitalize your digital presence with a modern, high-converting makeover.',
    benefits: [
      'Immediate visual upgrade that impresses potential clients',
      'Drastic speed improvement (Score 90+ on Google PageSpeed)',
      'UX restructuring to eliminate visitor drop-off points',
      'Mobile optimization ensuring seamless viewing across all screen sizes'
    ],
    deliverables: [
      'Comprehensive Website Audit & Conversion Review',
      'Complete Visual & Structural Overhaul',
      'Speed & Performance Optimization Pass',
      'SEO Preservation & 301 Redirect Mapping',
      'A/B Conversion Testing Strategy'
    ],
    turnaroundTime: '1 - 2 Weeks',
    idealFor: 'Businesses with existing websites looking for higher conversion rates and a modern image'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Marcus Vance',
    clientRole: 'Founder & CEO',
    company: 'AURA Apparel',
    avatar: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1785967835/profile_2_f7xluw.png',
    rating: 5,
    quote: 'Solomon transformed our website into a professional and easy-to-use experience. The new design improved how we present our services and made it easier for customers to contact us. Our conversion rate jumped over 140% in month one!',
    metricHighlight: '+142% Sales Conversion'
  },
  {
    id: 't2',
    clientName: 'Elena Rostova',
    clientRole: 'Marketing Director',
    company: 'LUMI Botanicals',
    avatar: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1785967836/prolife_zu0cap.png',
    rating: 5,
    quote: 'Working with Solomon was the best decision for our skincare launch. He created an intuitive skincare finder quiz that increased our average order value instantly. Fast, communicative, and truly a master at Shopify.',
    metricHighlight: '+210% Subscriptions'
  },
  {
    id: 't3',
    clientName: 'Julian Thorne',
    clientRole: 'Principal Architect',
    company: 'Atelier Maison Studio',
    avatar: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1785967835/profile_rev_u9epms.jpg',
    rating: 5,
    quote: 'Our previous WordPress site felt cluttered and generic. Solomon delivered a masterpiece—an ultra-clean, magazine-style layout that captures our luxury interior projects. Enquiries have been non-stop since launch.',
    metricHighlight: '4.8x Lead Growth'
  },
  {
    id: 't4',
    clientName: 'David Kincaid',
    clientRole: 'Head of Operations',
    company: 'APEX Performance',
    avatar: 'https://res.cloudinary.com/akfcvfrw/image/upload/v1785967837/profile_3_ckon9a.png',
    rating: 5,
    quote: 'Solomon understands the psychology behind conversion design. He rebuilt our fitness center site in 2 weeks, and our trial pass signups quadrupled almost overnight. I cannot recommend him enough!',
    metricHighlight: '450+ Monthly Leads'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'DISCOVER',
    description: 'We discuss your business, audience, goals, challenges, and project requirements.',
    details: [
      'Comprehensive discovery intake & goal alignment',
      'Competitor audit & conversion gap analysis',
      'Target customer demographic & UX mapping'
    ]
  },
  {
    stepNumber: '02',
    title: 'STRATEGIZE',
    description: 'I create the website structure, user journey, and conversion strategy.',
    details: [
      'Information architecture & sitemap design',
      'Low-fidelity UX wireframes for key pages',
      'Conversion call-to-action strategy positioning'
    ]
  },
  {
    stepNumber: '03',
    title: 'DESIGN & BUILD',
    description: 'I design and develop a polished, responsive website.',
    details: [
      'High-fidelity UI mockup design in Figma',
      'Pixel-perfect responsive coding (Shopify/WordPress)',
      'Speed optimization & interactive animations'
    ]
  },
  {
    stepNumber: '04',
    title: 'LAUNCH & GROW',
    description: 'We test, launch, and prepare your website for growth.',
    details: [
      'Cross-browser & multi-device QA testing',
      'Domain migration & live deployment',
      '1-on-1 video training & ongoing technical support'
    ]
  }
];

export const TOOLS_MARQUEE = [
  'SHOPIFY',
  'WORDPRESS',
  'ELEMENTOR',
  'FIGMA',
  'WEBFLOW',
  'HTML',
  'CSS',
  'JAVASCRIPT',
  'GOOGLE ANALYTICS',
  'SEO',
  'LIQUID',
  'KLAVIYO',
  'TAILWIND CSS',
  'GSAP'
];

export const VALUE_BENEFITS = [
  {
    number: '01',
    title: 'BUILD TRUST',
    description: 'Create a professional first impression that establishes immediate authority and credibility in your market.'
  },
  {
    number: '02',
    title: 'IMPROVE USER EXPERIENCE',
    description: 'Make it easier for visitors to find what they need with intuitive navigation, fast speeds, and clear layouts.'
  },
  {
    number: '03',
    title: 'INCREASE CONVERSIONS',
    description: 'Guide visitors seamlessly toward meaningful actions—whether making a purchase or booking a consultation.'
  },
  {
    number: '04',
    title: 'SUPPORT BUSINESS GROWTH',
    description: 'Create a scalable digital foundation that adapts as your product catalog, service offerings, and traffic grow.'
  }
];

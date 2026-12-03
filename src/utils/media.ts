/**
 * Adds Cloudinary automatic format & quality delivery optimizations without altering non-Cloudinary URLs.
 */
export function optimizeCloudinaryImage(url: string, width = 1200): string {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }
  const transform = `f_auto,q_auto,w_${width},c_limit`;
  if (url.includes(`/image/upload/${transform}`)) return url;
  return url.replace('/image/upload/', `/image/upload/${transform}/`);
}

export function optimizeCloudinaryVideo(url: string): string {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/video/upload/')) {
    return url;
  }
  const transform = 'q_auto,vc_auto';
  if (url.includes(`/video/upload/${transform}`)) return url;
  return url.replace('/video/upload/', `/video/upload/${transform}/`);
}

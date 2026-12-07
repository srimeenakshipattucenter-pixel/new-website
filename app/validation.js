export const maxPhotos = 5;
export const maxBytes = 4_000_000;
export const photoTypes = ['image/jpeg', 'image/png', 'image/webp'];
export function validPhone(value) {
  return /^(?:\+91)?[6-9]\d{9}$/.test(String(value??'').replace(/[\s-]/g,''));
}

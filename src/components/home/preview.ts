export function thumbnail(src: string) {
  return src.replace(/-1280\.webp$/, "-400.webp");
}

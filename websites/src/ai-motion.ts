export function getAIEntryLayout(width: number, height: number) {
  if (width <= 780) {
    const size = Math.min(width * .86, height * .38);
    return { x: (width - size) / 2, y: Math.max(height * .28, Math.min(220, height * .37)), scale: size / 432 };
  }
  return { x: width * .12, y: height * .15, scale: Math.min(1, width * .32 / 432, height * .54 / 432) };
}

export function getAILightOrigin(width: number, height: number) {
  return { x: width * .5, y: height * (width <= 780 ? .4 : .42) };
}

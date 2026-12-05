/** The opening film's file for this screen: 4K on high-resolution displays, then 1440p, 1080p and 720p. */
export function filmSrc(base = "media/") {
  const px = Math.max(window.innerWidth, (window.innerHeight * 16) / 9) * Math.min(window.devicePixelRatio || 1, 3);
  return base + (px > 2600 ? "aviva-2160.mp4" : px > 1700 ? "aviva-1440.mp4" : px > 1000 ? "aviva-1080.mp4" : "aviva-720.mp4");
}

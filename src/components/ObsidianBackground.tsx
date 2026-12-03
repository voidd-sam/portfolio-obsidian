// Landscape screens: one image shown as two edge-pinned halves.
// Portrait screens (phones, narrow windows): a dedicated portrait image.
export default function ObsidianBackground() {
  return (
    <div className="obs-bg hidden dark:block" aria-hidden="true">
      <div className="obs-half obs-left" />
      <div className="obs-half obs-right" />
      <div className="obs-mobile" />
      <div className="obs-vignette" />
    </div>
  );
}

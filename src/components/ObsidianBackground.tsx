// Liquid chrome background: one image, shown as two edge-pinned halves.
// Left half is pinned to the left edge, right half to the right edge, so the
// ribbons never get cropped away when the window gets narrow.
export default function ObsidianBackground() {
  return (
    <div className="obs-bg hidden dark:block" aria-hidden="true">
      <div className="obs-half obs-left" />
      <div className="obs-half obs-right" />
      <div className="obs-vignette" />
    </div>
  );
}

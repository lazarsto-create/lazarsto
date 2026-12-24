/* Reserve the fitted rectangle in layout. Keep the ad viewport at native size. */
const fit = new ResizeObserver(entries => {
  for (const {target, contentRect} of entries) {
    const frame = target.firstElementChild;
    if (!contentRect.width || !contentRect.height) continue;
    const ratio = Math.min(1, contentRect.width / frame.width, contentRect.height / frame.height);
    frame.style.transform = 'scale(' + ratio + ')';
    frame.style.visibility = 'visible';
  }
});

export function mountAd(container, frame) {
  const w = Number(frame.width);
  const h = Number(frame.height);
  const slot = document.createElement('div');
  slot.className = 'feed-slot';
  slot.style.aspectRatio = w + ' / ' + h;
  slot.style.setProperty('--native', w + 'px');
  slot.style.setProperty('--ratio', String(w / h));
  frame.title = 'Banner preview ' + w + ' × ' + h;
  frame.loading = 'lazy';
  slot.append(frame);
  container.append(slot);
  fit.observe(slot);
}
export function observeSlots(root) {
  for (const slot of root.querySelectorAll('.feed-slot')) fit.observe(slot)
}

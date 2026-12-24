/* Fixed-size Animate exports share one coordinate system with their hit areas.
   Only the portfolio iframe scales. Don't multiply the backing store by DPR. */
function setNativeStage(canvas, stage, properties) {
  const {width, height} = properties
  canvas.width = width
  canvas.height = height
  for (const element of [canvas, document.getElementById('animation_container'), document.getElementById('dom_overlay_container')]) {
    if (!element) continue
    element.style.width = width + 'px'
    element.style.height = height + 'px'
  }
  stage.scaleX = stage.scaleY = 1
}

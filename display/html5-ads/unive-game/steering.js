// Input is measured inside the creative. The host scales the entire iframe.
function bindDrivingControls(surface, steer, animateWheel) {
  const controller = new AbortController()
  const on = (node, event, handler) => node.addEventListener(event, handler, {signal:controller.signal})
  const left = document.getElementById('left')
  const right = document.getElementById('right')
  left.style.display = right.style.display = 'block'
  on(left, 'click', () => steer(-1))
  on(right, 'click', () => steer(1))
  // Host controls keep a phone-sized target even on a scaled 970px banner.
  const announce=active=>{if(parent!==window)parent.postMessage({type:'drive-ready',active},location.protocol==='file:'?'*':location.origin)}
  on(window,'message',e=>{
    if(e.source!==parent||e.data?.type!=='drive')return
    if(e.data.direction===1||e.data.direction===-1)steer(e.data.direction)
  })
  announce(true)
  let drag
  function release(event) {
    if (!drag || (event?.pointerId != null && event.pointerId !== drag.id)) return
    const id = drag.id
    drag = null
    if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id)
    animateWheel(0)
  }
  on(surface, 'pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || e.target === left || e.target === right) return
    let scale = 1
    const frame = window.frameElement
    if (frame?.offsetWidth) scale = frame.getBoundingClientRect().width / frame.offsetWidth
    drag = {id:e.pointerId, x:e.clientX, y:e.clientY, threshold:10 / (scale || 1)}
    surface.setPointerCapture(e.pointerId)
  })
  on(surface, 'pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    if (Math.abs(dy) >= drag.threshold && Math.abs(dy) > Math.abs(dx)) return release(e)
    if (Math.abs(dx) < drag.threshold) return
    const direction = Math.sign(dx)
    if (drag.direction === direction) return
    drag.direction = direction
    animateWheel(direction)
    steer(direction)
    // One move per purposeful horizontal gesture. Returning the finger allows reversal.
    drag.x = e.clientX
    drag.y = e.clientY
    drag.threshold = Math.max(drag.threshold, 32)
  })
  for (const name of ['pointerup','pointercancel','lostpointercapture']) on(surface, name, release)
  on(window, 'blur', release)
  return function unbindDrivingControls() {
    release()
    announce(false)
    controller.abort()
    left.style.display = right.style.display = 'none'
  }
}

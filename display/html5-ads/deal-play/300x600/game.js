window.startReelGame = function startReelGame() {
  const reel = document.querySelector('#reel')
  const button = document.querySelector('#hit')
  const game = document.querySelector('#game')
  const result = document.querySelector('#result')
  const markers = document.querySelectorAll('#progress span')
  const feedback = document.querySelector('#feedback')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const rounds = [
    { target: 'Smartphone', direction: 1, interval: 520 },
    { target: 'Lautsprecher', direction: -1, interval: 430 },
    { target: 'Fernseher', direction: 1, interval: 360 }
  ]
  const itemWidth = 140
  let round, points, best, closest, position, previousTime, frame
  let playing = false
  let idleFinishTimer
  let pressedPosition

  // Keep the middle copy in view. The two outer copies cover wraparound.
  function draw(index) {
    reel.style.transform = 'translate3d(' + (150 - (index + .5) * itemWidth) + 'px,0,0)'
  }

  function move(time) {
    const { direction, interval } = rounds[round]
    const elapsed = Math.min(50, Math.max(0, time - previousTime))
    previousTime = time
    position += direction * elapsed / (reduced.matches ? interval * 2 : interval)
    if (position < 3) position += 3
    if (position >= 6) position -= 3
    draw(position)
    frame = requestAnimationFrame(move)
  }

  function beginRound() {
    const { target, direction } = rounds[round]
    document.querySelector('#round').textContent = 'RUNDE ' + (round + 1) + '/3'
    document.querySelector('#target').textContent = target
    document.querySelector('#game h2').firstChild.textContent = round===0?'Stoppe das ':'Stoppe den '
    document.querySelector('#target-photo').src = reel.children[round].firstChild.src
    feedback.textContent = 'Im goldenen Rahmen stoppen!'
    button.textContent = 'Stopp!'
    button.removeAttribute('aria-disabled')
    markers[round].dataset.state = reel.dataset.state = 'active'
    position = 3 + (round - 2 * direction + 3) % 3
    pressedPosition = undefined
    playing = true
    previousTime = performance.now()
    move(previousTime)
  }

  function reset() {
    round = points = 0
    best = -1
    closest = Infinity
    document.body.classList.remove('finished')
    for (const marker of markers) delete marker.dataset.state
    game.hidden = false
    result.hidden = true
    beginRound()
    idleFinishTimer = setTimeout(() => {
      playing = false
      cancelAnimationFrame(frame)
      finish()
    }, 15000)
  }

  function advance() {
    round++
    if (round < rounds.length) return beginRound()
    finish()
  }

  function finish() {
    const hadFocus = document.activeElement === button
    game.hidden = true
    result.hidden = false
    window.finishReelGame(points, best)
    if (hadFocus) document.querySelector('#again').focus({ preventScroll: true })
  }

  // Use the frame visible on press, while still allowing a cancelled gesture.
  button.onpointerdown = event => {
    if (playing && event.isPrimary && event.button === 0) pressedPosition = position
  }
  button.onpointercancel = () => { pressedPosition = undefined }
  button.onclick = event => {
    if (!playing) return
    clearTimeout(idleFinishTimer)
    playing = false
    cancelAnimationFrame(frame)
    const stopped = event.detail && pressedPosition !== undefined ? pressedPosition : position
    const nearest = Math.round(stopped)
    const hit = nearest % 3 === round
    const distance = Math.abs(nearest - stopped)
    draw(nearest)
    markers[round].dataset.state = reel.dataset.state = hit ? 'hit' : 'miss'
    if (hit) {
      points++
      if (distance < closest) {
        closest = distance
        best = round
      }
      feedback.textContent = distance < .1 ? 'Volltreffer! +1' : 'Treffer! +1'
    } else {
      feedback.textContent = 'Daneben! ' + rounds[nearest % 3].target + ' erwischt.'
    }
    button.textContent = points + ' / 3 Treffer'
    button.setAttribute('aria-disabled', 'true')
    setTimeout(advance, 950)
  }
  document.addEventListener('keydown', event => {
    if (game.hidden || (event.target !== button && event.target !== document.body)) return
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== ' ' && event.key !== 'Enter') return
    event.preventDefault()
    if (!event.repeat) button.click()
  })
  document.querySelector('#again').onclick = () => {
    if (result.hidden) return
    reset()
    button.focus({ preventScroll: true })
  }
  reset()
}

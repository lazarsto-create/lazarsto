// Restore a usable destination if a browser policy blocks the inline player.
export function motionPoster(viewer,card,link){
 const poster=link.cloneNode(false)
 const image=card.querySelector('img').cloneNode(false)
 image.loading='eager'
 poster.className='motion-poster'
 poster.append(image)
 viewer.replaceChildren(poster)
}

export function configureMotion(frame){
 frame.setAttribute('referrerpolicy','strict-origin-when-cross-origin')
 frame.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture')
 frame.allowFullscreen=true
}

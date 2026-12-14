import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const INTRO_KEY = 'portfolio-intro-seen'

function shouldPlayIntro() {
  try {
    return sessionStorage.getItem(INTRO_KEY) !== 'yes'
  } catch {
    return true
  }
}

function PortalIntro() {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(shouldPlayIntro)
  const [closing, setClosing] = useState(false)
  const finishTimer = useRef()
  const dialogRef = useRef(null)

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, 'yes')
    } catch {
      // The animation remains skippable if storage is unavailable.
    }
    dialogRef.current?.close()
    setVisible(false)
  }, [])

  const close = useCallback(() => {
    if (closing) return
    setClosing(true)
    window.clearTimeout(finishTimer.current)
    finishTimer.current = window.setTimeout(finish, 420)
  }, [closing, finish])

  useEffect(() => {
    if (!visible) return undefined

    if (reducedMotion) {
      const reducedMotionTimer = window.setTimeout(finish, 0)
      return () => window.clearTimeout(reducedMotionTimer)
    }

    const previousOverflow = document.body.style.overflow
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    const closeTimer = window.setTimeout(() => setClosing(true), 2850)
    finishTimer.current = window.setTimeout(finish, 3290)

    return () => {
      window.clearTimeout(closeTimer)
      window.clearTimeout(finishTimer.current)
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [finish, reducedMotion, visible])

  if (!visible) return null

  return (
    <dialog ref={dialogRef} className={`portal-intro ${closing ? 'is-closing' : ''}`} aria-label="Opening portfolio" onCancel={event => { event.preventDefault(); close() }}>
      <button className="portal-intro__skip" type="button" onClick={close}>
        Skip intro
      </button>

      <div className="portal-intro__scene" aria-hidden="true">
        <div className="portal-intro__portfolio" />

        <div className="portal-intro__target">
          <span className="portal-intro__target-ring portal-intro__target-ring--outer" />
          <span className="portal-intro__target-ring portal-intro__target-ring--middle" />
          <span className="portal-intro__target-ring portal-intro__target-ring--inner" />
          <span className="portal-intro__bullseye" />
        </div>

        <div className="portal-intro__arrow">
          <span className="portal-intro__fletching" />
          <span className="portal-intro__shaft" />
          <span className="portal-intro__arrowhead" />
        </div>

        <span className="portal-intro__impact" />
        <div className="portal-intro__embers">
          {Array.from({ length: 10 }, (_, index) => <span key={index} />)}
        </div>
      </div>

      <p className="portal-intro__line">
        <span>Focus.</span> Release. Build.
      </p>
      <p className="sr-only">Opening Prakash Reddy&apos;s AI engineering portfolio.</p>
    </dialog>
  )
}

export default PortalIntro

import React, { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const ReelItem = ({ media }) => {
  const videoRef = useRef(null)
  const [saved, setSaved] = useState(false)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    if (media.type !== 'video') return

    const el = videoRef.current
    if (!el) return

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      })
    }, { threshold: 0.75 })

    obs.observe(el)
    return () => obs.disconnect()
  }, [media])

  useEffect(() => {
    try {
      const raw = localStorage.getItem('savedReels')
      if (!raw) return
      const list = JSON.parse(raw || '[]')
      const exists = list.find(r => r.id === media.id)
      setSaved(!!exists)
    } catch{
      // ignore
    }
  }, [media.id])

  useEffect(() => {
    try {
      const raw = localStorage.getItem('likedReels')
      if (!raw) return
      const list = JSON.parse(raw || '[]')
      const exists = list.find(r => r.id === media.id)
      setLiked(!!exists)
    } catch{
      // ignore
    }
  }, [media.id])

  const toggleSave = (e) => {
    e.stopPropagation()
    try {
      const raw = localStorage.getItem('savedReels')
      const list = JSON.parse(raw || '[]')
      const exists = list.findIndex(r => r.id === media.id)
      let next
      if (exists >= 0) {
        next = list.filter((_, i) => i !== exists)
        setSaved(false)
      } else {
        next = [{ ...media }, ...list]
        setSaved(true)
      }
      localStorage.setItem('savedReels', JSON.stringify(next))
    } catch (err) {
      console.error('save error', err)
    }
  }

  const heart = (e) => {
    e.stopPropagation()
    try {
      const raw = localStorage.getItem('likedReels')
      const list = JSON.parse(raw || '[]')
      const idx = list.findIndex(r => r.id === media.id)
      let next
      if (idx >= 0) {
        next = list.filter((_, i) => i !== idx)
        setLiked(false)
      } else {
        next = [{ ...media }, ...list]
        setLiked(true)
      }
      localStorage.setItem('likedReels', JSON.stringify(next))
    } catch (err) {
      console.error('like error', err)
    }
  }

  const comment = (e) => {
    e.stopPropagation()
    // placeholder - open comment modal in future
    console.log('comment', media.id)
  }

  return (
    <section className="reel-item" aria-label={`Reel ${media.id}`}>
      <div className="reel-media">
        {media.type === 'video' ? (
          <video
            ref={videoRef}
            src={media.src}
            muted
            playsInline
            loop
            className="reel-video"
            preload="metadata"
          />
        ) : (
          <img src={media.src} alt={media.description} className="reel-image" />
        )}
      </div>

      <div className="reel-overlay">
        <div style={{ pointerEvents: 'none', width: '100%' }}>
          <p className="reel-desc" title={media.description}>{media.description}</p>
        </div>
        <div style={{ pointerEvents: 'auto' }}>
          <Link
            className="reel-cta"
            to={`/food-partner/${media.storeId || media.id}`}
          >
            Visit store
          </Link>
        </div>
      </div>

      {/* Right-side action column */}
      <div className="reel-actions" aria-hidden>
        <button className={`action-btn heart ${liked ? 'liked' : ''}`} onClick={heart} title={liked ? 'Liked' : 'Like'}>
          {/* simple heart svg */}
          <svg width="28" height="28" viewBox="0 0 24 24" fill={"none"} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21s-7.5-4.873-9.5-7.5C-1 9 4 4 7 6c1.8 1.2 2.9 3.2 5 3 2.1.2 3.2-1.8 5-3 3-2 8 3 4.5 7.5C19.5 16.127 12 21 12 21z" stroke="#fff" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <button className={`action-btn save ${saved ? 'saved' : ''}`} onClick={toggleSave} title={saved ? 'Saved' : 'Save'}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 2h12v18l-6-3-6 3V2z" stroke="#fff" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <button className="action-btn comment" onClick={comment} title="Comment">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#fff" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  )
}

export default ReelItem

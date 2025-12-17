import React, { useEffect, useState } from 'react'
import ReelItem from '../components/ReelItem'
import '../styles/reels.css'

const Liked = () => {
  const [items, setItems] = useState([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem('likedReels')
      const list = JSON.parse(raw || '[]')
      setItems(list)
    } catch {
      setItems([])
    }
  }, [])

  if (!items || items.length === 0) {
    return (
      <div className="reels-wrapper" style={{alignItems:'center',justifyContent:'center'}}>
        <div style={{color:'#fff', textAlign:'center'}}>
          <h2>No liked reels</h2>
          <p>Like reels using the heart icon to see them here.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="reels-wrapper" role="region" aria-label="Liked Reels">
      <div className="reels-container">
        {items.map((item, i) => (
          <ReelItem key={item.id || i} media={item} />
        ))}
      </div>
    </div>
  )
}

export default Liked

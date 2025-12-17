import React, { useEffect, useState } from 'react'
import ReelItem from '../components/ReelItem'
import '../styles/reels.css'

const Saved = () => {
  const [items, setItems] = useState([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem('savedReels')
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
          <h2>No saved reels</h2>
          <p>Save reels using the bookmark icon to see them here.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="reels-wrapper" role="region" aria-label="Saved Reels">
      <div className="reels-container">
        {items.map((item, i) => (
          <ReelItem key={item.id || i} media={item} />
        ))}
      </div>
    </div>
  )
}

export default Saved

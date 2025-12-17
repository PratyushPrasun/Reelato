import React, { useEffect, useState, useRef } from 'react'
import ReelItem from '../components/ReelItem'
import '../styles/reels.css'
import axios from 'axios'





const Home = () => {
  const [videos, setVideos] = useState([])
  const containerRef = useRef(null)

      useEffect(() => {
        axios.get('http://localhost:3000/api/food', { withCredentials: true })
    .then(response => {
        console.log(response.data);
        const mapped = response.data.foodItems.map(item => ({
        id: item._id,
        type: 'video',               // you can set 'image' if it has image field
        src: item.video,             // <-- map backend "video" to "src"
        description: item.description,
        // attempt to capture the store/food-partner id. Backend may return it in different shapes
        storeId: item.foodPartner?._id || item.foodPartner || item.foodPartnerId || item.owner?._id || item.owner || item.partnerId || item.userId || null,
        link: "https://example.com/store/" + item.name // temp link
      }))

      setVideos(mapped)
    })
    .catch(() =>{})
  },[])
  // create a duplicated list so we can scroll into the clone and jump back to the original
  const displayList = [...videos, ...videos]

  useEffect(() => {
    const el = containerRef.current
    if (!el || videos.length === 0) return

    // ensure we start at the top of the original list
    // small timeout to allow layout/paint
    const init = setTimeout(() => {
      el.scrollTop = 0
    }, 10)

    // reset logic: when the user scrolls into the second half (the duplicated area),
    // immediately jump back to equivalent position in the first half.
    // Each reel is 100vh tall, so compute threshold based on number of original items.
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const itemHeight = window.innerHeight
        const totalOriginalHeight = videos.length * itemHeight
        if (el.scrollTop >= totalOriginalHeight) {
          // compute equivalent position in original region
          const overshoot = el.scrollTop - totalOriginalHeight
          el.scrollTop = overshoot
        } else if (el.scrollTop < 0) {
          // unlikely, but handle negative scroll
          el.scrollTop = el.scrollTop + totalOriginalHeight
        }
        ticking = false
      })
    }

    el.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      clearTimeout(init)
      el.removeEventListener('scroll', onScroll)
    }
  }, [videos])

  return (
    <div className="reels-wrapper" role="region" aria-label="Reels">
      <div className="reels-container" ref={containerRef}>
        {displayList.map((item, index) => (
          <ReelItem key={index} media={item} />
        ))}
      </div>
    </div>
  )
}

export default Home
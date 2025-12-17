import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UserRegister from '../pages/UserRegister'
import UserLogin from '../pages/UserLogin'
import FoodPartnerRegister from '../pages/FoodPartnerRegister'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import '../styles/theme.css'
import Home from '../pages/Home'
import Profile from '../pages/foodPartner/Profile'
import CreateFood from '../pages/foodPartner/CreateFood'
import Saved from '../pages/Saved'
import Liked from '../pages/Liked'
import FooterNav from '../components/FooterNav'
import HomePage from '../pages/HomePage'

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister/>} />
        <Route path="/user/login" element={<UserLogin/>} />
        <Route path="/food-partner/register" element={<FoodPartnerRegister/>} />
        <Route path="/food-partner/login" element={<FoodPartnerLogin/>} />
        <Route path='/' element={<HomePage/>} />
        <Route path='/reel' element={<Home/>} />
        <Route path="/create-food" element={<CreateFood/>} />
        <Route path='/food-partner/:id' element={<Profile/>}/>
        <Route path='/saved' element={<Saved/>} />
  <Route path='/liked' element={<Liked/>} />
      </Routes>
      {/* Persistent bottom navigation */}
      <FooterNav />
    </Router>
  )
}

export default AppRoutes
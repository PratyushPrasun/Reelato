import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/auth.css'
import PasswordField from '../components/PasswordField'
import axios from 'axios'

export default function FoodPartnerRegister(){

    const navigate = useNavigate();
  const  handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.form.business.value;
    const email = e.target.form.email.value;
    const password = e.target.form.password.value;
    const contactName = e.target.form.contact_name.value;
    const address = e.target.form.address.value;
    const phone= e.target.form.phone.value;

    const response = await axios.post('http://localhost:3000/api/auth/food-partner/register', {
      name,
      email,
      password,
      contactName,
      phone,
      address
    },{
      withCredentials:true
    })
    console.log(response.data);

    navigate("/create-food");

  }
  return (
    <div className="auth-page">
  <div className="auth-card partner-card">
        <header className="auth-header">
          <h1>Partner Sign up</h1>
        </header>

        <form className="auth-form" onSubmit={(e)=>e.preventDefault()}>
          <label className="half">
            <span>Business name</span>
            <input name="business" placeholder="Tasty Foods Ltd." />
          </label>

          <label className="half">
            <span>Contact name</span>
            <input name="contact_name" placeholder="Jane Doe" />
          </label>

          <label className="half">
            <span>Phone number</span>
            <input name="phone" type="tel" placeholder="+1 555 555 5555" />
          </label>

          <label className="half">
            <span>Contact email</span>
            <input name="email" type="email" placeholder="partner@example.com" />
          </label>

          <label className="half">
            <span>Address</span>
            <input name="address" placeholder="123 Main St, City, Country" />
          </label>

          <label className="half">
            <span>Password</span>
            <PasswordField name="password" placeholder="••••••••" />
          </label>

          <div className="full" style={{gridColumn: '1 / -1'}}>
            <button className="submit" style={{width:'100%'}} onClick={handleSubmit}>Create partner account</button>
          </div>
        </form>

        <div style={{width:'100%',display:'flex',gap:12,justifyContent:'center',marginTop:18}}>
          <Link to="/user/register" style={{color:'var(--muted)',textDecoration:'none'}}>Register as user</Link>
          <span style={{color:'var(--muted)'}}>|</span>
          <Link to="/user/login" style={{color:'var(--muted)',textDecoration:'none'}}>Login as user</Link>
        </div>
        <footer className="auth-footer">Already a partner? <Link to="/food-partner/login">Login</Link></footer>
      </div>
    </div>
  )
}

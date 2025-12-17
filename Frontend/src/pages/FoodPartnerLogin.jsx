import React from 'react'
import { Link , useNavigate} from 'react-router-dom'
import '../styles/auth.css'
import PasswordField from '../components/PasswordField'
import axios from 'axios'


export default function FoodPartnerLogin() {
  const navigate = useNavigate();
  const  handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.form.email.value;
    const password = e.target.form.password.value;


    const response = await axios.post('http://localhost:3000/api/auth/food-partner/login', {
      email,
      password,

    },{
      withCredentials:true
    })
    console.log(response.data);

    navigate("/create-food");

  }
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo" aria-label="Reelato Food Partner">
          <span role="img" aria-label="Store">🍔</span>
        </div>
        <header className="auth-header">
          <h1>Partner Login</h1>
        </header>

        <form className="auth-form" onSubmit={(e)=>e.preventDefault()}>
          <label>
            <span>Contact Email</span>
            <input name="email" type="email" placeholder="partner@example.com" autoComplete="username" />
          </label>

          <label>
            <span>Password</span>
            <PasswordField name="password" placeholder="••••••" autoComplete="current-password" />
          </label>

          <button className="submit" onClick={handleSubmit}>Sign in</button>
        </form>

        <div style={{width:'100%',display:'flex',gap:12,justifyContent:'center',marginTop:18}}>
          <Link to="/user/login" style={{color:'var(--muted)',textDecoration:'none'}}>Login as user</Link>
          <span style={{color:'var(--muted)'}}>|</span>
          <Link to="/user/register" style={{color:'var(--muted)',textDecoration:'none'}}>Register as user</Link>
        </div>
        <footer className="auth-footer">Need an account? <Link to="/food-partner/register">Register</Link></footer>
      </div>
    </div>
  )
}

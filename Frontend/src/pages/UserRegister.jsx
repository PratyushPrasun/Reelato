import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/auth.css'
import PasswordField from '../components/PasswordField'
import axios from 'axios'


export default function UserRegister(){

  const navigate = useNavigate();
  const  handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.form.name.value;
    const email = e.target.form.email.value;
    const password = e.target.form.password.value;

    const response = await axios.post('http://localhost:3000/api/auth/user/register', {
      fullName:name,
      email,
      password
    },{
      withCredentials:true
    })
    console.log(response.data);

    navigate("/");
  
  }



  return (
    <div className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1>Sign up — User</h1>
        </header>

        <form className="auth-form" onSubmit={(e)=>e.preventDefault()}>
          <label>
            <span>Full name</span>
            <input name="name" placeholder="Jane Doe" />
          </label>

          <label>
            <span>Email</span>
            <input name="email" type="email" placeholder="you@example.com" />
          </label>

          <label>
            <span>Password</span>
            <PasswordField name="password" placeholder="••••••••" />
          </label>

          <button className="submit" onClick={handleSubmit}>Create account</button>
        </form>

        <div style={{width:'100%',display:'flex',gap:12,justifyContent:'center',marginTop:18}}>
          <Link to="/food-partner/register" style={{color:'var(--muted)',textDecoration:'none'}}>Register as food partner</Link>
          <span style={{color:'var(--muted)'}}>|</span>
          <Link to="/food-partner/login" style={{color:'var(--muted)',textDecoration:'none'}}>Login as food partner</Link>
        </div>
        <footer className="auth-footer">Already have an account? <Link to="/user/login">Login</Link></footer>
      </div>
    </div>
  )
}

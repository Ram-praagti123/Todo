import React, { useState } from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const nav = useNavigate();
  const [emailaddress, setemailaddress] = useState('')
  const [pass, setpass] = useState('')
  const [submit, setsubmit] = useState(false)

  const emailchange = (e) => {
    setemailaddress(e.target.value)
  }
  const passchange = (e) => {
    setpass(e.target.value)
  }

  const submited = (e) => {

    e.preventDefault();
    setsubmit(true)
    if (!emailaddress.trim() || pass.length < 6) {
      return;
    }

    const sameemail = JSON.parse(localStorage.getItem('regdata'));
    const newUser = {
      emailaddress: emailaddress,
      pass: pass,
    };
    if (emailaddress === sameemail.email && pass === sameemail.password) {
      alert('you are next page');
      setemailaddress('')
      setpass('')
      localStorage.setItem('logindata', JSON.stringify(newUser))
      nav('/');
    }
    else {
      alert('no validate control');

    }
  }

  return (
    <> <div style={{ backgroundColor: "#504d4d", minHeight: "1000px" }}>

      <div className={'width-containers'}>
        <div className={'login'}>
          <form onSubmit={submited}>
            <h1>Login</h1>
            <p>Welocme back!</p>

            <div className={'email-password'}>
              <label>Email Address:</label>
              <input type='email' placeholder='jhon@doe.com' onChange={emailchange} name='emailaddress' value={emailaddress}></input>
              {submit && !emailaddress.trim('@') && <p style={{ color: 'red', fontSize: '30px' }}>please fill the email address required</p>}
            </div>

            <div className={'email-password'}>
              <label>Password:</label>
              <input type='password' placeholder='your password' onChange={passchange} name='pass' value={pass} ></input>
              {submit && pass.length < 6 && (
                <p style={{ color: 'red', fontSize: '30px' }}>Password fil the 6 characters required</p>
              )}
            </div>

            <div className={'email-password'}>
              <button className={'login-btn'}>Login</button>
            </div>
          </form>
        </div>
      </div>
    </div>


    </>
  )
}

export default Login

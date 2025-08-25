import React, { useState } from 'react'
import './Register.css';
import { useNavigate } from 'react-router-dom';


const Register = () => {
  const nav = useNavigate();
  const [registeradd, setregisteradd] = useState('');
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const [conformpass, setconformpass] = useState('');
  const [submited, setsubmited] = useState(false);

  const datachange = (e) => {
    setregisteradd(e.target.value)
  }
  const emailchange = (e) => {
    setemail(e.target.value)

  }
  const passwordchange = (e) => {
    setpassword(e.target.value)

  }

  const confirmpasschange = (e) => {
    setconformpass(e.target.value)

  }

  const registersubmit = (e) => {
    e.preventDefault();
    setsubmited(true);
    if (
      registeradd.trim() === '' ||
      !email.trim('@') ||
      password.length < 6 ||
      (password !== conformpass)
      //  password and conformpass useState 
    )
      return;
    const newuser = {
      username: registeradd,
      email: email,
      password: password,
      confirm_password: conformpass,
    };
localStorage.setItem('regdata', JSON.stringify(newuser));
    nav('/login')
  } 


  return (
    <> <div style={{ backgroundColor: "#504d4d", minHeight: "1000px" }}>
      <div className={'widthconainer'}>
        <div className={'register'}>

          <form onSubmit={registersubmit}>

            <h1>Register</h1>
            <p>Let's create new<br></br>account</p>

            <div className={'main-title'}>
              <label>Username:</label><br></br>
              <input type='text' onChange={datachange} name='username' value={registeradd}></input>
              {submited && registeradd.trim() === '' && <p style={{ color: 'red', fontSize: '20px' }}>please fill the username required</p>}

            </div>

            <div className={'main-title'}>
              <label>Email Address:</label><br></br>
              <input type='email' onChange={emailchange} name='email' value={email}></input>
              {submited && !email.trim('@') && <p style={{ color: 'red', fontSize: '20px' }}>please fill the email is required</p>}
            </div>


            <div className={'main-title'}>
              <label>Password:</label><br></br>
              <input type='password' onChange={passwordchange} name='password' value={password}></input>
              {submited && password.length < 6 && (
                <p style={{ color: 'red', fontSize: '20px' }}>Password fil the 6 characters required</p>
              )}
            </div>

            <div className={'main-title'}>
              <label> Conform Password:</label><br></br>
              <input type='password' onChange={confirmpasschange} name='confirm_password' value={conformpass}></input>
              {submited && password !== conformpass && (
                <p style={{ color: 'red', fontSize: '20px' }}>Passwords do not match </p>
              )}
            </div>
            <div className={'main-title'}>
              <button className={'register-btn'}>Register</button>
            </div>
          </form>
        </div>

      </div>

    </div>
    </>
  )
}

export default Register

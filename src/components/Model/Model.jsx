import React, { useState } from 'react'
import '../Model/Model.css'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'

function Model({setmodel}) {

  const navigate = useNavigate(); 
  
  const handlelogout = () => {
    localStorage.removeItem('logindata')
    navigate('/login');
  }

  return (
    <>
      {createPortal(<><div className='main-container-box'>
        <div className={'model-containers'}>
          <div className='box'>
            <p>Are you sure you want to logout?</p>

            <div className='cancel-logout-btn'>
              <button className='cancel-btn' onClick={()=>setmodel(false)}>Cancel</button>
              <button className='logout-btn2' onClick={handlelogout}>Logout</button>
            </div>
          </div>
        </div>
      </div>

      </>, document.getElementById('model'))}</>

  )

}

export default Model

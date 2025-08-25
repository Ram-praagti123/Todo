import React, { useContext, useState } from 'react'
import { TiTick } from "react-icons/ti";
import './Header.css';
import { WiDayCloudy } from 'react-icons/wi';
import { NavLink, useNavigate } from 'react-router-dom';
import Model from './Model/Model';
import { BsFillMoonStarsFill } from "react-icons/bs";
import { usecontext } from '../context/Datafetching';

const Header = () => {
  const { mode, togglemode } = useContext(usecontext)
  const [model, setmodel] = useState(false)

  const openmodel=()=>{
    setmodel(true);
  }
  return (

    <>
      {model && (<Model setmodel={setmodel} />)}
      <div className={"navbar"} >

        <h1>TODO <TiTick style={{ backgroundColor: 'yellow', color: 'black', fontSize: '25px', borderRadius: '5px' }} />
        </h1>
        <div className="nav-links">
          <ul>
            <NavLink className="nav-item" to={'/'}>Home</NavLink>
            <NavLink className="nav-item" to={'/about'}>About</NavLink>
            <NavLink className="nav-item" to={'/alltodo'}>All Todos</NavLink>
          </ul>
        </div>

        <div className={"logout-icon"}>
          <div className="weather-icon">

            <div style={{ fontSize: "40px", cursor: "pointer" }} onClick={togglemode}>
              {mode==='light' ? (<BsFillMoonStarsFill style={{fontSize: "30px", color: "white" }} />
              ) : (<WiDayCloudy style={{fontSize: "40px",color: "white" }} />
              )}

            </div>
            {/* <WiDayCloudy style={{ color: 'white', fontSize: '40px',cursor:'pointer' }} onClick={togglemode} /> */}
          </div>

          <button className={"lo-btn"} onClick={openmodel}>Logout</button>
        </div>
      </div></>
  )
}

export default Header

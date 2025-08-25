import React, { useContext, useEffect, useState } from 'react'
import './Alltodo.css'
import Header from '../Header';
import { usecontext } from "../../context/Datafetching";


const Alltodo = () => {
  const { mode } = useContext(usecontext);

  const [apidata, setapidata] = useState([]);
  async function fetchdata() {
    const response = await fetch("https://dummyjson.com/todos");
    const res = await response.json();
    setapidata(res.todos)
  }
  useEffect(() => { fetchdata() }, [])

  return (
    <>
      {/* <Header /> */}
      {/* <div style={{ backgroundColor: "#313030ff", minHeight: "1000px" }}> */}
      <div className={`home-container ${mode === 'dark' ? "bodyy-dark" : "bodyy-light"}`}>
        <div className={`${mode === 'dark' ? "about-main-dark" : "about-main-white"}`}>

          <div className={"widthscontanier"}>

            <h1 style={{
              color: mode === 'dark' ? 'white' : 'black',
            }}  >List of ToDos</h1>
            <div className={'line'}></div>

            {/* 1 */}

            {apidata?.map((item) => (<> <div className={`pending ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`} style={{
              backgroundColor: mode === 'dark' ? '#272626' : ' #D8D7D7', padding: '10px', borderRadius: '5px'
            }}>
              <p style={{
                color: mode === 'dark' ? 'white' : 'black',
              }}>{item?.todo}</p>
              <button style={{ backgroundColor: item?.completed ? 'yellow' : 'crimson' }} className={'pending-btn'}>{item?.completed ? 'completed' : 'Pending'}</button>
            </div></>))}

            {/* {apidata?.map((item)=>(<><div className={`pending ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`} style={{
              backgroundColor: mode === 'dark' ? '#272626' : '#ffffff', padding: '10px', borderRadius: '5px'
            }}>
              <p style={{
                color: mode === 'dark' ? 'white' : 'black',
              }}>{item?.todo}</p>
              <button className={'completed-btn'}>{item?.completed?'completed':'Pending'}</button>
            </div></>))}  


            <div className={`pending ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`} style={{
              backgroundColor: mode === 'dark' ? '#272626' : '#ffffff', padding: '10px', borderRadius: '5px'
            }}>
              <p style={{
                color: mode === 'dark' ? 'white' : 'black',
              }}>Watch a classic movie</p>
              <button className={'completed-btn'}>Completed</button>
            </div>

            <div className={`pending ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`} style={{
              backgroundColor: mode === 'dark' ? '#272626' : '#ffffff', padding: '10px', borderRadius: '5px'
            }}>              <p style={{
              color: mode === 'dark' ? 'white' : 'black',
            }}>Watch a documentary</p>
              <button className={'pending-btn'}>Pending</button>
            </div> */}
          </div>
        </div>
      </div>

    </>
  )
}

export default Alltodo

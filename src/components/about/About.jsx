import React, { useContext } from 'react'
import './About.css'
import { usecontext } from "../../context/Datafetching";

function About() {
  const { mode } = useContext(usecontext);

  return (
    <>
      {/* <Header /> */}
      {/* <div style={{  backgroundColor:"#313030" , minHeight: "1000px" }}> */}
      <div className={`home-container ${mode === 'dark' ? "bodyy-dark" : "bodyy-light"}`}>
        <div className={`${mode === 'dark' ? "about-main-dark" : "about-main-white"}`}>

          <div className={'widthcontanier'}>

            <h1 style={{
              color: mode === 'dark' ? 'white' : 'black',
            }} >About ToDo</h1>
            <div className={'line'}></div>

            <div className={'peregraph'}>
              <div style={{
                color: mode === 'dark' ? 'white' : 'black',
              }} >A to-do list is a list of items that <span style={{ color: ' crimson', fontSize: '27px' }}>need to be completed.</span> The items on the list can range from simple activities like replying to an email, to more complex tasks like creating project briefs.</div>
              <div style={{
                color: mode === 'dark' ? 'white' : 'black',
              }} >The items on a to-do list are usually <span style={{ color: ' crimson', fontSize: '27px' }}>action-oriented, </span>such as “Schedule a meet with the R&D team” or  “Call back customer X.” Some lists include more abstract goals, such as “improve your time management skills” or “learn how to use a new software program.</div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default About

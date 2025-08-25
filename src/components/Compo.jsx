import React from 'react'
import './Compo.css';
import { TiTick } from "react-icons/ti";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaArrowRightLong } from "react-icons/fa6";


const Compo = (props) => {
  
  return (
    <div className={"componet"}>
  <p style={{ textDecoration: props.completed ? 'line-through' : 'none' }}>
      {props.add}</p>

      <div className={"icon"}>
      
      <TiTick  onClick={props.strikehandler} style={{ backgroundColor: 'yellow', color: 'white',size:16 ,borderRadius:'6px',padding:'5px' }} />
      <FaEdit onClick={props.edithandler} style={{ backgroundColor: 'blue', color: 'white',size:16,borderRadius:'6px',paddingLeft:'5px',padding:'5px'}} />
      <MdDelete onClick={props.deltehandler} style={{ backgroundColor: 'crimson', color: 'white' ,size:16 ,borderRadius:'6px',fontSize: '40px' ,padding:'5px' }} />
      <FaArrowRightLong  onClick={props.detailspage} style={{ backgroundColor: 'black', color: 'white' ,borderRadius:'6px',padding:'5px'}} />
</div>

    </div>

  )
}

export default Compo

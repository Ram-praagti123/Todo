import React, { useContext, useEffect, useState } from 'react'
import './Mytodo.css';
import { TiTick } from "react-icons/ti";
import { usecontext } from '../context/Datafetching';
import Header from './Header';


const Mytodo = ({ formhandler, editItem }) => {
  const [add, setadd] = useState('');
  const [message, setmessage] = useState('');
  const { mode, togglemode } = useContext(usecontext);

  useEffect(() => {
    if (editItem) {
      setadd(editItem.add);
    }
  }, [editItem])


  const handlechange = (e) => {
    setadd(e.target.value);
    if (add.trim().length >= 0) {
      setmessage('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (add.trim() === '') {
      setmessage('Please fill the form');

    } else {
      setadd('');
      setmessage('')
      formhandler(add);
    };
  }
  return (
    <>
      <div className="main-container">

        <form onSubmit={handleSubmit}>
 
          <h1 style={{
            color: mode === 'dark' ? 'white' : 'black',
          }}  >My Todos
            <TiTick style={{ backgroundColor: 'yellow', color: 'black', fontSize: '35px', borderRadius: '5px', marginLeft: '10px' }} />
          </h1>

          <div className={"input-wrapper"}>
            <input type="text" placeholder='Enter  your task...' onChange={handlechange} name="add" value={add}></input>
            <button className={"btn"}>{editItem ? 'update' : 'Add'}</button>
          </div>

          <p style={{ color: 'red', fontSize: '30px', margin: '30px' }}>{message}</p>

        </form>
      </div>

    </>
  );
};

export default Mytodo 

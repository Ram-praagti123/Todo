import React, { useContext, useEffect, useState } from 'react'
import Header from './Header';
import Mytodo from './Mytodo';
import Compo from './Compo';
import { usecontext } from '../context/Datafetching';
import { useNavigate } from 'react-router-dom';

function Home() {
  const { formdata, setFormdata, mode } = useContext(usecontext)
  const [editId, setEditId] = useState(null);
  const [rightclick, setrightclick] = useState(false);
  const navigate = useNavigate();
  
  // edit
  const formhandler = (add) => {
    if (editId !== null) {

      const updated = formdata.map(item =>
        item.id === editId ? { ...item, add } : item
      );
      setFormdata(updated);
      setEditId(null);
    } else {

      setFormdata(prev => [...prev, { id: Math.random(), add, completed: false }]);
    }
  };

  // strick
  const strikehandler = (id) => {
    const updated = formdata.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item);
    setFormdata(updated);
  };

  // edithandler
  const edithandler = (id) => {
    setEditId(id);
  };

  // delete handler
  const deltehandler = (id) => {
    console.log(id);

    // delete data
    const deletedata = formdata.filter((item) => item.id !== id)
    console.log(deletedata);
    setFormdata(deletedata);
  }
  
  const detailspage = (id) => { navigate(`details/${id}`) }

  // useEffect
  useEffect(() => { localStorage.setItem('Notelist', JSON.stringify(formdata)) }, [formdata])

  // edit find
  const editItem = formdata?.find(item => item.id === editId);

  return (
    <>
      {/* <div style={{ backgroundColor: "#504d4d", minHeight: "1000px" }}> */}

      {/* <Header /> */}
      <div className={`home-container ${mode === 'dark' ? "body-dark" : "body-light"}`}>
        <div className={`${mode === 'dark' ? "todo-main-dark" : "todo-main-white"}`}>


          <div className="width-conainer">

            <Mytodo formhandler={formhandler} editItem={editItem} />

            <div className="data">

              {/*  no task added */}
              {formdata.length === 0 ? (
                <p style={{ paddingLeft: '30%', color: 'white', fontSize: '40px', margin: '20px', fontFamily: 'sans-serif' }}>No task added</p>
              ) : (
                // map method
                formdata.map((item, index) => (
                  <Compo key={index} add={item.add} completed={item.completed}
                    strikehandler={() => strikehandler(item.id)}
                    deltehandler={() => deltehandler(item.id)}
                    edithandler={() => edithandler(item.id)}
                    detailspage={() => detailspage(item.id)}
                  />
                ))
              )}
            </div>
          </div>

        </div>
      </div>

      {/* <Register/>
       <Login/> */}
    </>
  )
}

export default Home

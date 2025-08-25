import React, { useContext } from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { usecontext } from '../context/Datafetching';

function Detailspage() {
    const param=useParams();
    const {formdata}=useContext(usecontext);
    const filterdata=formdata.filter((item)=>item.id==param.id)

  return (
   <div>
    {/* <Header/> */}
    {filterdata[0].add}
   </div>
  )
}

export default Detailspage

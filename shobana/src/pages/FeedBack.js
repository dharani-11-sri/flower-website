
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { FiEdit } from "react-icons/fi";

const FeedBack = () => {
     const[ProductItems,setProductsItems]=useState([]);

  useEffect(()=>{
      fetch(`http://localhost:7000/getfeedback`)
      
      .then((res)=>res.json())
      .then((data)=>
          setProductsItems(data))
  },[])
  const DeleteItems=(id)=>{
        fetch(`http://localhost:7000/remove/${id}`,{
          method:"DELETE",})
          .then((res)=>res.json())
          .then((data)=>{
              toast.error('deleted successfully');
          setProductsItems((prevProductItems)=>prevProductItems.filter((Items)=>Items._id!==id))
       })
       }
  
  

   return (
    <div>
      <div className='card table2'>
      <div className='card-body'>
  <table>
        <div className='table1 '>
    
            {ProductItems?.map((Item) =>(

              <div class="card"  key={Item._id}>
  <div class="card-header">
    Ratiing
  </div>
  <div class="card-body">
    <h5 class="card-title">{Item.rating}</h5>
    <p class="card-text">{Item.des}</p>
    <button className='table3' placeholder='delete'onClick={()=>DeleteItems(Item._id)}>delete</button>
                        <Link to={`/edit/${Item._id}`}><button><FiEdit /></button></Link> 
                        
  </div>
</div>
                     
            ))}
        </div>
        {/* <div className='table2'>
        <button  placeholder='submit'>submit</button>
        </div> */}
  </table>
  </div>
  </div>
    </div>
  )
}

export default FeedBack



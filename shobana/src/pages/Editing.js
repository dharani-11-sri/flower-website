import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { toast,ToastContainer } from 'react-toastify';

const Editing = () => {
  
    const{id}=useParams();

    const [productsItems,setproductsItems]=useState ({
    })    
    useEffect(()=>{
     fetch(`http://localhost:7000/getoneaddress/${id}`)
       .then((res)=>res.json()) 
       .then((data)=>setproductsItems(data))
      },[])

    const handleUpdate=(event)=>{
    event.preventDefault();   

    const form=event.target;
    
    const ADDRESS=form.address.value;
    const PINCODE=form.pincode.value;
    const PHONENUMBER=form.phonenumber.value;

    const update={ADDRESS,PINCODE,PHONENUMBER};

    console.log(update);

    fetch(`http://localhost:7000/feededit/${id}`,{
        method:"PATCH",
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(update),
        })
        .then((res)=>res.json())
        .then((data)=>{
        toast.warn("successfully updated");
        window.location.href="/getadd";
        })
    } 
 
 return (
    <div>
      <ToastContainer />
    <div class="card update6">
    <div class="card-body update5">
<form onSubmit={handleUpdate}>
       <h2>EDIT</h2>
        
       <div class="update1">
           <label value="address"><b>ADDRESS</b></label>
           <input type='text' name="address" defaultValue={productsItems.ADDRESS}className='ms-3'/>
           </div>
           
           <div class="update3">
           <label value="pincode"><b>PINCODE</b></label>
           <input type='numbers' name="pincode" defaultValue={productsItems.PINCODE}className='ms-3'/>
           </div>
           <div class="update4">
           <label value="phonenumber"><b>PHONENUMBER</b></label>
           <input type='numbers'name="phonenumber" defaultValue={productsItems.PHONENUMBER} className='ms-3'/>
       </div>
       <section className='update9'>
       
       <div class="update7 ms-3">
           <button type="submit" class="btn btn-primary">UPDATE</button>
           
       </div>
    </section>
   </form>
   </div>
   </div>
   </div>
  )
}


export default Editing


                                                   
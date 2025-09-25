import React from 'react'                                         
import { ToastContainer ,toast } from 'react-toastify';
// import { useEffect } from 'react'; 
   
const Address = () => {


    const handleSubmit=(event)=>{

        event.preventDefault();
        
        const form=event.target;

        const ADDRESS=form.ADDRESS.value;
        const PINCODE=form.PINCODE.value;
        const PHONENUMBER =form.PHONENUMBER.value;

        // const quantity=1;

        if(ADDRESS===""||PINCODE==="" ||PHONENUMBER==="")
        {
            toast.warn('Kindly Fill All Fields ');
        }else{
          const fata={ADDRESS,PINCODE,PHONENUMBER};
                // console.log(foods,"foods in object   ");                                                                                                      
            fetch('http://localhost:7000/address',{
               method:"POST",
               headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(fata),
            })
    
            .then((data)=>{
                
                toast.success('added successfully');
                form.reset();
                window.location.href="/getadd "
            }
            )

        }
        }

        return (
            <div>
                <ToastContainer/>  
              {/* <div class="card upload6">
         <div class="card-body upload5"> */}
        <form onSubmit={handleSubmit} >
            <h2>UPLOAD</h2>
          
            <div class="upload1">    
                <label ><b>ADDRESS</b></label>
                <input type='text' name='ADDRESS' className='ms-3'/>
            </div>
          <div class="upload3">
                <b>PINCODE</b>
                <input type='numbers' name='PINCODE' className='ms-3'/>
                </div>
                
           <div class="upload4">
                <label ><b>PHONENUMBER</b></label>
                <input type='numbers' name='PHONENUMBER' className='ms-3'/>
            </div>

            <div class="upload7">
                <button type="submit" class="btn btn-primary">upload</button>
                
            </div>
        </form>
        </div>
    
    
       )

}


export default Address


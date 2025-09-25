     
import React from 'react'                                  
import { ToastContainer ,toast } from 'react-toastify';
// import { useEffect } from 'react'; 
const Upload = () => {
    
    const handleSubmit=(event)=>{

        event.preventDefault();  
        const form=event.target;   

        const img=form.img.value;
        const des=form.des.value;
        const price=form.price.value;

        const quantity=1;

        if(img===""||des==="" ||price==="")
        {
            toast.warn('Kindly Fill All Fields ');
        }else{
          const fata={img,des,price,quantity};
                // console.log(foods,"foods in object   ");                                                                                                      
            fetch('http://localhost:7000/upload',{
               method:"POST",
               headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(fata),
            })
    
            .then((data)=>{
                
                toast.success('added successfully');
                form.reset();
                window.location.href="/up"
            }
            )

        }
       }

        return (
            <div>
                <ToastContainer/>  
              <div class="card upload6">
         <div class="card-body upload5">
        <form onSubmit={handleSubmit} >
            <h2>UPLOAD</h2>
          
            <div class="upload1">    
                <label ><b>IMAGE</b></label>
                <input type='img' name="img" className='ms-3'/>
            </div>
             
                <div class="upload3">
                <label><b>DES</b></label>
                <input type='text' name='des' className='ms-3'/>
                </div>
                
           <div class="upload4">
                <label ><b>PRICE</b></label>
                <input type='numbers' name='price' className='ms-3'/>
            </div>

            <div class="upload7">
                <button type="submit" class="btn btn-primary">upload</button>
                
            </div>
        </form>
        </div>
        </div>
    </div>
    
       )

}


export default Upload


import React from 'react' 
import {ToastContainer ,toast} from 'react-toastify';
// import { useEffect } from 'react'; 

const Refeedback = () => {

    const handleSubmit=(event)=>{

        event.preventDefault();
        
        const form=event.target;

        const rating=form.rat.value;
        const des=form.des.value;


        if(rating==="" ||des==="")
        {
            toast.warn('Kindly Fill All Fields ');
        }else{
            const fata={rating,des};
            // console.log(foods,"foods in object   ");
            
            fetch('http://localhost:7000/feedback',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(fata),
            })
            .then((data)=>{
                toast.success('added successfully');
                form.reset();
                window.location.href="/feed"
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
          
             
                <div class="upload3">
                <label><b>Ratiing</b></label>
                <input type='text' name='rat' className='ms-3'/>
                </div>
                
        
                <div class="upload3">
                <label><b>Description</b></label>
                <input type='text' name='des' className='ms-3'/>
                </div>
                

            <div class="upload7">
                <button type="submit" class="btn btn-primary">upload</button>
                
            </div>
        </form>
        </div>
    //     </div>
    // </div>
       )
}


export default Refeedback


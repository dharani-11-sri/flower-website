 import React, { useState } from 'react'
import { register } from './Auth';
import { useNavigate } from 'react-router-dom';
 
const Register = () => {

    const [username,setusername]=useState('');    
    const [password,setpassword]=useState('');
    const [Address,setadresss]=useState('');  
    const [Phonenumber,setphonenumber]=useState('');  
    
     const [pincode,setpincode]=useState('');  
    
    const [error,seterror]=useState('');
    const [success,setsucess]=useState('')
    const navigate=useNavigate();

    const handleSubmit=async(e)=>{
         e.preventDefault();
         try{
            await register(username,password);
            setsucess('Registered Succuseffly');
            seterror('');
            navigate("/login");
         }catch(err){
            console.log("Registration Error",err);
            seterror("Registration Failed");
            setsucess('');
         }
    }

    return (
            <form onSubmit={handleSubmit}>
                <label>UserName</label>
                <input 
                    type='text'
                    name='name' 
                    value={username}
                    onChange={(e)=>setusername(e.target.value)}/>

            <br></br><br></br>

            <label>Password</label>
                <input 
                   type='password'
                    name='password' 
                    value={password}
                    onChange={(e)=>setpassword(e.target.value)}/>
        <br></br><br></br>

        <label>Address</label>
                <input 
                    type='text'
                    name='name' 
                    value={username}
                    onChange={(e)=>setadresss(e.target.value)}/>
 <br></br><br></br>


<label>Phone number</label>
                <input 
                    type='Phone number'
                    name='Phone number' 
                    value={username}
                    onChange={(e)=>setphonenumber(e.target.value)}/>
 <br></br><br></br>


<label>pincode</label>
                <input 
                    type='pincode'
                    name='pincode' 
                    value={username}
                    onChange={(e)=>setpincode(e.target.value)}/>
 <br></br><br></br>


        <button type='submit'>Register</button>
        {success && <p style={{color:"Green"}}>{success}</p>}
        {error && <p style={{color:'red'}}>{error}</p>}
            </form>
    )
}
 
export default Register





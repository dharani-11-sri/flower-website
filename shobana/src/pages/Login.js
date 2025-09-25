import React, { useState } from 'react';
import { login } from './Auth';
import { useNavigate } from 'react-router-dom';
import './Login.css';
 
const Login = () => {

    const [username,setusername]=useState('');
    const [password,setpassword]=useState('');
     const [Address,setadresss]=useState('');
    const [Phonenumber,setphonenumber]=useState('');
    const [pincode,setpincode]=useState('');
    const [error,seterror]=useState('');
    const [success,setsucess]=useState('')
     const navigate=useNavigate()

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const token = await login(username, password); 
            console.log('Login successful, token:', token);
            alert('Login successful');
            setusername('')
            setpassword('')
            setadresss('')
            setphonenumber('')
            setpincode('')
        
            setsucess('Successfully Logged In')
            seterror('')
            navigate("/Home")
            
        }catch(err){
            console.log('Login Error',err)
            seterror('Logged In Failed')
            setsucess('')
        
        }
   }

  return (
    <form onSubmit={handleSubmit}>
    <label className='user'>UserName</label>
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

 <label className='user'>Address</label>
    <input 
        type='text'
        name='name' 
        value={Address}
        onChange={(e)=>setadresss(e.target.value)}/>

 <br></br><br></br>

  <label className='user'>Phonenumber</label>
    <input 
        type='Phonenumber'
        name='phonenumber' 
        value={Phonenumber}
        onChange={(e)=>setphonenumber(e.target.value)}/>

 <br></br><br></br>

  <label className='user'>pincode</label>
    <input 
        type='pincode'
        name='pincode' 
        value={pincode}
        onChange={(e)=>pincode(e.target.value)}/>

 <br></br><br></br>

  <label className='user'>UserName</label>
    <input 
        type='text'
        name='name' 
        value={username}
        onChange={(e)=>setusername(e.target.value)}/>

 <br></br><br></br>

  <label className='user'>UserName</label>
    <input 
        type='text'
        name='name' 
        value={username}
        onChange={(e)=>setusername(e.target.value)}/>

 <br></br><br></br>

  <label className='user'>UserName</label>
    <input 
        type='text'
        name='name' 
        value={username}   
        onChange={(e)=>setusername(e.target.value)}/>

 <br></br><br></br>

  <label className='user'>UserName</label>
    <input 
        type='text'
        name='name' 
        value={username}
        onChange={(e)=>setusername(e.target.value)}/>

 <br></br><br></br>

    <button type='submit'>Login</button>
    {success && <p style={{color:"Green"}}>{success}</p>}
    {error && <p style={{color:'red'}}>{error}</p>}

</form>
  )
}

export default Login

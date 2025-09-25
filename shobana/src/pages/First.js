import React from 'react'
import img from "../image/F1.webp"
import img1 from"../image/F2.webp"
import img2 from"../image/F3.webp"
import img3 from"../image/F4.webp"
import img4 from"../image/F5.webp"



// import cn1 from "../image/cn1.webp"
// import cn2 from "../image/cn2.webp"
// import cn3 from "../image/cn3.webp"
// import cn4 from "../image/cn4.webp"
// import cn5 from "../image/cn5.webp"
// import cn6 from "../image/cn6.webp"
// import cn7 from "../image/cn7.webp"
// import cn8 from "../image/cn8.webp"

import FiestData from '../mapping/First'


import './First.css';




import {useSelector,useDispatch} from "react-redux";
import { addTocart,deleteFromCart } from '../redux/CardSlice'

const First = () => {
  
   const cartitems=useSelector((state)=>state.Cart.cartitems);
    const dispatch=useDispatch();

    const addCart=(item)=>{
      dispatch(addTocart(item))
    }
   
    const deleteCart=(item)=>{
          dispatch(deleteFromCart(item))
      }
   



  return (
    <div className='first'>
      <div className='colm11'>
      
      <h1> Soft sentiments </h1>
      <p> say more with the univeral language of the flowers </p>
      <img src= {img}/>
      <img src= {img1}/>
      <img src= {img2}/>
      <img src= {img3}/>
      <img src= {img4}/>



  
      </div> <br></br>




<div className='cc1 '>
        <div class="card-group row">
            {
              FiestData.map(
                (item)=>
                    <div className='col-3'  key={item.id}>
                  <div className="card col">
                        <img src = {item.img}/>
                        <div class="card-body">
                          <h5 class="card-title"> {item.name}</h5>
                          <p class="card-text">{item.price}</p>
                           {
                              cartitems.find(Items=>Items.id===item.id)?(
<button class="btn btn-danger cartbutton" onClick={()=>deleteCart(item)} > Remove From Cart </button>)
      :
(<button class="btn btn-danger cartbutton"  onClick={()=>addCart(item)} > Add To Cart </button>)
                              }
                                </div>   
                      </div>

                    </div>
                
                
              )
            }
        
          
           {/* <div class="card">
            <img src={cn2}/>
            <div class="card-body">
              <h5 class="card-title"> Flowers </h5>
              <p class="card-text">678</p>
            </div>
            
          </div>
          <div class="card">
            <img src={cn3}/>
            <div class="card-body">
              <h5 class="card-title">CAKES</h5>
              <p class="card-text">789</p>
            </div>
            
          </div>
        <div class="card">
            <img src={cn4}/>
            <div class="card-body">
              <h5 class="card-title">HAMPERS</h5>
              <p class="card-text">456</p>
            </div>
          </div> 
        
        </div><br></br>
        
        
        
        
                
        <div class="card-group">
          <div class="card">
            <img src={cn5}/>
            <div class="card-body">
              <h5 class="card-title">FLOWERS </h5>
              <p class="card-text">567 </p>
            </div>
            
          </div>
           <div class="card">
             <img src={cn6}/>
             <div class="card-body">
               <h5 class="card-title">EXPERIENCES</h5>
               <p class="card-text">678</p>
           </div>
            
           </div>
           <div class="card">
             <img src={cn7}/>
             <div class="card-body">
               <h5 class="card-title">PLANT</h5>
        <p class="card-text">567.</p>
             </div>
               </div>
        
         <div class="card">
             <img src={cn8}/>
           <div class="card-body">
              <h5 class="card-title"> JOYS</h5>
              <p class="card-text">456</p>
             </div>
            
     </div>  */}
          
        
      










</div>


      










    </div>
    </div>

  )
}

export default First

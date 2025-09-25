import React from 'react'
// import c1 from "../image/c1.webp"
// import c2 from "../images/c2.webp"
// import c3 from "../images/c3.webp"
// import c4 from "../images/c4.webp"
// import c5 from "../images/c5.webp"
// import c6 from "../images/c6.webp"
// import fw7 from "../images/fw7.webp"
// import fw8 from "../images/fw8.webp"
import './Third.css';

import ThirdData from '../mapping/Third'

import {useSelector,useDispatch} from "react-redux";
 import { addTocart,deleteFromCart } from '../redux/CardSlice'


const Third = () => {

  
   const cartitems=useSelector((state)=>state.Cart.cartitems);
      const dispatch=useDispatch();
  
      const addCart=(item)=>{
        dispatch(addTocart(item))
      }
     
      const deleteCart=(item)=>{
            dispatch(deleteFromCart(item))
        }
     
  
  return (
    <div className='cc3'>

        <div class="card-group row ">
          {
            ThirdData.map(
            (item)=>
              <div className='col-3'  key={item.id}>
          <div class="card col">
            <img src = {item.img}/>
            <div class="card-body">
              <h5 class="card-title"> {item.name} </h5>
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

            
           {/* </div>
          <div class="card">
            <img src={c2}/>
            <div class="card-body">
              <h5 class="card-title"> WHOLESALE FEAST </h5>
              <p class="card-text">678</p>
            </div>
            
          </div>
          <div class="card">
            <img src={c3}/>
            <div class="card-body">
              <h5 class="card-title">SUNSHINE  RADIENCE </h5>
              <p class="card-text">789</p>
            </div>
            
          </div>
        
        <div class="card">
            <img src={c4}/>
            <div class="card-body">
              <h5 class="card-title">SWEET BLISS</h5>
              <p class="card-text">456</p>
            </div>
          </div>
        
        </div><br></br>
        
        
        
        
        
        
        <div class="card-group">
          <div class="card">
            <img src={c5}/>
            <div class="card-body">
              <h5 class="card-title"> PUEPLE RAKHI RITUALS
 </h5>
              <p class="card-text">567 </p>
            </div>
            
          </div>
          <div class="card">
            <img src={c6}/>
            <div class="card-body">
              <h5 class="card-title">SWEET RAKHI  TRADTION </h5>
              <p class="card-text">678</p>
            </div>
            
          </div>
          <div class="card">
            <img src={fw7}/>
            <div class="card-body">
              <h5 class="card-title">PLANT</h5>
              <p class="card-text">567.</p>
            </div>
              </div>
        
        
        
        <div class="card">
            <img src={fw8}/>
            <div class="card-body">
              <h5 class="card-title"> JOYS</h5>
              <p class="card-text">456</p>
            </div>
             */}
          
        

        
        </div>
      </div>  
        
      
  )
}

export default Third

import React from 'react'



import img21 from"../image/flo1.webp"
import img22 from"../image/flo2.webp"
import img23 from"../image/flo3.webp"
import img24 from"../image/flo4.webp"
import img25 from"../image/flo5.webp"
import img26 from"../image/flo6.webp"





// import ci1 from "../Images/ci1.webp"
// import ci2 from "../images/ci2.webp"
// import ci3 from "../images/ci3.webp"
// import ci4 from "../images/ci4.webp"


//  import ci5 from "../images/ci5.webp"
//  import ci6 from "../images/ci6.webp"
//  import ci7 from "../images/ci7.webp"
//  import ci8 from "../images/ci8.webp"
import './Second.css';




 import SecondData from '../mapping/Second'

import {useSelector,useDispatch} from "react-redux";
 import { addTocart,deleteFromCart } from '../redux/CardSlice'


// import First from '../mapping/First.js';


// import ci8 from "../images/ci8.webp"

// import ci1 from "../images/ci1.webp"


const Second = () => {
const cartitems=useSelector((state)=>state.Cart.cartitems);
    const dispatch=useDispatch();

    const addCart=(item)=>{
      dispatch(addTocart(item))
    }
   
    const deleteCart=(item)=>{
          dispatch(deleteFromCart(item))
      }
   

  return (
    <div className='second'>
        <div className='secondimgcontasiner'>
        <img src= {img21} width={40} height={20}/>
        <img src= {img22} width={40} height={20}/>
        <img src= {img23} width={40} height={20}/> 
        <img src= {img24} width={40} height={20}/>
        <img src= {img25} width={40} height={20}/>
        <img src= {img26} width={40} height={20}/>
        
        
        </div><br></br>

 <div class="cc2">
<div class="card-group">
  {
   SecondData.map(
   (item)=>
  
   <div className='col-3'  key={item.id}>
    <div class="card"> 
    <  img src = {item.img}/>
    <div >
      <h5 >{item.name}</h5>
      <p >{item.price}</p>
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
</div>
 </div>
    </div>
  )
  }

export default Second

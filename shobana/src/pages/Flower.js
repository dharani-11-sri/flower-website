import React from 'react'

import img from "../image/F1.webp"
import img1 from"../image/F2.webp"
import img2 from"../image/F3.webp"
import img3 from"../image/F4.webp"
import img4 from"../image/F5.webp"



// import img5 from "../image/i1.webp"
import img6 from"../image/i2.webp"
import img7 from"../image/i3.webp"
import img8 from"../image/i4.webp"
import img9  from"../image/i5.webp"
import img10 from "../image/i6.webp"
import img11 from"../image/i7.webp"
import img12 from"../image/i8.webp"
import img13 from"../image/i9.webp"
import img14  from"../image/i10.webp"
import img15 from"../image/i11.webp"
import img16  from"../image/i12.webp"

// import img17 from "../image/fw1.webp"
// import img18 from"../images/fl.2.webp"
// import img19 from"../images/fl.3.webp"
// import img20 from"../images/fl.4.webp"
// import img221 from"../images/fl.5.webp"
// import img222 from"../images/fl6.webp"
// import img223 from"../images/fl.7.webp"
// import img224 from"../images/fl.8.webp"




import img21 from"../image/flo1.webp"
import img22 from"../image/flo2.webp"
import img23 from"../image/flo3.webp"
import img24 from"../image/flo4.webp"
import img25 from"../image/flo5.webp"
import img26 from"../image/flo6.webp"
 import img27 from"../image/Back.1.jpg"



 import s1 from "../image/s1.webp"
import s2 from"../image/s2.webp"
import s3 from"../image/s3.webp"
import s4 from"../image/s4.webp"
import s5 from"../image/s5.webp"
import s6 from "../image/s6.webp"
import s7 from"../image/s7.webp"
import s8 from"../image/s8.webp"
import s9 from"../image/s9.webp"
import s10 from"../image/s10.webp"
import s11 from"../image/s11.webp"
import s12  from"../image/s12.webp"
import s13  from"../image/s13.webp"
import s14   from"../image/s14.webp"
import s15   from"../image/s15.webp"
 import s16   from"../image/s16.webp"


import s17 from "../image/Back2.webp"



import ic1 from "../image/ic1.webp"




import './Flower.css';

import Flowers from '../mapping/Flowers'
 
const Flower = () => {
  return (
   
   <div className='row1'> 
       <div className='colm1'>

<h1> Soft sentiments </h1>
<p> say more with the univeral language of the flowers </p>
<img src= {img}/>
<img src= {img1}/>
<img src= {img2}/>
<img src= {img3}/>
<img src= {img4}/>

</div> 
<br></br> 
 <div>
    <h2>Hand-Delivered Across India</h2>   
     <div className='col2'>
       
      
{/* <img src= {img5}/> */}
<img src= {img6}/>
<img src= {img7}/>
<img src= {img8}/>
<img src= {img9}/>
<img src= {img10}/>
<img src= {img11}/>
<img src= {img12}/>
<img src= {img13}/>
<img src= {img14}/>
<img src= {img15}/>
<img src= {img16}/>
    </div><br></br> 
    </div>
    

<div className='col3'>
<h3>Best selling Blooms </h3>
<p> Floral Arrangements that get the most love  </p>
<div className="row">
  {Flowers.map((item)=>(
  <div className="col"  key={item.id}>
     
    <img src= {item.img} />
    <div class="card-body">
      <h5 class="card-title"> {item.tittle}</h5>
      <p class="card-text"> {item.price}</p>
    </div>
    </div>
    
    
    ))}






    {/* <div class="card-footer">
      <small class="text-muted">4.13 (49)  Same day delivery</small>
    </div>
  </div>
  <div class="card">
    <img src={img19}/>
    <div class="card-body">
      <h5 class="card-title">BLOOM BURST </h5>
      <p class="card-text">$1499.</p>
    </div>
    <div class="card-footer">
      <small class="text-muted">4.3 (499)  Same day delivery</small>
    </div>
  </div>
<div class="card">
    <img src={img20}/>
    <div class="card-body">
      <h5 class="card-title"> BLUE BUATY FLOWER </h5>
      <p class="card-text">$1799</p>
    </div>
    <div class="card-footer">
      <small class="text-muted">4.5 (419)  Same day delivery</small>
    </div>
  </div>
<div class="card">
    <img src={img221}/>
    <div class="card-body">
      <h5 class="card-title">LIAC FLOWER</h5>
      <p class="card-text">$1566</p>
    </div>
    <div class="card-footer">
      <small class="text-muted">4.3 (499)  Same day delivery</small>
    </div>
  </div>
</div><br></br>
<div class="card-group">
  <div class="card">
    <img src={img222}/>
    <div class="card-body">
      <h5 class="card-title">PECH PERFICATION </h5>
      <p class="card-text">$1339</p>
    </div>
    <div class="card-footer">
      <small class="text-muted">4.13 (49)  Same day delivery</small>
    </div>
  </div>
  <div class="card">
    <img src={img223}/>
    <div class="card-body">
      <h5 class="card-title">BLOOM BURST </h5>
      <p class="card-text">$1499.</p>
    </div>
    <div class="card-footer">
      <small class="text-muted">4.3 (499)  Same day delivery</small>
    </div>
  </div>
<div class="card">
    <img src={img224}/>
    <div class="card-body">
      <h5 class="card-title"> BLUE BUATY FLOWER </h5>
      <p class="card-text">$1799</p>
    </div>
    <div class="card-footer">
      <small class="text-muted">4.5 (419)  Same day delivery</small>
    </div>
  </div>
<div class="card">
    <img src={img17}/>
    <div class="card-body">
      <h5 class="card-title">LIAC FLOWER</h5>
      <p class="card-text">$1566</p>
    </div>
    <div class="card-footer">
      <small class="text-muted">4.3 (499)  Same day delivery</small>
    </div> */}
  {/* </div>
</div><br></br>
 */}





<div className='col4'>


  <img src= {img21}/>
<img src= {img22}/>
<img src= {img23}/>
<img src= {img24}/>
<img src= {img25}/>
<img src= {img26}/>

</div>

<div className='coll5'>

  {/* <h1 className='ww' >Well of frame </h1> */}
  <img src ={img27}/>
</div>





<div className='coll6'>
  <h1>Delivering world wide</h1>
  <div className='scrollimgcontainer'>
  <img src={s1}></img>
  <img src={s2}></img>
  <img src={s3}></img>
  <img src={s4}></img>
  <img src={s5}></img>
  <img src={s6}></img>
  <img src={s7}></img>
  <img src={s8}></img>
  <img src={s9}></img>
  <img src={s10}></img>
  <img src={s11}></img>
  <img src={s12}></img>
  <img src={s13}></img>
  <img src={s14}></img>
  <img src={s15}></img>
  <img src={s16}></img>
  </div>



`</div>


<div className='col7'>
  <img src= {s17}></img>
</div>



<div className='col8'>

   <img src={ic1}></img>

</div>

<div className='col9'>


<video muted  autoPlay loop controls src='https://res.cloudinary.com/interflora/video/upload/f_auto,q_auto,t_pnopt9prodlp/banners/_m_reels_830_1754547442589.mp4'/>
<video muted  autoPlay loop controls src= 'https://res.cloudinary.com/interflora/video/upload/f_auto,q_auto,t_pnopt9prodlp/banners/_celebrate_new_beginnings_m_reels_830_1754548774554.mp4'/>          
<video muted autoPlay loop controls  src='https://res.cloudinary.com/interflora/video/upload/f_auto,q_auto,t_pnopt9prodlp/banners/relationships_that_matter_m_reels_830_1754548860323.mp4'/>       
</div>

</div>
 </div>
 </div>
  
  
)
  
};

export default Flower;
  
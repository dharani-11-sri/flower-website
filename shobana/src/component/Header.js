
import React from 'react'
 import {Link } from 'react-router-dom';
      // import NW from "../image/NW.png";
  import im5 from '../image/NW..png';
import './Header.css';
<link href='https://cdn.boxicons.com/fonts/basic/boxicons.min.css' rel='stylesheet'></link>

const Header = () => {


  return (
    <div  className='navigation'>
      <div className='navmavtest'>

        <ul class="nav nav-tabs">
<li class="nav-item">
    <Link class="nav-link Dha " to="/First" tabindex="-1" aria-disabled="true"> CONGUARTS FLOWERS </Link><i class='bxr  bx-user-circle'  ></i> 
  </li>


 <li class="nav-item">
    <Link class="nav-link Dha " to="/Second" tabindex="-1" aria-disabled="true"> GIFT HAPPERS</Link><i class='bxr  bx-heart-circle'  ></i> 
  </li>


  {/* <li class="nav-item">
 <Link class="nav-link " to="/" tabindex="-1" aria-disabled="true"> <img src={NW}/></Link>
  </li> */}
  <li class="nav-item">
    <Link class="nav-link Dha " to="/Third" tabindex="-1" aria-disabled="true"> RAKHI HAPPERS</Link>
  </li>
   {/* <li class="nav-item">
     <img src= {im5}/> 
  </li>  */}
  <li class="nav-item">
    <Link class="nav-link Dha " to="/Fourth" tabindex="-1" aria-disabled="true"> BUISNESS </Link>
  </li>


   <li class="nav-item">
    <Link class="nav-link Dha " to="/CartPage" tabindex="-1" aria-disabled="true">CARDPAGE</Link>
  </li>
  <li class="nav-item">
    <Link class="nav-link Dha " to="/form" tabindex="-1" aria-disabled="true">UPLOAD</Link>
  </li>
  {/* <li class="nav-item">
    <Link class="nav-link Dha " to="/BA" tabindex="-1" aria-disabled="true">FEED BACK</Link>
  </li> */}
   <li class="nav-item">
    <Link class="nav-link Dha " to="/re" tabindex="-1" aria-disabled="true">READDESS</Link>
  </li>
  {/* <li class="nav-item">
    <Link class="nav-link Dha " to="/Singlecrude" tabindex="-1" aria-disabled="true">SINGLE</Link>
  </li>
  <li class="nav-item">
    <Link class="nav-link Dha " to="/Curde" tabindex="-1" aria-disabled="true">SINGLECURDE</Link>
  </li> */}
  <li class="nav-item">
    <Link class="nav-link Dha " to="/Auth" tabindex="-1" aria-disabled="true">REGISTERED</Link>
  </li>
  <li class="nav-item">
    <Link class="nav-link Dha " to="/login" tabindex="-1" aria-disabled="true">LOGIN</Link>
  </li>


    <li class="nav-item1" >
 <Link class="nav-link " to="/" tabindex="-1" aria-disabled="true"> <img className='nwimg'src={im5} width={70}/></Link>
  </li>  
  
</ul>

  {/* <div class="nav-icon" >
 <Link to="/" tabindex="-1" aria-disabled="true"> <img src={im5}/></Link>
  </div>  */}

    </div>

</div>

  )
}

export default Header

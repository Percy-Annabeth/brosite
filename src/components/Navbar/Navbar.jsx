import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import "./Navbar.css";

import cart from "../Assets/cart-regular-36.png";
import logo from "../Assets/bro-logo-18.png";
import { ShopContext } from '../../context/ShopContext';

const Navbar = () => {
    const [menu,setMenu] = useState("shop");
    const {getTotalCartItems} = useContext(ShopContext);

  return (
    <div className='navbar'>
        <div className='nav_logo'>
            <img src={logo} alt="BRO" />
            <p>BroSite</p>
        </div>
        <ul className='nav_menu'>
            <li onClick={()=>{setMenu("shop")}}><Link style={{textDecoration:"none",color:"darkgray"}} to="/">Shop</Link> {menu==="shop"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("men")}}><Link style={{textDecoration:"none",color:"darkgray"}} to="/men">Men</Link> {menu==="men"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("women")}}><Link style={{textDecoration:"none",color:"darkgray"}} to="/women">Women</Link> {menu==="women"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("kids")}}><Link style={{textDecoration:"none",color:"darkgray"}} to="/kids">Kids</Link> {menu==="kids"?<hr/>:<></>}</li>
        </ul>
        <div className='nav_login_cart'>
            {localStorage.getItem("auth-token")
            ?<button onClick={()=>{
                localStorage.removeItem("auth-token");
                window.location.replace("/");
            }} >Logout</button>
            :<Link to="/login"><button>Login</button></Link>}
                <Link to="/cart"><img src={cart} alt="Cart" /></Link>
                <div className='nav_cart_count'>{getTotalCartItems()}</div>
        </div>
    </div>
  )
}

export default Navbar;
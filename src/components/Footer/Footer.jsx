import React from 'react'
import "./Footer.css"
import bro_logo from "../Assets/bro-logo-18.png"
import instagram_icon from "../Assets/instagram_icon.jpeg"
import pinterest_icon from "../Assets/pinterest_icon.png"
import whatsapp_icon from "../Assets/whatsapp_icon.jpeg"


const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer_logo'>
            <img src={bro_logo} alt="BRO logo" />
            <p>BroSite</p>
        </div>
        <ul className='footer_links'>
            <li>Company</li>
            <li>Products</li>
            <li>Offers</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <div className="footer_social_icon">
            <div className="footer_icons_container">
                <img src={instagram_icon} alt="instagram_icon" />
            </div>
            <div className="footer_icons_container">
                <img src={pinterest_icon} alt="instagram_icon" />
            </div>
            <div className="footer_icons_container">
                <img src={whatsapp_icon} alt="instagram_icon" />
            </div>
        </div>
        <div className="footer_copyright">
            <hr />
            <p>Copyright @2024 - All rights reserved</p>
        </div>
    </div>
  )
}

export default Footer
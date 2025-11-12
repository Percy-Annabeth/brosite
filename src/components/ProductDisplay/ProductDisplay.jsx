import React, { useContext } from 'react';
import "./ProductDisplay.css";
import star from "../Assets/star.png";
import star_dull from "../Assets/star_dull.png";
import { ShopContext } from '../../context/ShopContext';

const ProductDisplay = (props) => {

    const {product} = props;
    const {addToCart} = useContext(ShopContext)
  return (
    <div className='productdisplay'>
        <div className="productdisplay_left">
            <div className="productdisplay_img_list">
                <img src={product.image} alt="product_image" />
                <img src={product.image} alt="product_image" />
                <img src={product.image} alt="product_image" />
                <img src={product.image} alt="product_image" />
            </div>
            <div className="productdisplay_img">
                <img className='productdisplay_main_img' src={product.image} alt="product_image" />
            </div>
        </div>
        <div className="productdisplay_right">
            <h1>{product.name}</h1>
            <div className="productdisplay_right_stars">
                <img src={star} alt="star" />
                <img src={star} alt="star" />
                <img src={star} alt="star" />
                <img src={star_dull} alt="star_dull" />
                <img src={star_dull} alt="star_dull" />
                <p>(122)</p>
            </div>
            <div className="productdisplay_right_prices">
                <div className="productdisplay_right_price_old">
                    ${product.old_price}
                </div>
                <div className="productdisplay_right_price_new">
                    ${product.new_price}
                </div>
            </div>
            <div className="productdisplay_right_description">
                This stylish and trendy product features a lightweight, close-fitting design with a classic round neckline. Made from high-quality materials, it ensures both comfort and durability. Perfect for any occasion, this fashionable piece is a must-have addition to your wardrobe. Whether you're dressing up for a special event or keeping it casual, this versatile item is sure to enhance your look.
            </div>
            <div className="productdisplay_right_size">
                <h1>Select Size</h1>
                <div className="productdisplay_right_sizes">
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
            </div>
            <button onClick={()=>{addToCart(product.id)}} >ADD TO CART!</button>
            <p className='productdisplay_right_category' ><span>Category :</span>Women, T-Shirt, Crop-top.</p>
            <p className='productdisplay_right_category' ><span>Tags :</span>Trendy, Modern.</p>
        </div>
    </div>
  )
}

export default ProductDisplay;
import p1_img from './product_1.jpg';
import p2_img from './product_2.jpg';
import p3_img from './product_3.jpg';
import p4_img from './product_4.png';
import p5_img from './product_5.jpg';
import p6_img from './product_6.jpg';
import p7_img from './product_7.webp';
import p8_img from './product_8.jpg';
import p9_img from './product_9.jpg';
import p10_img from './product_10.avif';
import p11_img from './product_11.jpg';
import p12_img from './product_12.jpg';
import p13_img from './product_13.jpg';
import p14_img from './product_14.jpg';
import p15_img from './product_15.avif';
import p16_img from './product_16.avif';
import p17_img from './product_17.webp';
import p18_img from './product_18.jpg';
import p19_img from './product_19.jpg';
import p20_img from './product_20.jpg';
import p21_img from './product_21.jpg';
import p22_img from './product_22.jpg';
import p23_img from './product_23.jpg';
import p24_img from './product_24.jpg';
import p25_img from './product_25.jpg';
import p26_img from './product_26.jpg';
import p27_img from './product_27.jpg';
import p28_img from './product_28.jpg';
import p29_img from './product_29.jpg';
import p30_img from './product_30.jpg';
import p31_img from './product_31.jpg';
import p32_img from './product_32.jpg';

const all_product = [
    {
        id: 1,
        name: "Girls Pink Floral Dress",
        category: "kid",
        image: p1_img,
        new_price: 50.0,
        old_price: 70.0,
    },
    {
        id: 2,
        name: "Men's Black Leather Jacket",
        category: "men",
        image: p2_img,
        new_price: 150.0,
        old_price: 200.0,
    },
    {
        id: 3,
        name: "Women's Red Cocktail Dress",
        category: "women",
        image: p3_img,
        new_price: 120.0,
        old_price: 180.0,
    },
    {
        id: 4,
        name: "Boys Blue Denim Jeans",
        category: "kid",
        image: p4_img,
        new_price: 45.0,
        old_price: 65.0,
    },
    {
        id: 5,
        name: "Men's White Running Shoes",
        category: "men",
        image: p5_img,
        new_price: 80.0,
        old_price: 110.0,
    },
    {
        id: 6,
        name: "Women's Black Handbag",
        category: "women",
        image: p6_img,
        new_price: 75.0,
        old_price: 95.0,
    },
    {
        id: 7,
        name: "Kids Yellow Raincoat",
        category: "kid",
        image: p7_img,
        new_price: 35.0,
        old_price: 50.0,
    },
    {
        id: 8,
        name: "Men's Grey Suit",
        category: "men",
        image: p8_img,
        new_price: 220.0,
        old_price: 300.0,
    },
    {
        id: 9,
        name: "Women's Blue Denim Jacket",
        category: "women",
        image: p9_img,
        new_price: 90.0,
        old_price: 130.0,
    },
    {
        id: 10,
        name: "Girls White Ballet Flats",
        category: "kid",
        image: p10_img,
        new_price: 25.0,
        old_price: 40.0,
    },
    {
        id: 11,
        name: "Men's Black Leather Belt",
        category: "men",
        image: p11_img,
        new_price: 30.0,
        old_price: 45.0,
    },
    {
        id: 12,
        name: "Women's Green Scarf",
        category: "women",
        image: p12_img,
        new_price: 20.0,
        old_price: 35.0,
    },
    {
        id: 13,
        name: "Kids Blue T-Shirt",
        category: "kid",
        image: p13_img,
        new_price: 15.0,
        old_price: 25.0,
    },
    {
        id: 14,
        name: "Men's Navy Blue Polo Shirt",
        category: "men",
        image: p14_img,
        new_price: 40.0,
        old_price: 60.0,
    },
    {
        id: 15,
        name: "Women's White Summer Hat",
        category: "women",
        image: p15_img,
        new_price: 25.0,
        old_price: 35.0,
    },
    {
        id: 16,
        name: "Boys Green Shorts",
        category: "kid",
        image: p16_img,
        new_price: 20.0,
        old_price: 30.0,
    },
    {
        id: 17,
        name: "Men's Brown Loafers",
        category: "men",
        image: p17_img,
        new_price: 85.0,
        old_price: 110.0,
    },
    {
        id: 18,
        name: "Women's Pink Yoga Pants",
        category: "women",
        image: p18_img,
        new_price: 50.0,
        old_price: 70.0,
    },
    {
        id: 19,
        name: "Kids Red Hoodie",
        category: "kid",
        image: p19_img,
        new_price: 30.0,
        old_price: 45.0,
    },
    {
        id: 20,
        name: "Men's Black Woolen Sweater",
        category: "men",
        image: p20_img,
        new_price: 60.0,
        old_price: 90.0,
    },
    {
        id: 21,
        name: "Women's Beige Trench Coat",
        category: "women",
        image: p21_img,
        new_price: 140.0,
        old_price: 200.0,
    },
    {
        id: 22,
        name: "Boys Orange Colourblocked Hooded Sweatshirt",
        category: "kid",
        image: p22_img,
        new_price: 85.0,
        old_price: 120.5,
    },
    {
        id: 23,
        name: "Girls Purple Leggings",
        category: "kid",
        image: p23_img,
        new_price: 15.0,
        old_price: 25.0,
    },
    {
        id: 24,
        name: "Men's White Sneakers",
        category: "men",
        image: p24_img,
        new_price: 70.0,
        old_price: 95.0,
    },
    {
        id: 25,
        name: "Women's Black Evening Gown",
        category: "women",
        image: p25_img,
        new_price: 180.0,
        old_price: 250.0,
    },
    {
        id: 26,
        name: "Boys Orange Colourblocked Hooded Sweatshirt",
        category: "kid",
        image: p26_img,
        new_price: 85.0,
        old_price: 120.5,
    },
    {
        id: 27,
        name: "Girls Yellow Sundress",
        category: "kid",
        image: p27_img,
        new_price: 35.0,
        old_price: 50.0,
    },
    {
        id: 28,
        name: "Men's Grey Formal Trousers",
        category: "men",
        image: p28_img,
        new_price: 55.0,
        old_price: 75.0,
    },
    {
        id: 29,
        name: "Women's White Blouse",
        category: "women",
        image: p29_img,
        new_price: 40.0,
        old_price: 55.0,
    },
    {
        id: 30,
        name: "Boys Orange Colourblocked Hooded Sweatshirt",
        category: "kid",
        image: p30_img,
        new_price: 85.0,
        old_price: 120.5,
    },
    {
        id: 31,
        name: "Girls Pink Pajamas",
        category: "kid",
        image: p31_img,
        new_price: 20.0,
        old_price: 30.0,
    },
    {
        id: 32,
        name: "Men's Blue Denim Shirt",
        category: "men",
        image: p32_img,
        new_price: 60.0,
        old_price: 80.0,
    }
];

export default all_product;

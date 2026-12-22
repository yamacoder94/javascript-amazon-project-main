//console.log('Hello !!!!');

//Saving data

/* const products = [{
    image:"images/products/athletic-cotton-socks-6-pairs.jpg",
    name:"Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating:{
        starts:4.5,
        count:87
    },
    priceCents:1090
},{
    image:"images/products/intermediate-composite-basketball.jpg",
    name:"Intermediate Size Basketball",
    rating:{
        starts:4,
        count:127
    },
    priceCents:2095
},{
    image:"images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name:"Adults Plain Cotton T-Shirt - 2 Pack",
    rating:{
        starts:4.5,
        count:56
    },
    priceCents:799
},{
    image:"images/products/black-2-slot-toaster.jpg",
    name:"2 Slot Toaster - Black",
    rating:{
        starts:5,
        count:2197
    },
    priceCents:1899
}]; */

//document.querySelector('.')

//const cart = [];
//imports cart from cart.js
import {cart} from '../data/cart.js';

let productsHTML = '';

//printing elements of the grid 
//1. we take the array products
//2. Loop through the products 
//3. during each iteration, an html component is created
//4. We take index from the index in product 
//5. At the end, we will have a HTML component for each product in products array 
//eveyrthing will be store as a string on productsHTML
products.forEach((product)=>{
    productsHTML += `
    <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents / 100).toFixed(2)} 
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="
          add-to-cart-button 
          button-primary 
          js-add-cart"
          
          data-product-id="${product.id}"
          >
            Add to Cart
          </button>
        </div>
    
    `;

    //console.log(productsHTML);


});


//console.log(productsHTML);

//by adding a class to html called .js-products-grid, i can print productsHTML inside of the html element 
//by using innetHTML
//
document.querySelector('.js-products-grid').innerHTML = productsHTML;

//Adding product to cart
document.querySelectorAll('.js-add-cart').forEach((button)=>{
    button.addEventListener('click',()=>{
        //console.log(button.dataset.productName);
        const productId = button.dataset.productId;

        let matchingItem;

        //Checking if item is already in cart
        cart.forEach((item)=>{
            if(productId === item.productId){
                //if the product name === to item.productName
                //the value of item.productName is assign to matchingItem
                matchingItem = item;

            }
        });

        //now if matchingItem != empty
        if(matchingItem){
            matchingItem.quantity +=1;

        }else{

            //adds a new product to the cart
            cart.push({
                productId: productId,
                quantity: 1
            });
        

        }

        let cartQuantity = 0;

        //getting cart quantity
        cart.forEach((item)=>{
            cartQuantity += item.quantity;


        });
        //console.log(cartQuantity);
        //console.log(cart);

        //drawing cart quantity on website
        document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;



    });

});
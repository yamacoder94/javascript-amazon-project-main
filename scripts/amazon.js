import {cart, addToCart} from '../data/cart.js';
import { products } from '../data/products.js';
import {formatCurrency} from '../utils/money.js';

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
            $${formatCurrency(product.priceCents)} 
          </div>

          <div class="product-quantity-container ">
            <select class="js-quantity-selector-${product.id}">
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



function updateCartQuantity(){


        let cartQuantity = 0;

        //getting cart quantity
        cart.forEach((cartItem)=>{
        cartQuantity += cartItem.quantity;


        });
        //console.log(cartQuantity);
        //console.log(cart);

        //drawing cart quantity on website
        document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;




}

//Adding product to cart
document.querySelectorAll('.js-add-cart')
    .forEach((button)=>{
    button.addEventListener('click',()=>{

        //console.log(document.querySelector('.js-quantity-selector',product.id));
        //console.log(button.dataset.productName);
        const productId = button.dataset.productId;
        console.log(productId);

        console.log(`.js-quantity-selector-${productId}`);
        const quntitySelected = document.querySelector(`.js-quantity-selector-${productId}`).value;
        console.log(quntitySelected);

        addToCart(productId,quntitySelected);
        updateCartQuantity();


    });

});
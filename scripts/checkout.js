import {cart,removeFromCart} from '../data/cart.js';
//This is called a name export
import {products} from '../data/products.js';
import {formatCurrency} from '../utils/money.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
//this is a default export 
import {deliveryOptions} from '../data/deliveryOptions.js'


let cartSummaryHTML = '';

//calling from external libery
hello();
const today = dayjs();
const deliveryDate = today.add(7,'days');
console.log(deliveryDate.format('dddd, MMMM D'));

cart.forEach((cartItem)=>{

    const productId = cartItem.productId;

    let matchingProduct;

    products.forEach((product) => {

        if(product.id === productId){
            matchingProduct = product;
        }

        console.log()

    });

    console.log(matchingProduct);

    cartSummaryHTML +=`
     <div class="
     cart-item-container 
     js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formatCurrency(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="
                  delete-quantity-link 
                  link-primary 
                  js-delete-quantity"
                  
                  data-product-id=${cartItem.productId}
                  >
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="
                delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionsHTML(matchingProduct)}

        
              </div>
            </div>
        </div>
    
    
    `;

    
});

function deliveryOptionsHTML(matchingProduct){

    let html = '';

    deliveryOptions.forEach((option)=>{

        const today = dayjs();
        const deliveryDate = today.add(
            option.deliveryDays,
            'days');
            
        const dateString = deliveryDate.format(
            'dddd, MMMM D'
        );

        const priceString = 
        option.priceCents === 0
        ? 'FREE'
        : `$${formatCurrency(option.priceCents)} -`;

        html += `
        <div class="delivery-option">
            <input type="radio"
                class="delivery-option-input"
                name="delivery-option-${matchingProduct.id}">
            <div>
                <div class="delivery-option-date">
                    ${dateString}
                </div>
                <div class="delivery-option-price">
                    ${priceString} Shipping
                </div>
            </div>
        </div>

        `

    });

    return html;


}

document.querySelector('.js-order-summary').innerHTML= cartSummaryHTML;

document.querySelectorAll('.js-delete-quantity')
    .forEach((link)=>{
        link.addEventListener('click',()=>{
            //console.log(link);
            const productId = link.dataset.productId;
            //console.log(productId);
            removeFromCart(productId);
            console.log(cart);

            const container = document.querySelector(
                `.js-cart-item-container-${productId}
                `);

            console.log(container);
            container.remove();
        });

    });



//console.log(cartSummaryHTML);
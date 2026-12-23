import {cart} from '../../data/cart.js';
import { products, getProduct } from '../../data/products.js';
import { searchDeliveryOption } from '../../data/deliveryOptions.js'
import formatCurrency from '../../utils/money.js'

export function renderPaymentSummary(){
    //console.log('Payment summary');

    let totalPriceCents = 0;
    let shippingPriceCents = 0;

    //looping through cart
    cart.forEach((cartItem)=>{

        //console.log(cartItem);
        //console.log(cartItem.quantity);
        //console.log(cartItem.productId);
        const quantity = cartItem.quantity;
        

        /*
        let isMatchItemPrice;
        products.forEach((product)=>{
            if(product.id === cartItem.productId){
                console.log(`item found ${product.name} and price ${product.priceCents}`);
                isMatchItemPrice = product.priceCents;
            }
        })
        console.log(isMatchItemPrice);
        */


        const product = getProduct(cartItem.productId);
        console.log(product);

        //Getting total for all items
        totalPriceCents += product.priceCents * quantity;

        //Getting total for shipping and handling (Total of all delivery options)
        const deliveryOption = searchDeliveryOption(cartItem.deliveryOptionId);
        shippingPriceCents += deliveryOption.priceCents;


                
    });

    console.log(formatCurrency(totalPriceCents));
    console.log(formatCurrency(shippingPriceCents));

    //Getting total before taxes
    const totalBeforeTaxCents = totalPriceCents + shippingPriceCents;
    console.log(formatCurrency(totalBeforeTaxCents));

    //Getting total taxes
    const estimatedTaxes = (totalBeforeTaxCents*10)/100;
    console.log(formatCurrency(estimatedTaxes));

    //Getting total after taxes
    const totalAfterTaxes = totalBeforeTaxCents + estimatedTaxes;
    console.log(formatCurrency(totalAfterTaxes));

    const paymentSummaryHTML = `
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (3):</div>
            <div class="payment-summary-money">$${formatCurrency(totalPriceCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatCurrency(shippingPriceCents)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(estimatedTaxes)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(totalAfterTaxes)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>

    `;

    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;

}
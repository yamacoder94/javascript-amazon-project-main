export let cart;

loadFromStorage();
//export allows us to export the variable to other files

export function loadFromStorage(){

    cart = JSON.parse(localStorage.getItem('cart'));
        
    if(!cart){
        //if the cart is empty
        cart = [{
            productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity:2,
            deliveryOptionId: '1'
        }
        ,{
            productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
            quantity:1,
            deliveryOptionId: '2'
        }];
    };

//export allows us to export the variable to other files
};


function saveToStorage(){
    localStorage.setItem('cart',JSON.stringify(cart));
    
};

export function addToCart(productId, quntitySelected){
        let matchingItem;

        //Checking if item is already in cart
        cart.forEach((cartItem)=>{
            if(productId === cartItem.productId){
                //if the product name === to item.productName
                //the value of item.productName is assign to matchingItem
                matchingItem = cartItem;

            }
        });

        //now if matchingItem != empty
        if(matchingItem){
            matchingItem.quantity +=1;

        }else{

            //adds a new product to the cart
            cart.push({
                productId: productId,
                quantity: Number(quntitySelected),
                deliveryOptionId: '1'
            });
        

        }

        saveToStorage();

}

export function removeFromCart(productId){
    const newCart = [];

    //it should contain all of the prod that does not match with the selected prod id
    cart.forEach((cartItem)=>{
        if(cartItem.productId !== productId){
            newCart.push(cartItem);
        }

    });

    //console.log(newCart);

    //replaces the old cart with the new one
    cart = newCart;

    saveToStorage();

}

export function updateDeliveryOption(productId, deliveryOptionId){
        let matchingItem;

        //Checking if item is already in cart
        cart.forEach((cartItem)=>{
            if(productId === cartItem.productId){
                //if the product name === to item.productName
                //the value of item.productName is assign to matchingItem
                matchingItem = cartItem;

            }
        });

        matchingItem.deliveryOptionId = deliveryOptionId;

        saveToStorage();

}

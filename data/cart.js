export const cart = [];
//export allows us to export the variable to other files

export function addToCart(productId){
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
                quantity: 1
            });
        

        }

}
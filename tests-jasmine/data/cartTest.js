import { cart, addToCart, loadFromStorage} from '../../data/cart.js';

describe('test suite: addToCart',()=>{


    it('adds an existing product to the cart', () => {
        spyOn(localStorage, 'setItem');
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 2,
                deliveryOptionId: '1'
            }]);
        });

        loadFromStorage();
        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');

        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(3);
    });

    it('adds a new product to the cart', ()=>{
        //Since there should be no item, we add one to the cart
        //We are creating a fake environment to run the test
        //for this we use spyOn to create the sandbox
        //call fake allows to generata whatever needed to run the sandbox
        //Since we are getting the cart from the beging
        // after settng up the sandbox, the cart needs to be reloaded

        //spyOn records everytime a method is being used
        spyOn(localStorage, 'setItem')
        spyOn(localStorage, 'getItem').and.callFake(() =>{
            return JSON.stringify([]);

        });
        loadFromStorage();
        addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d');
        //Since we are just adding one item, after adding the length should be 1
        expect(cart.length).toEqual(1);

        //This looks how many times the code above has been called 
        //Only works if the method localStorage.setItem has been marked with spyOn
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);

        //each test can have multiple expectations
        //Checking if the product id of the cart matches with '15b6fc6f-327a-4ec4-896f-486349e85a3d'
        expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');

        //Checking the cart quantity which should be 1
        expect(cart[0].quantity).toEqual(1);

    });
});
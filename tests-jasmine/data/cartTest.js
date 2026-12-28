import { cart, addToCart} from '../../data/cart.js';

describe('test suite: addToCart',()=>{

    it('adds an existing product to the cart', ()=>{


    });

    it('adds a new product to the cart', ()=>{
        //Since there should be no item, we add one to the cart
        console.log(cart);
        addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d');
        //Since we are just adding one item, after adding the length should be 1
        expect(cart.length).toEqual(1);
    });
});
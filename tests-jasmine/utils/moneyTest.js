import { formatCurrency } from '../../utils/money.js'

//Creating the suite
//describe is provided by jasmine
describe('test suite: formatCurrency', () =>{
    
    //Creating 1 test
    //it() is provided by jasmine
    it('converts cents into dollars',() =>{
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    it('works with 0',() =>{
        expect(formatCurrency(0)).toEqual('0.00');
    });

    it('rounds up to the nearest cent',() =>{
        expect(formatCurrency(2000.5)).toEqual('20.01');
    });

});
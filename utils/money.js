export function formatCurrency(priceCents){

    return (priceCents / 100).toFixed(2);
};

//this is a default export
//Each file can only have one 1 default export 
export default formatCurrency;
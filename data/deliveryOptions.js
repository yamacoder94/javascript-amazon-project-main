export const deliveryOptions = [{
    id: '1',
    deliveryDays: 7,
    priceCents: 0

},{
    id: '2',
    deliveryDays: 3,
    priceCents: 499

},{
    id: '3',
    deliveryDays: 1,
    priceCents: 999

}];

export function searchDeliveryOption(deliveryOptionId){
    let deliveryOption;

    deliveryOptions.forEach((deliOption)=>{
        if(deliOption.id === deliveryOptionId){
            deliveryOption = deliOption;
        }

    });

    return deliveryOption || deliveryOptions[0];
}
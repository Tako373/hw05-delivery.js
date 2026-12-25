// delivery.js - Calculates delivery fees and decides whether shipping is free.
// Rules : Free for members or orders of 50+; otherwis 3 + 0.5 per km.
// data 
const orderTotal = 20;
const distanceKm = 10;
const isMember = false;

// calculation 
let deliveryFees = 3 + distanceKm * 0.5;

// decision
const isFreeShipping = isMember || orderTotal >= 50;
if (isFreeShipping) {
     deliveryFees = 0;
} else {
    deliveryFees = 3 + distanceKm * 0.5;
} 
//result 
console.log (`Delivery fees : ${deliveryFees}`) 

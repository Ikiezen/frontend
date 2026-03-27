let miles = prompt('Miles?');
const miles_km_const = 1.609344;
let km = miles * miles_km_const;
console.log(`${miles} mi in km: ${km}`);
let inches = prompt('Inches?');
let lbs = prompt('Lbs?');

const inch_cm = 2.54;
const lbs_kg = 2.2046 ** -1;

let cm = inches * inch_cm;
let kg = lbs * lbs_kg;

console.log(`${inches} in in cm: ${cm}; ${lbs} lbs in kg: ${kg}`);
let bmi = kg / (cm / 100) ** 2;
console.log(bmi);
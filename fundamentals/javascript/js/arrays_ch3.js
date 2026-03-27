// arr1 = new Array('purple', 'green', 'yellow');
// arr2 = ['black', 'orange', 'pink'];
// arr3 = new Array(10); // 10 uninitialized values
// arr4 = [10];

// const arr = ["hi there"];
// arr[0] = "new value";
// console.log(arr[0]);
// // whole overwrite is prohibited arr = ["nope, now you are overwriting the array"];

// cars = ["Toyota", "Renault", "Volkswagen"];
// for (car of cars){
// console.log(car);}
// console.log(cars[3]); // out-of-bounds
// console.log(cars[-1]); // negative indexing is not supported
// cars[3] = "Kia";
// cars[-1] = "Fiat";
// console.log(cars);

// numbers = [12, 24, 36];
// numbers[5] = 48;
// console.log(numbers.length);
// console.log("numbers", numbers);

// products = ['Milk', 'Bread', 'Apple'];
// console.log(products.length);
// products[1] = 'Bananas';
// console.log(products);

// favfruits = ['grapefruit', 'orange', 'lemon'];
// favfruits.push('tangerine');

// let len_favfruits = favfruits.push('lime');
// console.log(favfruits);

// let arr_shapes = ['circle', 'triangle', 'rectangle', 'pentagon'];
// arr_shapes.splice(2, 0, 'square', 'trapezoid');
// console.log(arr_shapes);
// arr_shapes.splice(2, 2, "square", "trapezoid");
// console.log(arr_shapes, "deleted \'rectangle\' and \'pentagon\'");

// let arr5 = [1, 2, 3];
// let arr6 = [4, 5, 6];
// let arr7 = arr5.concat(arr6);
// console.log(arr7);
// let arr8 = arr7.concat(7, 8, 9);
// console.log(arr8);

// arr8.pop();
// console.log(arr8);
// arr8.shift();
// console.log(arr8);
// arr8.splice(1, 3);
// console.log(arr8);
// delete arr8[0];

// arr8 = [2, 6, 7, 8];
// let findValue = arr8.find(function (e) { return e === 6; });
// let findValue2 = arr8.find(e => e === 10);
// console.log(findValue, findValue2);

// arr8 = [2, 6, 7, 8];
// let findIndex = arr8.indexOf(6);
// let findIndex2 = arr8.indexOf(10);
// console.log(findIndex, findIndex2);

// let animals = ["dog", "horse", "cat", "platypus", "dog"];
// let lastDog = animals.lastIndexOf("dog");

// let names = ["James", "Alicia", "Fatiha", "Maria", "Bert"];
// names.sort();

// let ages = [18, 72, 33, 56, 40];
// ages.sort();

// names.reverse();

let products = [];
products = products.concat('Milk', 'Bread', 'Apples');
let breadindex = products.indexOf('Bread');
console.log(breadindex);
products.splice(breadindex, 1, 'Bananas', 'Eggs');
console.log(products);
let popped = products.pop();
console.log(popped);
products.sort();
console.log(products);
console.log(products.indexOf('Milk'));
let bananasindex = products.indexOf('Bananas');
products.splice(bananasindex + 1, 0, 'Carrots', 'Lettuce');
let drinks = ['Juice', 'Pop'];
products = products.concat(drinks, drinks);
console.log(products.lastIndexOf('Pop'));
console.log(products);

let someValues1 = [1, 2, 3];
let someValues2 = [4, 5, 6];
let someValues3 = [7, 8, 9];

let arrOfArrays = [someValues1, someValues2, someValues3];
let arrOfArrays2 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

let arr = [1, 2, 3];
let arr2d = [arr, arr, arr];
console.log(arr2d[0][1]);
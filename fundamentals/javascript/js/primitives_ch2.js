let language = "JavaScript";
language = prompt('What is your desired language?');
let message = `Let\'s learn ${language}!`;
console.log(message);

let int_nr = 1;
let dec_nr = 1.5;
let exp_nr = 1e-3;
let oct_nr = 0o01;
let hex_nr = 0xff;
let bin_nr = 0b1010;

let big_nr = 89327498221312n;

//let res = big_nr + int_nr;  BigInt and Number are not compatible
let res = big_nr + BigInt(int_nr);
console.log(res);
numbers = { int_nr, dec_nr, exp_nr, oct_nr, hex_nr, bin_nr };

// for (i in numbers) {
//     console.log(i);
// }

let bool1 = true;
let bool2 = false;

let object_is_deleted = false;
let led_is_on = true;

let str1 = "JS IS FUN";
let str2 = "JS IS FUN";
console.log("Strings are same: ", str1 === str2);

let sym1 = Symbol("JS IS FUN");
let sym2 = Symbol("JS IS FUN");
console.log("Symbols are same: ", sym1
    === sym2
);

let terribleThingToDo = undefined;
let lastName;
console.log("Same undefined:", lastName === terribleThingToDo);
let betterOption = null;
console.log("Same null:", lastName === betterOption);

let temp = true;
let temp_type1 = typeof temp;
let temp_type2 = typeof (temp);
console.log(temp_type1);
console.log(temp_type2);

let unknown = null;
console.log("unknown", typeof unknown, " ??? null === object");

let nr1 = 50;
let nr2 = '5';
console.log(nr1 + nr2);
console.log(Number(nr1) + Number(nr2));

str_to_bool = Boolean('any string will convert to true');
console.log(str_to_bool, typeof str_to_bool);


let my_name = 'Alex';
let age = 19;
language = 'Pascal';
can_code = false;

console.log(`My name is ${my_name} and I'm ${age} old. Can I code in ${language}? : ${can_code} `);


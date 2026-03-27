// function say_hi()
// {
//     let you = prompt('Tell me your name: ');
//     console.log(`Hello, ${you}!`);
// }

// let var_containing_func = function ()
// {
//     let var_in_func = `I am in a function.`;
//     console.log(`hi there, ${var_in_func}`);
// };

// var_containing_func();
// console.log(typeof var_containing_func);
// say_hi();

// let addTwoNumbers = (a, b) =>
// {
//     return a + b;
// };

// console.log(addTwoNumbers(2, 6));

// let describeRandomly = () => 
// {
//     let name = prompt('Tell me your name: ');
//     const describers = [`adorable`
//         ,

//         `adventurous`

//         ,
//         `aggressive`
//         ,
//         `agreeable`

//         ,
//         `alert`

//         ,
//         `alive`
//         ,
//         `amused`

//         ,
//         `angry`

//         ,
//         `annoyed`
//         ,
//         `annoying`

//         ,
//         `anxious`

//         ,
//         `arrogant`
//         ,
//         `ashamed`

//         ,
//         `attractive`

//         , `average`];
//     let r = Math.floor(Math.random() * (describers.length - 1));
//     console.log(`Hello, ${describers[r]} ${name}`);
//     if (name === `debug`) {
//         describers.forEach(e => console.log(e))
//     }
// };

// describeRandomly();

// let spread = ['1', '2', '3'].map(Number);
// let arr = [0, ...spread, 4, 5];
// arr.forEach(e => console.log(e.toString()));

// console.log(addTwoNumbers(...spread));

// let x = "global";
// function getFuncName() { return getFuncName.caller.name; }
// function doingStuff()
// {
//     let x = `local from`;
//     console.log(x, getFuncName());
// }
// doingStuff();
// console.log(x);

// let m = 1000;
// (() => { m = 12; })();
// console.log(m);
// let result = (() =>
// {
//     m = 50;
//     return m;
// })();
// console.log(result, m);
// let func = (a) =>
// {
//     m = a;
//     return m;
// };
// console.log(func(199), m);

let fun = (cnt) =>
{
    console.log(cnt);
    if (cnt < 1) {
        return;
    } else {
        cnt--;
        fun(cnt);
    }

};
fun(10);

let one = () => { console.log('one'); };
let two = () => { console.log('two'); };
let three = () => { console.log('three'); one(); two(); };
let four = () => { console.log('four'); setTimeout(one,100); setTimeout(three); };
four();

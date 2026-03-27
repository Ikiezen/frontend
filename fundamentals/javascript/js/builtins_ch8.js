/*

Here is a summary.

    escape() will not encode @ * _ + - . /

        Do not use it.

    encodeURI() will not encode A - Z a - z 0 - 9; , / ? : @ & = + $ - _ . ! ~ * ' ( ) #

        Use it when your input is a complete URL like 'https://searchexample.com/search?q=wiki';

    encodeURIComponent() will not encode A - Z a - z 0 - 9 - _. ! ~ * ' ( )

        Use it when your input is part of a complete URL e.g const queryStr = encodeURIComponent(someString)
*/





// let target = "https://www.example.com/submit?name=Alex iki L.";
// let encoded_target = encodeURI(target);
// let decoded_target = decodeURI(encoded_target);
// console.log(`Endcoded: ${encoded_target}`);
// console.log(`Decoded: ${decoded_target}`);

// let uri = "https://www.example.com/submit?name=this&that=some thing&code=love";
// let encoded_uri = encodeURI(uri);
// let encoded_component_uri = encodeURIComponent(uri);
// let decoded_uri = decodeURI(encoded_uri);
// let decoded_component_uri = decodeURIComponent(encoded_component_uri);
// console.log(encoded_uri, encoded_component_uri);
// console.log(decoded_uri, decoded_component_uri);

// let encodedURIComponent = encodeURIComponent("How's it going?");

// console.log(decodeURIComponent("How's%20it%20going%3F"), decodeURIComponent(encodedURIComponent));

// let encodedURI = encodeURI("http://www.basescripts.com?=Hello World");
// console.log(encodedURI, decodeURI(encodedURI));

// let arr = ["Laurence", "Mike", "Larry", "Kim", "Joanne", "Laurence", "Mike",
//     "Laurence", "Mike", "Laurence", "Mike"];

// function checkDuplicate(elem, index)
// {
//     return index === arr.indexOf(elem);
// }

// let filtered = arr.filter(checkDuplicate);
// let setarr = new Set(arr);
// console.log(filtered);
// console.log(setarr);


// let toMap = [13, 16, 7, 5, 21, 24, 64, 22];
// let mapped = toMap.map((e) => e * 2);
// console.log(mapped);

// let toarr = "Hello, World!";
// let arr = toarr.split(' ');
// let arr1 = toarr.split('');
// let str = `|${arr1.join("|")}|`;
// console.log(arr, arr1);
// console.log(str);

let tocapitalize = "thIs will be capiTalized for each word";

let capitalize = (str) =>
{
    let noncap = str.toLowerCase().split(" ");
    let cap = noncap.map(e => e.charAt(0).toUpperCase().concat(e.slice(1)));
    return cap.join(" ");

};

console.log(capitalize(tocapitalize));

let novowels = "i love JavaScript";
let removeVowels = e =>
    ['a', 'o', 'e', 'i', 'u'].includes(e) ? (Math.floor((Math.random() * 5) - 1))
        : e;

console.log(novowels.split("").
    map(removeVowels)
    .join(''));
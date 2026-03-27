// let i = 0;
// while (i < 10) {
//     console.log(i);
//     i++;
// }

// let someArray = ["Mike", "Antal", "Marc", "Emir", "Louiza", "Jacky"];
// let notFound = true;
// while (notFound && someArray.length > 0) {
//     if (someArray[0] === "Louiza") {
//         console.log("Found her!");
//         notFound = false;
//     } else {
//         someArray.shift();
//     }
// }

// let nr1 = 0;
// let nr2 = 1;
// let temp;
// fibonacciArray = [];
// while (fibonacciArray.length < 25) {
//     fibonacciArray.push(nr1);
//     temp = nr1 + nr2;
//     nr1 = nr2;
//     nr2 = temp;
//     // console.log(fibonacciArray);
// }

// n = 5;
// i = n;
// let rv = Math.floor(Math.random() * 5) + 1;
// while (i > 0) {
//     let input = Number(prompt('Enter your number: '));
//     diff = input - rv;
//     if (diff > 0) {
//         console.log('Your guess is lower!');

//     } else if (diff < 0) {
//         console.log('Your guess is higher!');
//     } else {
//         console.log('Your guess is correct!');
//         break;
//     }
//     i--;
// }
// if (i === 0) { alert('you failed :('); }


// let cnt = 0;
// let step = 3;

// do {
//     console.log(cnt);
//     cnt += step;
//     step++;
// }
// while (cnt <= 100);

// my_work = [];
// for (let i = 0; i < 10; i++) {
//     (i % 2 === 0) ?
//         my_work.push({ name: `Lesson ${i}}`, status: true })
//         :
//         my_work.push({ name: `Lesson ${i}}`, status: false });
// }
// console.log(my_work);

let my_table = [];
let cols = 4;
let rows = 5;
let cnt = 0;
for (let i = 0; i < rows; i++) {
    my_table.push([]);
    for (let j = 0; j < cols; j++) {
        my_table[i].push(cnt);
        cnt++;
    }
}
console.table(my_table);

let cells = 64;
let board = [[]];

for (let i = 0, j = 0; i < cells + 1; i++) {
    if (i % 8 === 0 && i !== 0) {
        board.push([]);
        j++;
    }
    board[j].push((i));
}
console.table(board);

let xs = [];
for (let i = 0; i < 10; i++) {
    xs.push((2 * i + 5) * 3);
}
let i = 0;
for (let x of xs) {
    console.log(`Value of xs at index ${i} :${x}`);
    i++;
}

let car = {
    model: "Golf",
    make: "Volkswagen",
    year: 1999,
    color: "black",
};
for (let prop in car) {
    console.log(`key: ${prop}\nvalue: ${car[prop]}`);
}

for (k of Object.keys(car)) {
    console.log(k + ': ' + car[k]);
}

for (const [k, v] of Object.entries(car)) {
    console.log(k + ": " + v);
}

let str = '';
let omitted = '7';
for (let i = 0; i < 10; i++) {
    if (i == omitted) {
        continue;
    }
    str += String(i);
}
console.log(str);

let mult_table = [];
n = 10
for (let i = 0, j = 0; i < n+1; i++) {
    mult_table.push([])
    for (let j = 0; j < n+1; j++) {
        mult_table[i].push(`${i} * ${j} = ${i*j}`);
    }
}
console.table(mult_table);

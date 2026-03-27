let nr1 = 20;
let nr2 = 4;
let str1 = 'Hi';
let nr3 = 3;
let res1 = nr1 - nr2;
let res2 = str1 - nr3;
console.log(res1, res2, 'string - number -> NaN');
res2 = str1 * nr3;
console.log(res2, 'string * number -> NaN');
res2 = str1 / nr3;
console.log(res2, 'string / number -> NaN');

let nr = 1;
console.log(nr++, 'nr++ - AFTER console.log');
console.log(nr, '<<< here');

nr = 1;
console.log(++nr, '++nr - BEFORE console.log');

let x = 2;
x += 2;
x -= 2;
x *= 6;
x /= 3;
x **= 2;
x %= 3;

let a = 10, b = 2, c = 5;
console.log(a, b, c);
b += a;
console.log(a, b, c);
a /= c;
console.log(a, b, c);
c %= b;
console.log(a, b, c);

x = 5;
let y = '5';
console.log('x == y', x == y, 'Only values -> ==');
console.log('x === y', x === y, 'Values AND types -> ===');
console.log('x != y', x == y, '!Only values -> ==');
console.log('x !== y', x === y, '!Values AND types -> ===');

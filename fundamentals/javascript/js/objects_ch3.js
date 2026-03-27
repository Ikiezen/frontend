// let dog = {
//     dogName: "JavaScript",
//     weight: 2.4,
//     color: "brown",
//     breed: "chihuahua",
//     age: 3,
//     burglarBiter: true
// };

// let dog_color = dog.color; // dog['color']
// dog["color"] = "blue";
// dog.weight = 2.3;

// let myCar = {
//     make: '',
//     model: 'Wolkswagen',
//     price: 10000,
//     can_honk: true
// };

// let color = 'purple';
// myCar.color = color;
// myCar.can_honk = false;
// myCar.is_forsale = true;

company = {
    companyName: "Healthy Candy",
    activities: ["food manufacturing",
        "improving kids' health", "manufacturing toys"],
    addresses: [{
        street: "2nd street",
        number: "123",
        zipcode: "33116",
        city: "Miami",
        state: "Florida"
    },
    {
        street: "1st West avenue",
        number: "5",
        zipcode: "75001",
        city: "Addison",
        state: "Texas"
    }],
    yearOfEstablishment: 2021
};

let people = { friends: [] };
let p0 = { name: 'Person', surname: 'One', id: 6576576 };
let p1 = { name: 'Person', surname: 'Two', id: 6112576 };
let p2 = { name: 'Person', surname: 'Three', id: 6512576 };

people.friends[0] = p0;
people.friends[1] = p1;
people.friends[2] = p2;

console.log(people);

const theList = ['Laurence', 'Svekis', true, 35, null, undefined,
    { test: 'one', score: 55 }, ['one', 'two']];
//["FIRST", "Svekis", "MIDDLE", "hello World", "LAST"]; pop(), push(), shift() and unshift()

theList.shift();
theList.unshift('FIRST');
theList.pop();
theList.pop();
theList.pop();
theList.pop();
theList.pop();
theList.pop();
theList.push('MIDDLE');
theList.push('hello world');
theList.push('LAST');

console.log(theList);

let shop_list = [];
let e1 = { name: '', model: '', amount: 0, price: 0 };
let e2 = { name: '', model: '', amount: 0, price: 0 };
let e3 = { name: '', model: '', amount: 1, price: 100 };
shop_list = shop_list.concat(e1, e2, e3);
for (let item of shop_list) {
    console.table(item);
}
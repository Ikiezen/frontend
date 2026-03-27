// class ClassName
// {
//     constructor(prop1, prop2)
//     {
//         this.prop1 = prop1;
//         this.prop2 = prop2;
//     }
// }

// let obj = new ClassName('arg1', 'arg2');

// class Cat
// {
//     constructor(name, age, sex, weight)
//     {
//         this.name = name;
//         this.age = age;
//         this.sex = sex;
//         this.weight = weight;
//     }
// }

// let cat1 = new Cat('Becky', 2, 'F', 10);
// console.log(`${cat1.name} is a ${cat1.sex} which weights ${cat1.weight} and is ${cat1.age} y.o.`);

// class Person
// {
//     #firstName;
//     #lastName;
//     constructor(firstName, lastName = 'REDACTED')
//     {
//         this.#firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
//         this.#lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1);

//     }

//     get firstName()
//     {
//         return this.#firstName;
//     }
//     set firstName(firstName)
//     {
//         this.#firstName = firstName;
//     }

//     get lastName()
//     {
//         return this.#lastName;
//     }
//     set lastName(lastName)
//     {
//         this.#lastName = lastName;
//     }



//     getfullname()
//     {
//         return `Hello, my full name is ${this.firstName} ${this.lastName}`;

//     }

// }

// let tim = new Person('tim');
// let den = new Person('den');
// console.log(tim.getfullname());
// console.log(tim.firstName);
// tim.firstName = 'not' + tim.firstName;
// console.log(tim.firstName);

class Vehicle
{
    constructor(color, currentSpeed, maxSpeed)
    {
        this.color = color;
        this.currentSpeed = currentSpeed;
        this.maxSpeed = maxSpeed;
    }
    move()
    {
        console.log("moving at", this.currentSpeed);
    }
    accelerate(amount)
    {
        this.currentSpeed += amount;
    }
}
class Motorcycle extends Vehicle
{
    constructor(color, currentSpeed, maxSpeed, fuel)
    {
        super(color, currentSpeed, maxSpeed);
        this.fuel = fuel;
    }
    doWheelie()
    {
        console.log("Driving on one wheel!");
    }
}
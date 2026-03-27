enum Role {ADMIN, PROGRAMMER, MONKEY};

const person = {
    name: 'Alex',
    age: 99,
    activities: ["Hockey", "Netflix", "Videogames", "Reading"],
    dead: false,
    role: Role.MONKEY
};

let favActivity = person.activities[3]
console.log('My name is ${person.name} and i`m ${person.age} year(s) old')
if (!person.dead) { console.log("Still rockin` it!") } else { console.log("Not rockin` it anymore...") }
console.log("I like `${person.activities}`, but my favorite is `${favActivity}`")
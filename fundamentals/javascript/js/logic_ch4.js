// let cond = true;
// console.log(cond);
// if (cond) {
//     console.log('The cond is true!');
// } else {
//     console.log('The cond is false');
// }

// let age = Number(prompt('Your age?: '));
// let message = '';

// if (age >= 21) {
//     message = 'Access with alcohol';
// }
// else if (age >= 19) {
//     message = 'Access without alcohol';
// }
// else { message = 'Access denied'; }

// console.log(message);

// let id = true;
// id ? console.log('Valid') : console.log('Not Valid');


// let question = prompt('Ask your question: ') + '?';
// let dice = Math.floor(Math.random() * 6);
// let mes = '';

// switch (dice) {
//     case 0:
//         mes = 'Probably';

//         break;
//     case 1:
//         mes = 'More like \"no\"';

//         break;
//     case 2:
//         mes = 'Most likely';

//         break;
//     case 3:
//         mes = 'Highly unlikely';

//         break;
//     case 4:
//         mes = 'Could be';

//         break;
//     case 5:
//         mes = 'Unimaginable';

//         break;

//     default:
//         mes = `WUT, how? ${dice}`;
// }
// console.log(`Your question: ${question};\nAnswer: ${mes}`);


// let input = Number(prompt('Choose from 0 to 10'));

// switch (input) {
//     case 0:
//     case 2:
//     case 10:
//         prize = 'Pankackes';
//         break;
//     case 3:
//     case 5:
//         prize = 'Donut';
//         break;
//     case 4:
//     case 6:
//     case 7:
//     case 8:
//     case 1:
//         prize = 'Cookies';
//         break;
//     case 9:
//         prize = 'Cheesecake';
//         break;
//     default:
//         prize = 'FROM 0 TO 10!';
//         break;
// }

// prize === 'FROM 0 TO 10!' ? console.log(prize) : console.log(`Congrats! You've won ${prize}`);

let input = Number(prompt('Enter your number: '));
let rv = Math.floor(Math.random() * 32);
diff = input - rv;

if (diff > 0) {
    console.log('Your guess is lower!');

} else if (diff < 0) {
    console.log('Your guess is higher!');
} else {
    console.log('Your guess is correct!');
}

switch (prompt("What is your name?: ")) {
    case 'Alex':
        console.log('I know you!');
        break;
    case 'Michael':
        console.log('I know you!');
        break;
    default:
        console.log('Who are you?');
        break;
}

let rps = ['Rock', 'Paper', 'Scissors'];
let user_choice = prompt("Rock, Paper, Scissors!");
let system_choice = rps[Math.floor(Math.random() * 2)];


if (user_choice === 'Rock' && system_choice === 'Scissors' || user_choice === 'Scissors' && system_choice === 'Paper' || user_choice === 'Paper' && system_choice === 'Rock') {
    console.log(`User won ${system_choice} with ${user_choice}`);
}
else if (user_choice === 'Scissors' && system_choice === 'Rock' || user_choice === 'Paper' && system_choice === 'Scissors' || user_choice === 'Rock' && system_choice === 'Paper') {
    console.log(`Bot won ${user_choice} with ${system_choice}`);
}
else { console.log('Draw!'); }

class Worker
{

    constructor(firstname, lastname, yearsofwork)
    {
        this.firstname = firstname;
        this.lastname = lastname;
        this.yearsofwork = yearsofwork;
    }
}

let w1 = new Worker('Sarah', 'Brown', 2);
let w2 = new Worker('Mike', 'Connor', 5);
let w3 = new Worker('Phill', 'Pill', 7);
let w4 = new Worker('Julie', 'Numberg', 1);

let warr = [w1, w2, w3, w4];

Worker.prototype.doxx = function () { return (`${this.firstname} ${this.lastname} with ${this.yearsofwork} years at work `); };
w1.doxx();
for (w of warr) {
    console.log(w.doxx());
}

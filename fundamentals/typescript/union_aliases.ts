type Combt = number | string
type Convdesc = "as-num" | "as-text"

function combImp(i1: Combt, i2: Combt, resconv: Convdesc) {
    let res
    if (typeof i1 === 'number' && typeof i2 === 'number' || resconv === "as-num") {
        res = +i1 + +i2;
        return res;
    } else {
        res = i1.toString() + i2.toString()
        return res
    }

};

const combnum = combImp(21, 26, "as-num")
const combstr = combImp("Hollow ", "Knight", "as-text")
console.log(combnum)
console.log(combstr)
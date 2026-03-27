console.log("It`s alive!");
function sumNum(n1, n2, showRes, phrase) {
    if (showRes) {
        console.log(phrase, n1 + n2);
    }
    else {
        console.log(phrase + "Invalid access!");
    }
}
;
sumNum(6, 11.2, false, 'Result is: ');
sumNum(5, 19.7, true, "Variable is: ");

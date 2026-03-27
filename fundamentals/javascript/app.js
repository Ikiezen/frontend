"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@format
function isSquare(n) {
    var res = Math.sqrt(n);
    if (res % 1 === 0) {
        return true;
    }
    else
        return false;
}
exports.default = isSquare;
;
console.log(isSquare(65));
console.log("Where should I begin...");

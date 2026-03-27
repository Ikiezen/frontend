//@format
export default function isSquare(n: number): boolean {
    let res: number = Math.sqrt(n);
    if (res % 1 === 0) {
        return true;
    }
    else return false;
};

console.log(isSquare(65));
console.log("Where should I begin...");
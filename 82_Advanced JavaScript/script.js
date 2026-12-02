
async function sleep(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(7);
        }, 1000);
    });
}

function sum(a, b, c) {
    return a + b + c;
}

(async function main() {//iIFE - Immediately Invoked Function Expression
    // let a = await sleep();
    //  console.log(a);
    //  let b = await sleep();
    //  console.log(b);
    //  let c = await sleep();
    //  console.log(c);

// let [x, y, ...z] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];// destructuring assignment
// console.log(x, y, z);

let obj = {
    a: 1,
    b: 2,
    c: 3,
    d: 4 }
console.log({a, c} = obj);

let arr = [1, 2, 3, 4, 5,];
console .log(sum(...arr));// spread operator


let arr1 = [1, 2, 3, 4, 5];
let object = { ...arr1 };// spread operator
console.log(object);


})()
var b1 = "Hello World";// variable hoisting
console.log(b1);
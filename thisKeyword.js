let car={
    color:"blue",
    brand:"Audi",
    start:function()
    {
        console.log(this);
    }
}
car.start();

let car1={
    color:"blue",
    brand:"Audi",
    start:()=>
    {
        console.log(this);
    }
}
car1.start();


function bike()
{
   console.log(this);
}
bike();

// let x={
//     val:5
// };
// let y=x;
// let z={
//     val:20
// };
// y.val=10;
// console.log(x);
// console.log(y);
// y=z;
// console.log(x);
// console.log(y);


//Scope
if (true) {
    var a = "var scope";
    let b = "let scope";
    const c = "const scope";
}
console.log(a);
console.log(b);
console.log(c);

//Hoisting
console.log(a1);
console.log(b1);
console.log(c1);

var a1 = 10;
let b1 = 20;
const c1 = 30;

//Re-Declaration
var x = 1;
var x = 2;
console.log(x);

let y = 1;

const z = 1;


//Reassginment
var m = 1;
m = 2;
console.log(m);

let n = 1;
n = 2;
console.log(n);

const p = 1;

const obj = { name: "Naresh" };
obj.name = "Reddy";
console.log(obj);

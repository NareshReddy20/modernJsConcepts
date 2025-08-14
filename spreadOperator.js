let a1=[1,2,3]
console.log(...a1);
let a2=[0,...a1,4]
console.log(a2);
let a3=[0,a1,4]
console.log(a3);

let person1={name:"Naresh",age:10};
let details1={person1};
console.log(details1);

let person={name:"Naresh",age:10};
let address={village:"obu",pincode:516444};
let details={...person,...address};
console.log(details);


function sum(...args)
{
  let res=0;
  for(let num of args)
  {
    res+=num;
  }
  console.log(res);
}

sum(1,2,3);
sum(10,20,30);

let person2={name:"Naresh",age:10,address:"Obulapuram",dist:"YSR"};
let {name,...args}=person2;
console.log(name);
console.log(args);

let str=`The addition of two numbers is ${10+15}`;
console.log(str);
console.log(`The Object name is ${person2.name},
    and Good morning Naresh,
    Have a nice day`);
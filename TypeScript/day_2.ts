const arr:number[]=[10,20,30,40]
console.log(arr)

const arr2:any[]=[10,"20",40,50,60]
console.log(arr2)

const account_type:string[]=["saving","Current","FD","Loan"]
console.log(account_type)


// UNION type - both data types allowed
let userId:number | string;
let phone:number | string;

userId=123;
userId="ABC"


// objects in typescript
const obj:{name:string,id:number,email:string}={
    name:"ABC",
    id:123,
    email:"ABC@gmail.com"
}
console.log(obj)


// Optional chaining(?) - indicates optional properties in JS


// Function
const demo=(name:string="john",id:number=11,skill:string="JavaScript")=>{
    console.log(`hello ${name} and ${id} your skill is = ${skill}`)
}
demo("abc",123,"ReactJS")
console.log(demo)


// we can explicitly define what type of value a function should return
const sum=(a:number=10,b:number=20)=>{
    return a+b
}
console.log(sum())
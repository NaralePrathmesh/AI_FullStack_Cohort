// Type Alias - Allows us to create custom name for a type
type Student = {
    id: number;
    name: string;
    age: number;
    course: string;
};
let student1: Student = {
    id: 1,
    name: "Prathmesh",
    age: 23,
    course: "MCA"
};

console.log(student1);



//----------------------------------------------------------------------------------------------



// Interface - Interface define the expected structure of an object

interface Employee {
    id: number;
    name: string;
    salary: number;
    department: string;
}

let employee1: Employee = {
    id: 101,
    name: "Rahul",
    salary: 25000,
    department: "IT"
};

console.log(employee1);



//----------------------------------------------------------------------------------------------



// Type Narrowing - Type Narrowing means converting a variable from a broader type into a more specific type by checking its actual value or type.


function display(value: string | number) {

    if (typeof value === "string") {
        console.log("String value:", value.toUpperCase());
    }
    else {
        console.log("Number value:", value.toFixed(2));
    }

}

display("hello");
display(100);
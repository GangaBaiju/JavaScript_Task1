//1.Task 1 – Variables and Template Literals
// Create two variables, firstName and lastName, and combine them into a greeting message using template literals. Log the message.

const Name = "Ganga";
const lastName = "Baiju";

const greeting = (`Hello my name is ${Name} ${lastName}`);
console.log(greeting);




//2.Task 2 – let and const Scope
//Create a let variable inside a block {} and try to access it outside. Then do the same with a const variable. Observe the errors.

{
    let a = "vehicls";
    console.log(a) //it work (because it is blockedscoped )

}
// console.log(a)(not work)


{
    const b= "Car";
    console.log(b);
}



// Task (3)
// Task 3 – Arrow Function Simple
// Write an arrow function greet that takes a name and returns "Hello, !". Test it with your name.

const greet = (name)=>{
    return (`Hello my name is ${name}`);
}
console.log(greet("Neha"));




//Task 4 – Arrow Function with Multiple Parameters
//Write an arrow function multiply that takes two numbers and returns their product. Log the result for 5 and 6.

const multiply =(a,b)=>{
    return a*b;

}
console.log(multiply(5,6))






//Task 5 – Object Destructuring
// Create an object person with keys name, age, and country. Destructure the object to extract name and country into variables and log them.

const person ={
    name: "Nehu",
    age:19,
    country: "Nepal"
}
const {name, country} =person;
console.log(name);
console.log(country);



//Task 6 – Array Destructuring
// Create an array [10, 20, 30, 40]. Destructure the first two elements into variables and log them.

const Numbers =[10, 20, 30, 40 ]
const [first,second] = Numbers
console.log(first);
console.log(second);





// Task 7 – Default Parameters
// Write a function sayHello with a parameter name that defaults to "Guest" if not provided. Log the output when called with and without an argument.
function sayHello(name="Guest"){
    console.log(`${name}`);
}

sayHello("nitu");
sayHello();





// //Task 8 – Rest Operator (Sum of Numbers)
// Write a function sumAll using the rest operator (...numbers) that calculates the sum of any number of inputs. Test with 1, 2, 3, 4.

function sumAll(...numbers){
    let sum =0;
    for(let num of numbers){
        sum += num;

    }
    return sum;
}
console.log(sumAll(1,2,3,4));



// Task 9 – Spread Operator with Arrays
// Create two arrays [1, 2, 3] and [4, 5]. Merge them into a new array using the spread operator and log the result.

const array1 =[1,2,3]
const array2 =[4,5]
const mergedArray =[...array1, ...array2];
console.log(mergedArray)





// Task 10 – Merge and Destructure Objects
// Create two objects: {a: 1, b: 2} and {c: 3, d: 4}. Merge them using the spread operator. Then destructure the merged object to extract a and d and log them.

const obj1 = {a: 1, b: 2} 
const obj2 = {c: 3, d: 4}

const mergeObj ={...obj1, ...obj2};
const{a,d}=mergeObj;

console.log(a);
console.log(d);


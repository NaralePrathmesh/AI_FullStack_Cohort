console.log("Welcome to nodejs")


const sum=(a=0,b=0)=>{
    console.log(a+b)
}
sum(100,300)


// callback - used to perform async operations
    // passing one function into another function as an argument

    const Demo2=()=>{
        console.log("Demo2")
    }

    const Demo3=(callback)=>{
        callback
    }
    Demo3(Demo2)


// Higher order function - one function return another function

let country = "India";  //inferred as string
let population: number = 1000000; //Annotated as number



function multiply(a: number, b: number): number { //Annotated parameters and return type
    return a * b;
}

let result = multiply(5, 10); //inferred as number
console.log(`Country: ${country}, Population: ${population}, Result: ${result}`);
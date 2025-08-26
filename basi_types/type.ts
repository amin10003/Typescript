let fisrtName: string = "Ali";
let age: number = 30;
let isStudent: boolean = false;


let hobbies: string[] = ["Reading", "Traveling", "Swimming"];
let address: { street: string; city: string; zipCode: number } = {
  street: "123 Main St",
  city: "Anytown",
  zipCode: 12345,
};


let person:[string, number] = ["Ali", 30];


let unknownValue: any = "Could be anything";

function greet():void {
  console.log("Hi!")
}

greet();
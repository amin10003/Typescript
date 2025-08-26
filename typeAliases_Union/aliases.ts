type ID = number | string;



function printID(id: ID): void {
    console.log(`ID: ${id}`);
}printID(123); // ID: 123
printID("abc"); // ID: abc
printID(456); // ID: 456
printID("def"); // ID: def  
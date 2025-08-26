function identity(arg) {
    return arg;
}
console.log(identity("Hello")); // Hello
console.log(identity(42)); // 42
console.log(identity(true)); // true
console.log(identity([1, 2, 3])); // [1, 2, 3]
console.log(identity({ name: "Alice", age: 30 })); // { name: "Alice", age: 30 }

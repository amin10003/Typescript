function identity<T>(arg: T): T {
    return arg;
}



console.log(identity<string>("Hello")); // Hello
console.log(identity<number>(42)); // 42
console.log(identity<boolean>(true)); // true
console.log(identity<Array<number>>([1, 2, 3])); // [1, 2, 3]
console.log(identity<{ name: string; age: number }>({ name: "Alice", age: 30 })); // { name: "Alice", age: 30 }
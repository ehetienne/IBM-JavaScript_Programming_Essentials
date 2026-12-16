// Global scope
var globalVar = "I'm a global variable";
let globalLet = "I'm also global, but scoped with let";
const globalConst = "I'm a global constant";

{
    // Block scope
    var blockVar = "I'm a block-scoped var";
    let blockLet = "I'm a block-scoped let";
    const blockConst = "I'm a block-scoped const";
}

// Global scope
console.log(globalVar); // Output: "I'm a global variable"
console.log(globalLet); // Output: "I'm also global, but scoped with let"
console.log(globalConst); // Output: "I'm a global constant"

// Block Scope
//console.log(blockVar);
//console.log(blockLet);

function show() {
    // Block scope
    var functionkVar = "I'm a block-scoped var";
    let functionLet = "I'm a block-scoped let";
    const functionConst = "I'm a block-scoped const";
}
show();

// console.log(functionkVar); // Throws ReferenceError
// console.log(functionkLet); // Throws ReferenceError
// console.log(functionkConst); // Throws ReferenceError

{
    var newVar = "Initial var";
    let newLet = "Initial let";
    const newConst = "Initial const";

    newVar = "New var";
    console.log(newVar);

    newLet = "New let";
    console.log(newLet);

    // newConst = "New const";
    // console.log(newConst); // Throws ReferenceError
}

console.log(newVar);
newVar = "Out var";
console.log(newVar);

// console.log(newLet); // Throws error because variable does not exist in scope
let newLet = "Out let";
console.log(newLet);

// console.log(newConst);// Throws error because variable does not exist in scope
const newConst = "Out let";
console.log(newConst); // Throws ReferenceError

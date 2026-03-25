const { myFirstFunction, printHelloWorld} = require('./utils');

const { getPosts } = require('./postController');

console.log(`FirstFUnc ${myFirstFunction()}`);

console.log(`HHHH: ${printHelloWorld() }`);
console.log(getPosts());
// console.log(`Post:: ${getPosts()}`);

//console.log("Hello world")
/*
 const {generateRandomNumber, celsiusToFahrenheit } = require('./utils');


console.log( `Random number: ${generateRandomNumber()}`)
console.log( `Celsius: ${celsiusToFahrenheit(0)}`)
*/

import getPosts, { getPostsLength } from "./postController.js";

console.log(getPosts())
console.log(`Lenght: ${getPostsLength()}`)
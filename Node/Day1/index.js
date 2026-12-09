import http from 'http'
import {add,greeting,multi,checkEvenOdd} from './control/task.js'


const port =3000
 
const app = http.createServer()

console.log(greeting("Arun"));


console.log(add(10,5));


console.log(multi(8,3));

console.log(checkEvenOdd(7))


app.listen (port,()=>{

console.log(`http://local:${port}`);
console.log('Welcome to Node.js!');


})
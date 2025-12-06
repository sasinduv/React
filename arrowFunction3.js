function add(a,b,c){
    return arguments;

}

console.log(add(5,10,15));
//arrow function has not returned 'arguments' object
const add2 = (a,b,c) => {
    return arguments;
}

console.log(add2(10,20,30));
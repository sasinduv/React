this.name = 'Sasindu';

const obj1= {
    name: 'Sasindu from obj1',
    //normal function has its own 'this' context
    normalFunction: function() {
        console.log(this.name);
    },
    //arrow function does not have its own 'this' context
    arrowFunction: () =>{
        console.log(this.name);
    }
}

console.log(this.name);

obj1.normalFunction();


obj1.arrowFunction();
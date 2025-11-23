// argument onject -no longer bound with arrow function

const add = (a,b) => {
   // console.log(arguments);
    return a+b;
};
console.log(add(55,1,100));

//this keyword -no longer bound

const user ={
name: 'Andrew',
cities:['USA','New York','Dublin'],
printPlaceLived() {
   return this.cities.map((city) => this.name + 'has lived in '+this.cities);
}
};
console.log(user.printPlaceLived());


const multiplier ={
number:[10,2,6],
multiplyBy: 5,
multiply(){
    return this.number.map((number) => number * this.multiplyBy);
}

};
console.log(multiplier.multiply());
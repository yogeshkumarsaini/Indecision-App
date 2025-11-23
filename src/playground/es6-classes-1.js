class Person {
    constructor(name = 'Anonymous' , age = '0') {
        this.name = name;
        this.age = age;
    }
    getGreeting() {
       return `Hi I am ${ this.name}!`;
    }
    getDescription() {
        return `${this.name} is ${this.age} year(s) old.`;
    }
}

class Student extends Person {
    constructor(name, age, major) {
        super(name, age);
        this.major = major;
    }
    hasMajor() {
        return !!this.major;
    }
    getDescription() {
        let description = super.getDescription();

        if(this.hasMajor()) {
            description += ` Their major is ${this.major}.`
        }

        return description;
    }
}

class Traveler extends Person {
    constructor(name,age, homelocation) {
        super(name, age);
        this.homelocation = homelocation;
    }
    
    getGreeting() {
        let getting = super.getGreeting();

        if(this.homelocation) {
            getting += ` I am visiting from ${this.homelocation}.`
        }
        return getting;
    }
}

const me = new Traveler('Yogesh Saini',21,'USA');
console.log(me.getGreeting());

const other = new Traveler( undefined,undefined,'NEW YORK');
console.log(other.getGreeting());


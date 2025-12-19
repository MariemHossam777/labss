function hello() {
    // var u=1
    // let p=8
    console.log("hello");
}
hello();
// console.log(u)
// console.log(p)

function subtract(num1 = 6, num2 = 3) {
    var value = num1 - num2;
    return value;
}
console.log(subtract(5, 2));

var y = function () {
    console.log("this is y");
};
y();

function first(first) {
    console.log("this is first");
}
first();

for (let i = 0; i < 5; i++) {
    var k = 1;
    let n = 6;
    console.log(i); 
}
console.log(k);
// console.log(n) //error because it is block scope.

var myarray = [1, 2, 3, 4, 5, "aya", "hoda", "rina", "shahd", "mariam", 10, 20, 30, 40, 50];
console.log(myarray[6]);

myarray[4] = "network";
console.log(myarray);

console.log(myarray.length);
myarray.pop();
console.log(myarray);
// console.log(myarray.pop())

myarray.push(45, "name");
console.log(myarray);
// myarray.splice(3)
// console.log(myarray)
myarray.splice(3, 2);
console.log(myarray);
myarray.splice(3, 1, 77);
console.log(myarray);
myarray.shift();
console.log(myarray);
myarray.unshift(30);
console.log(myarray);

var arr = [12, 34, 45, 12, 46, 12]; 
console.log(arr.indexOf(45));
console.log(arr.lastIndexOf(12));
var newarray = arr.slice(2, 5);
console.log(newarray);

var arr = [1, 3, 4];
var arr1 = [1, 5, 7];
var newarray = arr.concat(arr1);
console.log(newarray);

var strArray = ["welcome", "sara", "Ali", "Hoda"]; 
var newstr = strArray.join(" ");
console.log(newstr);

var arr2 = ["apple", "line", "banana"];
arr2.sort();
console.log(arr2);

var num = [10, 3, 5];
num.sort((a, b) => a - b);
console.log(num);
num.sort((a, b) => b - a);
console.log(num);

for (var i = 0; i < num.length; i++) {
    console.log(num[i]);
}

num.forEach(function (number) {
    console.log(number + 1);
});

for (var number of num) {
    console.log(number);
}

var obj1 = document.getElementById("Mariam");
console.log(obj1);

var obj2 = document.getElementsByClassName("child")[1];
console.log(obj2);

var obj3 = document.getElementsByName("h4")[1];
console.log(obj3);

var obj4 = document.querySelector(".contatiner");
if (obj1) {
    obj1.innerHTML = "first header <a href='#'>Link</a>";
}
console.log(obj4);

var obj5 = document.getElementsByTagName("form");
console.log(obj5);

if (obj5[0]) {
    obj5[0].setAttribute("value", "MARIAM");
}

if (obj4) {
    obj4.style.width = "600px"; 
}

var element1 = document.createElement("h1");
var text = document.createTextNode("text");
element1.appendChild(text);
document.body.appendChild(element1);

let person = {
    name: "shahd",
    major: "AI",
    greet: function () {
        console.log("hello " + this.name);
    }
};

console.log(person.greet());
console.log(person.name);
person.major = "AI";
console.log(person);

person.age = 35;
console.log(person);

delete person.age;
console.log(person);

console.log(Object.keys(person));
console.log(Object.values(person));
console.log(Object.entries(person));

let person2 = {};
Object.assign(person2, person, { age: 30 });
console.log(person2);

for (var key in person) {
    console.log(key + " " + person[key]);
}

// Constructor function
function Person(name, major) {
    this.name = name;
    this.major = major;
}

let p1 = new Person("Mariam", "AI");
let p2 = new Person("shahed", "AI");
let p3 = new Person("Hoda", "cyberSecurity");
console.log(p1.name);
console.log(p1.major);
console.log(Object.entries(p1));
console.log(Object.entries(p2));
console.log(Object.entries(p3));

let a = new Array(1, 2, 3, 4, 5);
console.log(Array.prototype);

function Animal(name) {
    this.name = name;
}
Animal.prototype.sound = function () {
    console.log(this.name + " makes a sound");
};
console.log(Animal.prototype);

// Inheritance of the constructor
function Dog(name) {
    Animal.call(this, name);
}

let an = new Animal("cat");
an.sound();
// Will print error if not fixed
// let b=new Dog("cat");
// b.sound()

Dog.prototype = Object.create(Animal.prototype);
let b = new Dog("dog");
b.sound();

class Animal2 {
    constructor(name) {
        this.name = name;
    }
    sound() {
        console.log(this.name + " makes a sound");
    }
}

class Dog2 extends Animal2 {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
}

let d = new Dog2("puppy", "dog's breed");
let a2 = new Animal2("puppy");
d.sound();
a2.sound();

let jsonStr = JSON.stringify(person); 
console.log(jsonStr);

let obj = JSON.parse(jsonStr);
console.log(obj);

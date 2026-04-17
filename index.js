// 1-masala  

// const p1 = new Promise((resolve) => {
//   setTimeout(() => resolve("Promise 1 bajarildi"), 3000);
// });

// const p2 = new Promise((resolve) => {
//   setTimeout(() => resolve("Promise 2 bajarildi"), 1000);
// });

// const p3 = new Promise((resolve) => {
//   setTimeout(() => resolve("Promise 3 bajarildi"), 2000);
// });


// Promise.race([p1, p2, p3])
//   .then(res => console.log(res))
//   .catch(err => console.log(err)); 

// 2-masala  

// class Animal {
//   constructor(name) {
//     if (this.constructor === Animal) {
//       throw new Error("Animal abstract class!");
//     }
//     this.name = name;
//   }

//   speak() {
//     throw new Error("speak method implement qilinishi kerak!");
//   }
// }

// class Dog extends Animal {
//   speak() {
//     return this.name + " vov-vov deydi";
//   }
// }

// class Cat extends Animal {
//   speak() {
//     return this.name + " miyov deydi";
//   }
// }

// class Lion extends Animal {
//   speak() {
//     return this.name + " roar deydi";
//   }
// }

// // 3 ta obyekt
// const dog = new Dog("Rex");
// const cat = new Cat("Mimi");
// const lion = new Lion("Simba");

// console.log(dog.speak());
// console.log(cat.speak());
// console.log(lion.speak());

// 3-masala  

// class Utils {
//   static add(a, b) {
//     return a + b;
//   }

//   static multiply(a, b) {
//     return a * b;
//   }

//   static randomNumber() {
//     return Math.floor(Math.random() * 100);
//   }
// }

// console.log(Utils.add(2, 3));        
// console.log(Utils.multiply(4, 5));  
// console.log(Utils.randomNumber());   

// 4-masala  

// class Person {
//   #age; // private

//   constructor(name, age) {
//     this.name = name;
//     this.#age = age;
//   }

//   getAge() {
//     return this.#age;
//   }

//   setAge(newAge) {
//     if (newAge > 0) {
//       this.#age = newAge;
//     }
//   }
// }

// const person = new Person("Ali", 20);

// console.log(person.getAge()); 

// person.setAge(25);
// console.log(person.getAge());
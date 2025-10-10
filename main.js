//let firstName;
//firstName= 'Daniel';
//console.log(firstName);
//firstName= 300
//console.log(firstName);
//firstName = true;
//console.log(firstName);

// let project = {
//     name: 'Javascript for beginners',
//     hours: 3
// };
// console.log(project.name);

// project.name = 'Javascript fundamental';


// console.log(project.name);

// let productColor =['blue','red'];
// console.log(productColor.length);

// function sayHi(name){
//     console.log('Hi!' + name);
// }

// sayHi('daniel');

// function multiply(num1 , num2){
//     return num1*num2
// }
// console.log(multiply(2,2));

// let numbers= [1,2,3,4,5,6,7,8];
// for(let num=0; num >100; num++) {
//     console.log(num);
// }

// let idx = 0;
// while( idx < 100){
//     console.log(numbers[idx]);
//     idx++;``
// }
// let chopRice = 0;

// while(true){
//     console.log('chop rice');
//     chopRice++;
//     if(chopRice === 10){
//         break;
//     }
// }

// let oddNumbers = [1,3,5,7];

// for(let num = 1; num <= 7; num+=2){
//     console.log(' some odd numbers include :', '' + num);
// }

// let i = 0;

// do {
//     console.log(i);
//     i++;

// if(i ===7){
//     break
// }
// }
// // while(i < 10);
// let i = 0
// do {
//     console.log( 'chop rice');
//     i++;
// }
// while(i < 7);

// const course = {
//     name : 'Daniel', 
//     hour : 3,
//     mission: 'killing'
// }
// console.log(course.name);
// console.log(course['hour']);

// for (const key in course){
//     console.log(course[key]);
// }
// let number =[1 ,2, 3, 4, 5];

// for (let element of number){
//     console.log(element);
// } 
// let i = 0;
// while(i < 10){
//     i++;
//     if(i % 2- === 0){
//         continue;
//     }
//     console.log(i);
// }



// function calcAge(birthDate){
//     const currentYear = 2025
//     const birthYear = 2008
//     let age = currentYear - birthYear;
//     console.log(age); 
// }
// calcAge(2008);

// function greetUser(name){
//     console.log('Hi'+ name);
// }
// greetUser(' Alice');

// function isEven(numbers){
//     if(numbers % 2 === 0 ){
//      return true;
//     }
//     else{
//               return false
//     }
   
// }
// function fizzBuzz(number){
//     if(number % 3===0 && number % 5 === 0){
//         return "fizzBuzz";
//     }

//     else if(number % 3===0 ){
//        return "fizz";
//     }
//      else if(number % 5===0 ){
//         return "buzz";
//     }
//     else{
//         return number;
//     }
    
   
// }
// console.log( fizzBuzz(9))

// function isEven(numbers){
//     if(numbers % 2 === 0 ){
//      return true;
//     }
//     else{
//               return false
//     }
   
// }
// console.log(isEven(4))

// function displayEvenNum(array){
//     for (const x of array){
//         const result = x % 2 
//             console.log(result);
        

//     }
// }

// displayEvenNum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);


// function student(name, department, regNo, faculty ){
//     return{
//          name,
//    department,
//    regNo,
//      faculty,
// eat(){
//     console.log('eba');
// }
//     }
// }

// let anotherStudent = student('Daniel', 'CSC', '2024/SC/32719', 'physical science');
    
// console.log(anotherStudent);


// function family(Daniel, David, Ephraim, Benny){
//     return{
//         Daniel,
//         David,
//         Ephraim,
//         Benny,
//         eat(){
//             console.log('chop rice');
//         }
//     }
// }

// let umunna = family(' buchi',' junior', 'gozie', 'dozie');
// console.log(umunna)
// // console.log('hello');

// function hunger (morning, afternoon, evening, night){
//     return{
//         morning, 
//         afternoon,
//      evening, 
//      night,
//     }
// }
// const wetinWeChop = hunger(1, 2, 3, 4)

// console.log(wetinWeChop)



// function Car(name, brand, year, color){
//     this.name = name,
//     this.brand = brand, 
//     this.year = year,
//     this.color = color
//     this.drive = function drive(){
//         console.log('you drive the', '' + this.name)
//     }
// }
// const newCar = new Car('GTO', 'ferrari', 1996, 'blue')

// console.log(newCar.name);
// console.log(newCar.brand);
// console.log(newCar.year);
// console.log(newCar.color);

// newCar.drive()
// const anotherNewCar= new Car('Camry','toyota', 2014, 'blue');

// console.log(anotherNewCar.name);
// console.log(anotherNewCar.brand);
// console.log(anotherNewCar.year);
console.log(anotherNewCar.color);
// anotherNewCar.drive()

// function Food(name, ethnicity, price){
//     this.name = name,
//     this.ethnicity = ethnicity,
//     this.price = price
//     this.person = function tribe(){
//         console.log(`you are ${ethnicity}`)
//     }
// }
// const foodOne = new Food('Awara', 'Hausa', 'N50');

// foodOne.person()
 
// const person1 = {
//     fname : 'Daniel',
//     lname : 'Icon',
//     isEmployed : 'no',
//     eat : function(){
//         console.log(  'loves eba')
//     }

// }
// console.log(person1.fname)
// person1.eat()


// const person = {
//     name : 'Daniel'
// }


// person.favFood = 'rice'

// // console.log(person)

// person.chopRice = function(){
//     console.log('chop rice, literally');
// }
// console.log(person)

// person.chopRice ()

// function sum(num1, num2){
//     return num1 + num2;
// }
// let add = sum;
// add(2, 2)
// console.log(add(2, 2))
// function sum(num1, num2){
//     return num1 + num2;
// }
// let add = sum;
// console.log(sum.length)

// const Programmer (`
//     name `:
//    ` this.writesCode= function (){
//     console.log('codes in javascript')}`
// )
// const newProgrammer = new Programmer('daniel', 'codes in javascript')

// newProgrammer.writeCode()

// let numbers = [1, 2, 3, 4, 5];
// for (const element of numbers){
    
//     console.log(element)
// }

// const dog = {
//     name : 'david',
//     age : 27,
//     breed : 'ekuke'
// };
// for (const key in dog){
//     console.log(dog[key])
// }
// const key = Object.keys(dog)
// console.log(key)

// const values = Object.values(dog)
// console.log(values)

// const entries = Object.entries(dog)
// // console.log (entries)
// for( const value of Object.entries(dog)){
//     console.log(value);
// }

// let a = {value : 10};
// let b = {...a}; 

// b.value = 20
// console.log(a)
// // console.log(b);

// const userName = {
//     fname : 'Daniel',
//     lastname : 'umunna'
// // }
// console.log(userName.fname[0])

// let sentence = 'A new sentence';
// const doesIncludeNew = sentence.includes('new')
// console.log(doesIncludeNew)
// console.log(sentence[0])
// const startsWith = sentence.startsWith ('A')
// console.log(startsWith);
// const endsWith = sentence.endsWith ('A')
// // console.log(endsWith);
// const replace = sentence.replace('new', 'short');
// console.log(replace)

// let email = 'DAniel@gmail.com';
// const emailLowercase = email.toLowerCase() ;
// console.log(emailLowercase)

// let firstName = 'daniel';
// let lastName = 'umunna';
// let fullName = `${firstName} ${lastName}`
// console.log(fullName)

// function writeCode(language = 'javascript'){
//     console.log(`writes code in ${language}`);
// }
// writeCode()

// function codeDetail(language = 'Javascript', tool = 'vs-code'){
//     console.log(`writes code with ${language} using ${tool}`)
// }
// codeDetail();
// codeDetail('french', );



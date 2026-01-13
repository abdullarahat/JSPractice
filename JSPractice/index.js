// variable: letter, number, underscore, dolersign-$

var age = 30;
var age1 = `30`;


var status = true;

// console.log( status);
// console.log( typeof status);


// pers ent / pers flote:

// num1 = 30.1111;
// console.log(parseInt ( num1) );

// console.log(parseFloat ( num1) );

// const num1 = 30.5;
// const num2 = 39.999;

// console.log(parseInt(num1+num2));


var num1 =` ghsdff`;
// var num1 =` 30.5`;
var num2 = 39.999;
var sum = parseInt(num1) + num2;
console.log(sum);
// console.log(parseFloat(sum));

// if, else, elseif:


// var num = `Rick`;

// if (1>5) {

// console.log ('Yes, my name is Rick.');
// }

// if (1==1){
//     console.log(`Rohan`);
// }
// else if (1>0) {
//     console.log(`lone wolf`)
// }

// else{
// console.log ( `I am Rahat`);
// }

var age = 30;

if (age>50){
    console.log(`Men.`);
}
else if (age > 20){
    console.log(`Boy.`);
}
else{
    console.log(`Herro.`);
}

// object:



var person = {

    mane: `Rick`,
    age: `22`,
    status: `Student.`,

};

// console.log( person);
console.log( person.mane);
// console.log(typeof person);


// Array:  

// var numbers=[1,2,3,4,5];
// // console.log(number);
// console.log(typeof numbers);

var testArray = [1,2,3,4,5, person]

testArray.shift ();
// testArray.unshift (`Sanvir`);
// testArray.pop();
// testArray.push(`Miraj`);

console.log(testArray);
// console.log(testArray[3]);
// console.log(testArray.length);
// console.log(typeof testArray);


// loop:

var number = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];

// console.log(number[0]);
// console.log(number[1]);
// console.log(number[2]);
// console.log(number[9]);

for ( var i=1; i<number.length; i++){
// console.log(number [i]);

// console.log(i);

var element = number[i];

 if (element == 5){
    console.log(`Tamim`);
 }
}

// for (var index = 0; index< 10; index++) {
//  var element = number [i];


// }

// 


var number = [`Rick`, `Rahat`,`Tamim`, `Rakib`, `Rohan`];

for ( var i=1; i<number.length; i++){


var element = number[i];

 if (element == `Tamim`){
    console.log(`Friend`);
 }
 else{
    console.log(`Rehan`)
 }
}


// function:

// function all () {
// console.log(10+20);
// }
// all ();


function addnumber (a,b=5) {

// console.log(a+b);
var result = a-b;

return  result;

}
//  var output = addnumber (60,);
//  console.log(output);




 function addnumber (num) {

if (num%2==0){
    return "Jor"
}
else{
    return "BiJor"
}



}
 var output = addnumber (99);
 console.log(output);
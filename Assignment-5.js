// JAVASCRIPT LOOP ASSGINMENT 
 
// Q1. Write a JavaScript program to construct the     following pattern, using a nested for loop. 
//       *  
//       * *  
//       * * *   
//       * * * * 
//       * * * * *

let n = 5;
let pattern = "";
for(let i=0; i<n; i++){
    for(let j=0; j<=i; j++){
        pattern += "*";
    }
    pattern += "\n";

}
console.log(pattern);

// Q2. Iterate through all numbers from 1 to 45. Print the following: 
 
//    For multiples of 3 print “Fizz” 
//    For multiples of 5 print “Buzz” 
//    For multiples of 3 and 5 print “FizzBuzz” 

for(let i=1; i<=45; i++){
    if(i%3==0){
        console.log("Fizz");
    }
    if(i%5==0){
        console.log("Buzz");
    }
    if(i%5==0 && i%3==0){
        console.log("FizzBuzz");
    }

}

// Q3. Calculate the sum of all the numbers in the following array 
 
// var numbersArray = [1,13,22,123,49] 

var numbersArray = [1,13,22,123,49];
let m = numbersArray.length;
let sum =0;
for(let i=0; i<m; i++){
    sum += numbersArray[i];
}
console.log(sum);

// Q4.Get the sum of two arrays…actually the sum of all their elements. 
// P.S. Each array includes only integer numbers. Output is a number too. 
 
// let arr_1 = [3, 5, 22, 5,  7,  2,  45, 75, 89, 21, 2];  
// let arr_2 = [9, 2, 42, 55, 71, 22, 4,  5,  90, 25, 26]; //  
 
//  Example output:  
//  276 + 351 = 627 

let arr_1 = [3, 5, 22, 5,  7,  2,  45, 75, 89, 21, 2];  
let arr_2 = [9, 2, 42, 55, 71, 22, 4,  5,  90, 25, 26];
let sum_arr1 = 0;
let sum_arr2 = 0;
let length_arr1 = arr_1.length;
let length_arr2 = arr_2.length;

for(let i=0; i<length_arr1; i++){
    sum_arr1 += arr_1[i];
}
for(let i=0; i<length_arr2; i++){
    sum_arr2 += arr_2[i];
}
let total_sum = sum_arr1+sum_arr2;
console.log(total_sum);

// Q5.Using a for loop output the elements in reverse order 
// let arr = [43, "what", 9, true, "cannot", false, "be", 3, true]; 
// Example output:  
// true 3 be  false cannot  true 9 what 43 OR each item   on a new line 

let arr = [43, "what", 9, true, "cannot", false, "be", 3, true]; 
let length_arr = arr.length;
for(let i=length_arr; i>0; i--){
    console.log(arr[i]);
}
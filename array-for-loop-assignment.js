// ====================Assignment: JavaScript Arrays + For Loop Practice==========================



// ---------------------------Question 1------------------------------------

console.log("--------------------------------");


var numbers = [10, 20, 30, 40, 50];

for (var i = 0; i < numbers.length; i++){
    console.log(numbers[i]);
    
}

console.log("--------------------------------");

// ---------------------------Question 2------------------------------------

var colors = ["red", "blue", "green", "yellow", "gery"];

// console.log(colors);


for (var i = colors.length - 1; i >= 0; i--){
    console.log(colors[i]);
}

console.log("--------------------------------");


// ---------------------------Question 3------------------------------------

var marks = [50, 60, 70, 80];
var marksSum = 0;

for (var i = 0; i < marks.length; i++){
    marksSum = marksSum + marks[i]
}
console.log(marksSum);

console.log("--------------------------------");
// ---------------------------Question 4------------------------------------


var fruits = ["apple", "banana", "mango", "orange"];

var fruitsCount = 0;

for (var i = 0; i < fruits.length; i++){
    fruitsCount = fruitsCount + 1
}
console.log(fruitsCount);

console.log("--------------------------------");

// ---------------------------Question 5------------------------------------



var nums = [45, 22, 89, 14, 77,];

var find = nums[0]

for (var i = 0; i < nums.length; i++){
    if(nums[i] > find){
        find = nums[i]
    }
}

console.log(find);

console.log("--------------------------------");
// ---------------------------Question 6------------------------------------


var values = [9, 3, 15, 1, 6];

var small = values[0]

for (var i = 0; i < values.length; i++){
    if(values[i] < small){
        small = values[i]
    }
}
console.log(small);

console.log("--------------------------------");

// ---------------------------Question 7------------------------------------



var numbers = [1, 2, 3, 4, 5, 6, 7, 8];

var count = 0;

for(var i = 0; i < numbers.length; i++){
    if(numbers[i] % 2 == 0){
        count = count + 1;
    }
}
console.log(count);

console.log("--------------------------------");
// ---------------------------Question 8------------------------------------


var nums = [11, 22, 33, 44, 55];

for(var i = 0; i < nums.length; i++){
    if (nums[i] % 2 == 1) {
        console.log(nums[i]);
    }
}

console.log("--------------------------------");
// ---------------------------Question 9------------------------------------


var numbers = [2, 4, 6, 8];

var doubled = [];

for(var i = 0; i < numbers.length; i++){
    doubled.push(numbers[i] * 2)
}

console.log(doubled);

console.log("--------------------------------");
// ---------------------------Question 10------------------------------------


var arr = [10, 20, 30, 40, 50];

var isFound = false;

for(var i = 0; i < arr.length; i++){
    if (arr[i] == 30){
        isFound = true;
        break
    }
}
if(isFound){
    console.log("Value Exists");
    
}

console.log("--------------------------------");
// ---------------------------Question 11------------------------------------


var marks = [45, 67, 32, 90, 50, 41];

var fail = 0;

var pass = 0;

for (var i = 0; i < marks.length; i++){
    if(marks[i] < 100){
        if(marks[i] > 50){
            pass = pass + 1;
        } else {
            fail = fail + 1;
        }
    }
}
console.log("Pass students" , pass);
console.log("Fail students", fail);

console.log("--------------------------------");
// ---------------------------Question 12------------------------------------


var fruits = ["apple", "banana", "cherry"];

for (var i = 0; i < fruits.length; i++){
    console.log(i , fruits[i]);
    
}

console.log("--------------------------------");
// ---------------------------Question 13------------------------------------


var scores = [80, 70, 90, 100];

var sum = 0;

for(var i = 0; i < scores.length; i++){
    sum = sum + scores[i]
}
var avg = sum / scores.length;

console.log(avg);

console.log("--------------------------------");
// ---------------------------Question 14------------------------------------


var nums = [-5, 10, -3, 7, -1, 8];

for (var i = 0; i < nums.length; i++){
    if(nums[i] > 0){
        console.log(nums[i]);
    }
}

console.log("--------------------------------");
// ---------------------------Question 15------------------------------------


var original = [1, 2, 3, 4];

var copy = [];

for(var i = 0; i < original.length; i++){
    copy.push(original[i])
}
console.log(copy);

console.log("--------------------------------");










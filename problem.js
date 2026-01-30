// Problem 1: Even or Odd Checker

function evenOrOdd(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
// evenOrOdd(10);
console.log(evenOrOdd(4));
console.log(evenOrOdd(7));

// Problem 2: Find the Largest Number Between 3

function findLargest(num1, num2, num3){
    if (num1 > num2 && num1 > num3) {
        console.log("Largest number is; ",num1);
    } else if(num2 > num1 && num2 > num3){
        console.log("Largest number is; ",num2);
    } else{
        console.log("Largest number is; ",num3);
    }
}

findLargest(34,53,75);

// Problem 3: Print Array Items

function printArrayItems(array) {
    for (let i = 0; i < array.length; i++) {
        console.log(array[i]);
    }
}
printArrayItems(["Apple", "Banana", "Cherry"]);

// Problem 4: Print Numbers 1 to N

function printNumbers(n){
    for (let i = 0; i <= n; i++) {
        console.log(i)
    }
}
printNumbers(5);

// Problem 5: Find the Smallest Number Between 3 Numbers

function findSmallest(num1, num2, num3){
    if (num1 < num2 && num1 < num3) {
        console.log("Smallest number is; ",num1);
    } else if(num2 < num1 && num2 < num3){
        console.log("Smallest number is; ",num2);
    } else{
        console.log("Smallest number is; ",num3);
    }
}

findSmallest(34,53,75);

// Problem 6: Grade Checker

function gradeChecker(score){
    if (score >= 90 && score <=100) {
        console.log("A")
    }else if(score >= 80 && score < 90){
        console.log("B")
    }else if (score >= 70 && score < 80) {
        console.log("C")
    }else if (score >= 60 && score < 70) {
        console.log("D")
    } else{
        console.log("Invalid score")
    }
}

gradeChecker(50)




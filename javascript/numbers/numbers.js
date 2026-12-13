// 1. Find the largest / smallest number in an array

function findSmallestLargest(arr){
    let smallest = arr[0];
    let largest = arr[0];
    for(let num of arr){
        if(num > largest) largest = num;
        if(num < smallest) smallest = num;
    }
    return {smallest, largest}
}
console.log(findSmallestLargest([10, 5, 20, 8, 15]))

// 2. Find the second largest number
function findSecondLargest(arr){
    let firstLargest = arr[0];
    let secondLargest = arr[0];
    for(let num of arr){
        if(num > firstLargest){
            secondLargest = firstLargest;
            firstLargest = num;
        }else if(num > secondLargest && num < firstLargest){
            secondLargest = num;
        }
    }
    return secondLargest;
}
console.log(findSecondLargest([10, 5, 20, 8, 15]))

// 3. Remove duplicates or findUnique Numbers from an array

function findUniqueNumbers(arr){
    // return arr.reduce((acc, curr) => {
    //     if(!acc.includes(curr)) acc.push(curr);
    //     return acc;
    // },[])

    // OR
    return [...new Set(arr)]
}
console.log(findUniqueNumbers([1, 2, 2, 3, 4, 4, 5]))

// 4. Find duplicate elements

function findDuplicates(arr){
    return arr.filter((item, index) => arr.indexOf(item) !== index);
}
console.log(findDuplicates([1, 2, 2, 3, 4, 4, 5]))

// 5. Find intersection of two arrays

function getIntersection(arr1, arr2){
    const set1 = new Set(arr1);
    return [...new Set(arr2.filter((item) => set1.has(item)))]
}
console.log(getIntersection([1, 2, 3, 4], [2, 4, 6]))

// 6. Find union of two arrays

function getUnion(arr1, arr2){
    return [...new Set([...arr1, ...arr2])]
}
console.log(getUnion([1, 2, 3], [2, 3, 4, 5])); // [1, 2, 3, 4, 5]

// 7. Flatten a nested array

function flattenArray(arr){
    return arr.reduce((acc, curr) => {
        return acc.concat(Array.isArray(curr) ? flattenArray(curr): curr);
    }, [])
}

console.log(flattenArray([1, [2, 3], [4, [5, 6]]])); // [ 1, 2, 3, 4, 5, 6 ]

// 8. Move all zeros to the end

function moveZerosEnd(arr){
    const nonZeros = arr.filter((num) => num !== 0);
    const zeros = arr.filter((num) => num === 0);
    return [...nonZeros, ...zeros];
}

console.log(moveZerosEnd([0, 1, 0, 3, 12])); // [ 1, 3, 12, 0, 0 ]

// 9. FizzBuzz Program in JavaScript

function fizzBuzz(target){
    for(let i = 1; i <= target; i++){
        if(i % 3 === 0 && i % 5 === 0){
            console.log("FizzBuzz");
        }else if(i % 3 === 0){
            console.log("Fizz");
        }else if(i % 5 === 0){
            console.log("Buzz");
        }else{
            console.log(i);
        }
    }
}
console.log(fizzBuzz(20))

// 10. Remove falsy Values from an array

function removeFalsyValues(arr) {
   return arr.reduce((acc, curr) => {
        if(curr) acc.push(curr);
        return acc;
   },[])
}

console.log(removeFalsyValues([0, 5, false, 6, '', 7])); // [ 5, 6, 7 ]

// 11. Get the last element of an array

function lastElement(arr) {
    return arr[arr.length -1];
}

console.log(lastElement([6, 2, 9, 5])); // 5

// 12. Check if a Number is Even or Odd

function isEven(num) {
    return num % 2 === 0 ? "Even": "Odd"
}
console.log(isEven(10)); // Even

// 13. Calculate the Power of a Number

function power(base, exponent) {
    return base ** exponent;
}

console.log(power(3, 4)); // 81

// 14. Find a sum of an array

function sumArray(arr) {
    return arr.reduce((acc, curr) => acc + curr, 0);
}

console.log(sumArray([15, 6, 10, 2])); // 33

// 15. Sort an array of objects by salary/name/date

const employees = [
  { name: "Charlie", salary: 95000, hireDate: "2021-03-15" },
  { name: "Alice", salary: 75000, hireDate: "2019-06-10" },
  { name: "Bob", salary: 120000, hireDate: "2023-01-20" }
];

// Ascending order (Lowest to Highest Salary)
const sortSalByAsc = [...employees].sort((a, b) => a.salary - b.salary);
console.log(sortSalByAsc);

// Descending order (Highest to Lowest Salary)
const sortSalByDes = [...employees].sort((a, b) => b.salary - a.salary);
console.log(sortSalByDes);

// Alphabetical order (A to Z)
const sortNameByAZ = [...employees].sort((a, b) => a.name.localeCompare(b.name));
console.log(sortNameByAZ);

// Reverse alphabetical order (Z to A)
const sortNameByZA = [...employees].sort((a, b) => b.name.localeCompare(a.name));
console.log(sortNameByZA); 

// Oldest to Newest (Chronological)
const sortDateByOldNew = [...employees].sort((a, b) => new Date(a.hireDate) - new Date(b.hireDate));
console.log(sortDateByOldNew)

// Newest to Oldest (Reverse Chronological)
const sortDateByNewOld = [...employees].sort((a, b) => new Date(b.hireDate) - new Date(a.hireDate));
console.log(sortDateByNewOld);

// 16. Sort the array as expected output

const input = [1, "cloud", 600, "base", "cat", "456", "0"];

const result = input.sort((a, b) => {

    // Case 1: Both are alphabetical
    if (isNaN(a) && isNaN(b)) {
        return a.localeCompare(b);
    }

    // Case 2: Both are numeric
    if (!isNaN(a) && !isNaN(b)) {
        return a - b;
    }

    // Case 3: Different categories
    return isNaN(a) ? -1 : 1;
});

console.log(result); // [ 'base', 'cat', 'cloud', '0', 1, '456', 600 ]



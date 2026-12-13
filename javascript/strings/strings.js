// 1. Reverse a String

function reverseString(str){
    // const result = str.split("").reverse().join("");
    const result = str.split("").reduce((acc, curr) => curr + acc, "");
    console.log(result);
}
reverseString("hello world");

// 2. Count character frequency in a string

function getCharacterFrequency(str){
    const result = str.split("").reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) +1;
        return acc;
    },{})
    console.log(result);
}
getCharacterFrequency("hello world");

// 3. Count the occurrences of a character in a string 

function countCharacter(str, targetChar){
    // let result = str.split("").filter((char) => char === targetChar).length;
    
    // OR
    let result = [...str].reduce((acc, curr) => {
        return curr === targetChar ? acc + 1: acc;
    },0)
    console.log(result);
}
countCharacter("hello world", "l");

// 4. Find the Longest Word in a String 

function findLongestWord(str){
    const result = str.split(" ").reduce((acc, curr) => {
        if(curr.length > acc.length) acc = curr;
        return acc;
    },"")
    console.log(result);
}
findLongestWord("hello javascript it");

// 5. Capitalize the First Letter of Each Word in a Sentence

function capitalizeWords(str){
    const result = str.split(" ").map((word) => {
        return word.at(0).toUpperCase() + word.slice(1).toLowerCase();
    }).join(" ");
    console.log(result);
}
capitalizeWords("hello world");

// 6. Convert an Array of Strings to Uppercase

function toUpperCaseArray(str){
    const result = str.map((el) => el.toUpperCase());
    console.log(result);
}
toUpperCaseArray(['g', 'f', 'g'])

// 8. Count Vowels in a String

function countVowels(str){
    const vowels = "aeiouAEIOU";
    const result = [...str].reduce((acc, curr) => {
        if(vowels.includes(curr)) acc++;
        return acc;
    },0)
    console.log(result);
}
countVowels("hello WORLD");

// 9. Get Unique Characters from a String  

function uniqueCharacters(str){
    // const result = [...str].reduce((acc, curr) => {
    //      if(!acc.includes(curr)) acc.push(curr);
    //      return acc;
    // },[]).join("")

    // OR
    const result = [...new Set(str)].join("");

    console.log(result);
}
uniqueCharacters("hello world");

// 10. Check if a string is a palindrome

function isPalindrome(str){
    const reversed = str.split("").reverse().join("");
    const result = str === reversed;
    console.log(result);
}
isPalindrome("GEG");

// 11. Check whether two strings are anagrams

function areAnagrams(str1, str2){
    let count1 = {}, count2 = {};
    for(let char of str1) count1[char] = (count1[char] || 0) +1;
    for(let char of str2) count2[char] = (count2[char] || 0) +1;
    for(let char in count1){
        if(count1[char] !== count2[char]) return false;
    }
    return true;
}
console.log(areAnagrams("listen", "silent"));   
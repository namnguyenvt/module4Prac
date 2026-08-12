import { start } from "node:repl";


// Returns the total of all numbers in an array
export function sumArray(numArray) {
    let sum = 0;
    for (let i = 0; i < numArray.length; i++ ) {
        sum += numArray[i];
    }

    return sum;
} 

// Returns the average of the numbers in an array. Return 0 if the array is empty
export function averageArray(numArray) {
    if (numArray === []) {
        return 0;
    }
    return sumArray(numArray) / numArray.length;
}

// Returns a new array with duplicate values removed while preserving the original order.
export function uniqueArray(numList) {
    return Array.from(new Set(numList)).sort();
}

// Divides an array into smaller arrays containing no more than the specified number of elements.
export function chunkArray(numArray, numEle) {
    const resultChunk = [];
    for (let i = 0; i < numArray.length; i += numEle) {
        const currentChunk = numArray.slice(i, i + numEle);

        resultChunk.push(currentChunk);
    }
    return resultChunk;
}
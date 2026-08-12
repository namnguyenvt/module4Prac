import {bytesToSize} from "./freeMemory.mjs";
import { sumArray, averageArray , uniqueArray, chunkArray} from "./array_toolbox.mjs";
import os from "node:os";


function main() {
    systemOut();
    const numArray = [1, 2, 3, 4, 5, 6];
    console.log(sumArray([1, 2, 3, 4, 5]));
    console.log(averageArray([1, 2, 3, 4, 5]));
    console.log(uniqueArray([1, 2, 4, 3, 3, 2, 1, 5, 5]));
    console.log(chunkArray(numArray, 2));
}

function systemOut() {
    console.log("System Information: ");
    console.log("Operating System: " + os.platform());
    console.log("Free Memory: " + bytesToSize(os.freemem));
    console.log("Total Memory: " + bytesToSize(os.totalmem));
}

main()

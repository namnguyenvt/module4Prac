import {bytesToSize} from "./freeMemory.mjs";
import os from "node:os";


function main() {
    systemOut();
}

function systemOut() {
    console.log("System Information: ");
    console.log("Operating System: " + os.platform());
    console.log("Free Memory: " + bytesToSize(os.freemem));
    console.log("Total Memory: " + bytesToSize(os.totalmem));
}

main()

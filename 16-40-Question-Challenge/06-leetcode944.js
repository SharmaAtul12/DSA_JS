/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function(strs) {
    let count = 0;
    let numOfRows = strs.length;
    let numOfCols = strs[0].length; // Kyuki sabhi same length ke hongi .. 

    for(let i = 0; i < numOfCols; i++) {

        // m - 1 Kyuki ham next value ss compare kr rhe h , agr m rakha to last value ke liye bhi check hoga or uske liye strs[j+1][i] is undefined hoga .. 

        for(let j = 0; j < numOfRows - 1; j++) {
            // Matlab Next Value Choti hh current ss means sorted order tut gya
            if(strs[j][i] > strs[j+1][i]) {
                count++;
                break;
            }
        }
    }
    return count;
};
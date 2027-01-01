/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function(numRows) {
    let pT = [];
    for (let i = 0; i < numRows; i++) {
        let row = [];
        row.push(1);
        if (i > 0) {
            let pR = pT[i - 1];
            for (let j = 1; j < pR.length; j++) {
                row.push(pR[j - 1] + pR[j]);
            }
            row.push(1);
        }
        pT.push(row);
    }
    return pT;
};
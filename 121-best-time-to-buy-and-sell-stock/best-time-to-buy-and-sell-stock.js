/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let min = Infinity;
    let max = 0;
    for (let i = 0; i < prices.length; i++) {
        let cp = prices[i];
        if (cp < min) {
            min = cp;
        }
        let p = cp - min;
        if (p > max) {
            max = p;
        }
    }
    return max;
};
/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function(x) {
    let answer = 0;

    for (let i = 0; i * i <= x; i++) {
        answer = i;
    }

    return answer;
};
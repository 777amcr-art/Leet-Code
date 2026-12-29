/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function(n) {
    if (n <= 2) return n;
    let p1 = 1;
    let p2 = 2;
    for (let i = 3; i <= n; i++) {
        let next = p1 + p2;
        p1 = p2;
        p2 = next;
    }
    return p2;
};
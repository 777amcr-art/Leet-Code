/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    let n = nums.length 
     let s= n*(n+1)/2
     let t = 0 ;
     for (e of nums){
        t += e
     }
     return s-t

};
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
let newset = new  Set(nums);
return newset.size<nums.length

}

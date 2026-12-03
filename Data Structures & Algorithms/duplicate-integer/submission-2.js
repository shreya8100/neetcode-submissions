class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const numsSet = new Set()
        for (let i = 0; i<nums.length; i++){
            numsSet.add(nums[i])
        }
        
        let result = false

        if(numsSet.size == nums.length){
            result = false
        }
        else{
            result = true
        }

        return result
    }
}

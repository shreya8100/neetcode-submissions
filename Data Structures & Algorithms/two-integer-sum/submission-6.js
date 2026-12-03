class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const prevMap = new Map()
        let result = []

        for (let i = 0; i<nums.length; i++){
            let diff = target - nums[i]
            if(prevMap.has(diff)){
                result.push(prevMap.get(diff))
                result.push(i)
                break
            }

            prevMap.set(nums[i], i)
        }

        return result
    }
}

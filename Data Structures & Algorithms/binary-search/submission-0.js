class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let low = 0
        let high = nums.length - 1

        let targetIndex = -1

        while(low<=high){
            let mid = low + Math.floor((high - low)/2)
            if(target < nums[mid]){
                high = mid - 1
            }
            else if(target > nums[mid]){
                low = mid + 1
            }
            else{
                targetIndex = mid
                break
            }
        }

        return targetIndex
    }
}

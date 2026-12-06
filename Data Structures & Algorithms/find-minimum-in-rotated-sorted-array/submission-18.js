class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let low = 0
        let high = nums.length - 1

        let minIndex = 0

        while(low<=high){
            let mid = low + Math.floor((high - low)/2)

            let next = (mid + 1) % nums.length
            let prev = (mid + nums.length - 1) % nums.length

            if(nums[mid] <= nums[next] && nums[mid] <= nums[prev]){
                minIndex = mid
                break
            }
            else if(nums[mid] > nums[high]){
                low = mid + 1
            }
            else{
                high = mid - 1
            }
        }

        return nums[minIndex]
    }
}

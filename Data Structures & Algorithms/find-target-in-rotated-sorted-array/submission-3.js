class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let low = 0
        let high = nums.length - 1
        
        let pivot = -1

        while(low <= high){
            let mid = low + Math.floor((high-low)/2)
            let next = (mid + 1) % nums.length
            let prev = (mid + nums.length - 1) % nums.length

            if(nums[mid] <= nums[prev] && nums[mid] <= nums[next]){
                pivot = mid
                break
            }
            else if(nums[mid] > nums[high]){
                low = mid + 1
            }
            else {
                high = mid - 1
            }
        }

        let search1 = this.binarySearch(nums, 0, pivot - 1, target)
        if(search1 != -1){
            return search1
        }

        return this.binarySearch(nums, pivot, nums.length - 1, target)

    }

    binarySearch(nums, start, end, target){
        let result = -1

        while(start <= end){
            let mid = start + Math.floor((end - start)/2)

            if(nums[mid] == target){
                result = mid
                break
            }
            else if(nums[mid] < target){
                start = mid + 1
            }
            else{
                end = mid - 1
            }
        }

        return result
    }
}

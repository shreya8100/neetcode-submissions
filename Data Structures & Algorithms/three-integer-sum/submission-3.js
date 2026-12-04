class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let result = []
        nums.sort((a,b) => a-b)

        for (let i = 0; i<nums.length; i++){
            if(i>0 && nums[i] === nums[i-1]){
                continue
            }

            let l = i + 1
            let r = nums.length - 1

            while(l<r){
                let threeSum = nums[i] + nums[l] + nums[r]
                if(threeSum > 0){
                    r -= 1
                }
                else if(threeSum < 0){
                    l += 1
                }
                else{
                    result.push([nums[i], nums[l], nums[r]])
                    l+=1
                    r-=1
                    while(l<r && nums[l] === nums[l-1]){
                        l+=1
                    }
                }
            }
        }

        return result
    }
}

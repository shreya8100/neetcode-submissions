class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0
        let right = heights.length - 1

        let result = 0

        while(left < right){
            let area = (right - left) * Math.min(heights[left], heights[right])
            result = Math.max(area, result)

            if(heights[left] <= heights[right]){
                left+=1
            }
            else{
                right-=1
            }
        }
        return result
    }
}

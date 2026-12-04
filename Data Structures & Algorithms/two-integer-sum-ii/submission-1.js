class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let start = 0
        let end = numbers.length - 1
        let result = []

        while(start < end){
            if(numbers[start] + numbers[end] == target){
                result.push(start + 1)
                result.push(end + 1)
                break
            }
            else if(numbers[start] + numbers[end] > target){
                end -= 1
            }
            else{
                start += 1
            }
        }

        return result
    }
}

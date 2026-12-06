class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let result = Array(temperatures.length).fill(0)
        let stack = []

        for (let i = 0; i<temperatures.length; i++){
            const t = temperatures[i]
            while(stack.length > 0 && t > stack[stack.length - 1][0]){
                const[stackTemp, stackIndex] = stack.pop()
                result[stackIndex] = i - stackIndex
            }
            stack.push([t, i])
        }
        return result
    }
}

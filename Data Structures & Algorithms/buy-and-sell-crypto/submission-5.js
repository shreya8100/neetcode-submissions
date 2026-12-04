class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let left = 0
        let right = 0

        let maxProfit = 0

        while (right < prices.length){
            if(prices[left] < prices[right]){
                let profit = prices[right] - prices[left]
                maxProfit = Math.max(maxProfit, profit)
            }
            else{
                left = right
            }
            right = right + 1
        }

        return maxProfit
    }
}

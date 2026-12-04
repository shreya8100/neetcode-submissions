class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let l = 0
        let r = 1

        let maxProfit = 0

        while(l < r && r<prices.length){
            if(prices[r] - prices[l] > 0){
                let profit = prices[r] - prices[l]
                maxProfit = Math.max(maxProfit, profit) 
            }
            else{
                l = r
            }
            r += 1
        }

        return maxProfit
    }
}

class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let low = 1
        let high = Math.max(...piles)

        let k = high

        while(low<=high){
            let mid = low + Math.floor((high-low)/2)

            let totalHours = 0
            for(let j = 0; j< piles.length; j++){
                totalHours += Math.ceil(piles[j]/mid)
            }

            if(totalHours <= h){
                high = mid-1
                k = Math.min(mid, k)
            }
            else{
                low = mid + 1
            }
        }

        return k
    }
}

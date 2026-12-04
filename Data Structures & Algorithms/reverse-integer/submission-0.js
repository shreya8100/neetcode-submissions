class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    reverse(x) {
        let reverseX = 0
        let isNegative = x < 0 ? true : false
        x = isNegative ? (x*(-1)) : (x*1)

        while(x > 0){
            let remainder = x%10
            reverseX = reverseX*10 + remainder
            x = x/10
            let stringX = x.toString()
            x = parseInt(x, 10)
        }

        reverseX = isNegative ? (reverseX * (-1)) : (reverseX * 1)

        if(reverseX < -(2 ** 31) || reverseX > (2 **31)){
            reverseX = 0
        }

        console.log(reverseX)

        return reverseX
    }
}

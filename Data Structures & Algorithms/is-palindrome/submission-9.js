class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    isAlphaNum(c){
        let result = ((c >= 'A' && c<= 'Z') || 
                      (c >= 'a' && c<= 'z') || 
                      (c >= '0' && c<= '9'))

        return result
    }

    isPalindrome(s) {
        if(s.trim() == ""){
            return true
        }
        if(s.length == 1){
            return true
        }
        let l = 0
        let r = s.length - 1

        let result = false

        while(l < r){
            while (!this.isAlphaNum(s[l]) && l < r){
                l++
            }
            while (!this.isAlphaNum(s[r]) && r > l){
                r--
            }

            if(s[l].toLowerCase() != s[r].toLowerCase()){
                result = false
                break
            }
            else{
                result = true
                l++
                r--
            }
        }

        return result
    }
}

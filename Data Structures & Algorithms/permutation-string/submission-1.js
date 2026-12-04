class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let substringLength = s1.length
        let sorteds1String = s1.split('').sort().join('')
        
        let result = false

        for (let i = 0; i<=s2.length-substringLength; i++){
            let s2Substring = s2.substring(i, i+substringLength)
            let sorteds2String = s2Substring.split('').sort().join('')

            if(sorteds2String === sorteds1String){
                result = true
                break
            }
            else{
                result = false
            }
        }

        return result
    }
}

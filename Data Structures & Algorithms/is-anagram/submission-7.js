class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        if(s.length != t.length){
            return false
        }

        let result = false

        const sMap = new Map()
        const tMap = new Map()

        for (let i = 0; i<s.length; i++){
            if(!sMap.has(s[i])){
                sMap.set(s[i], 1)
            }
            else{
                let count = sMap.get(s[i])
                sMap.set(s[i], count + 1)
            }

            if(!tMap.has(t[i])){
                tMap.set(t[i], 1)
            }
            else{
                let count = tMap.get(t[i])
                tMap.set(t[i], count + 1)
            }
        }

        console.log(sMap)
        console.log(tMap)

        for (const key of sMap.keys()){
            if (!tMap.has(key)){
                result = false
                break
            }
            else if (sMap.get(key) != tMap.get(key)){
                result = false
                break
            }
            else{
                result = true
            }
        }

        return result
    }
}

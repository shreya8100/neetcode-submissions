class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
     const stack = []
     let result = false

     for(let i = 0; i<s.length; i++){
        if(s[i] == '(' || s[i] == '{' || s[i] == '['){
            stack.push(s[i])
        }
        else{
            let lastBracket = stack.pop()
            let isLastBracketValid = ((lastBracket == '(' && s[i] == ')') || (lastBracket == '{' && s[i] == '}') || (lastBracket == '[' && s[i] == ']'))
            if(!isLastBracketValid){
                result = false
                break
            } 
            else{
                result = true
            }
        }
     }

     if(stack.length != 0){
        result = false
     }

     return result   
    }
}

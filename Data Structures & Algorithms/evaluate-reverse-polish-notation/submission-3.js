class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = []
        for (let i = 0; i< tokens.length; i++){
            if(tokens[i] == '-' || tokens[i] == '+' || tokens[i] == '*' || tokens[i] == '/'){
                let val1 = stack.pop()
                let val2 = stack.pop()
                let result = 0
                if(tokens[i] == '-'){
                    result = val2 - val1
                }
                else if(tokens[i] == '+'){
                    result = val2 + val1
                }
                else if(tokens[i] == '*'){
                    result = val2 * val1
                }
                else if(tokens[i] == '/'){
                    result = Math.trunc(val2 / val1)
                }
                stack.push(result)
            }
            else{
                stack.push(Number(tokens[i]))
            }
        }

        let finalResult = stack.pop()
        return finalResult
    }
}

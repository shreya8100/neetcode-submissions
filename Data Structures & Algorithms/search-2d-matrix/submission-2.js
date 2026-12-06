class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const maxRows = matrix.length
        const maxColumns = matrix[0].length

        let targetRow = 0
        

        for(let i = 0; i<maxRows; i++){
            if(target >= matrix[i][0] && target <= matrix[i][maxColumns - 1]){
                targetRow = i
                break
            }
        }

        console.log(targetRow)

        let low = 0
        let high = maxColumns - 1

        let result = false

        while(low<=high){
            let mid = Math.floor((high + low)/2)

            if(matrix[targetRow][mid] < target){
                low = mid + 1
            }
            else if(matrix[targetRow][mid] > target){
                high = mid - 1
            }
            else{
                result = true
                break
            }
        }

        return result
    }
}

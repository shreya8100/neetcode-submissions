/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    rightSideView(root) {
        const queue = new Queue()
        let result = []

        queue.push(root)

        while (!queue.isEmpty()){
            let rightSideNode = null
            const queueLength = queue.size()

            for (let i = 0; i<queueLength; i++){
                const node = queue.pop()
                if(node != null){
                    rightSideNode = node
                    queue.push(node.left)
                    queue.push(node.right)
                }
            }

            if(rightSideNode != null){
                result.push(rightSideNode.val)
            }
        }
        return result
    }
}

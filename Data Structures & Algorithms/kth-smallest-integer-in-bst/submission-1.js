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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        let result = 0
        let arrayTree = []

        const inorderTraversal = (node) => {
            if(node == null){
                return
            }

            inorderTraversal(node.left)
            arrayTree.push(node.val)
            inorderTraversal(node.right)
        }

        inorderTraversal(root)
        result = arrayTree[k-1]
        return result
    }
}

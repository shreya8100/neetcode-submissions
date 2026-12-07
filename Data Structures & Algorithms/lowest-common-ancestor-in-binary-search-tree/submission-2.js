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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, pNode, qNode) {
        let result = new TreeNode()
        let current = root

        let p = pNode.val
        let q = qNode.val

        while(current != null){
           if(p > current.val && q > current.val){
                current = current.right
           }
           else if(p < current.val && q < current.val){
                current = current.left
           }
           else if(p == current.val || q == current.val || (p < current.val && current.val < q) || (q < current.val && current.val < p)){
                result = current
                break
           }
        }

        return result
    }
}

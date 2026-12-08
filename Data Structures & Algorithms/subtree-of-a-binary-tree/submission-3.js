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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        if(subRoot == null){
            return true
        }
        if(root == null){
            return false
        }

        const isSameTree = (p, q) => {
            if(p == null && q == null){
                return true
            }
            else if( p != null && q!= null && p.val == q.val){
                return (isSameTree(p.left, q.left) && isSameTree(p.right, q.right))
            }
            return false
        }

         if(isSameTree(root, subRoot)){
            return true
        }

        if(!isSameTree(root, subRoot)){
            return (this.isSubtree(root.left, subRoot) || this.isSubtree(root.right, subRoot)) 
        }
    }
}

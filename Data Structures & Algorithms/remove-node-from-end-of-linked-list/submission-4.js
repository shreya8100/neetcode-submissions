/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let lengthLL = 0
        let current = new ListNode()
        current = head

        while(current != null){
            current = current.next
            lengthLL += 1
        }

        let targetIndex = lengthLL - n + 1
        current = head

        if(targetIndex == 1){
            return head.next
        }

        let prev = new ListNode()
        prev = null
        let count = 0
        while(current != null){
            count += 1
            if(count == targetIndex){
                prev.next = current.next
                break
            }
            prev = current
            current = current.next
        }

        return head
    }
}

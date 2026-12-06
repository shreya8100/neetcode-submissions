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
     * @return {boolean}
     */
    hasCycle(head) {
        let fastPointer = head
        let slowPointer = head
        let result = false

        while(fastPointer != null && fastPointer.next != null){
            fastPointer = fastPointer.next.next
            slowPointer = slowPointer.next
            if(slowPointer == fastPointer){
                result = true
                break
            }
        }

        return result
    }
}

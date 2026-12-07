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
     * @return {void}
     */
    reorderList(head) {
        let fast = new ListNode()
        let slow = new ListNode()

        slow = head
        fast = head.next

        while (fast != null && fast.next != null){
            slow = slow.next
            fast = fast.next.next
        }

        let second = new ListNode()
        second = slow.next
        slow.next = null

        let prev = new ListNode()
        prev = null

        while(second != null){
            let temp = new ListNode()
            temp = second.next
            second.next = prev
            prev = second
            second = temp
        }

        //merge the two halves
        let first = new ListNode()
        first = head
        second = prev
        while(second != null){
            let temp1 = new ListNode()
            let temp2 = new ListNode()

            temp1 = first.next
            temp2 = second.next

            first.next = second
            second.next = temp1
            first = temp1
            second = temp2
        }

    }
}

/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} node
 * @return {void}
 */
var deleteNode = function (node) {

    //! KEY THOUGHT PROCESS:
    //* 1. Normally, to delete a node in a singly linked list,we need access to its previous node to update previous.next.
    //* 2. But here, we are given only the node to delete,not the head or its previous node. So we cannot move backwards.
    //* 3. Instead of deleting the current node directly,we copy the next node's value into the current node. 
    node.val = node.next.val;

    //! Skip the next node by connecting the current node directly to the node after next.
    node.next = node.next.next;
    
    //! RESULT:
    //* The original node now contains the next node's value,
    //* and the next node is skipped.
    //* Thus, the given node's original value is removed from the list.
};

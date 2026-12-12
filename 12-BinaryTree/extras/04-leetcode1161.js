/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxLevelSum = function (root) {
    let maxSum = -Infinity;
    let maxSumLevel = 0;

    let level = 0;
    let q = [root]

    while (q.length) {
        let size = q.length;
        let levelSum = 0;

        for (let i = 0; i < size; i++) {
            let curr = q.shift();
            levelSum = levelSum + curr.val;
            curr.left && q.push(curr.left);
            curr.right && q.push(curr.right);
        }

        level++;

        if (levelSum > maxSum) {
            maxSum = levelSum
            maxSumLevel = level
        }
    }

    return maxSumLevel;
};
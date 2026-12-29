/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {boolean}
 */
var flipEquiv = function(root1, root2) {

    // 1. Agar dono he Null hai 
    if(!root1 && !root2) return true;

    // 2. Matlab Koi ek Null hh
    if(!root1 || !root2) {
        return false;
    }

    // 3. Matlab koi bhi Null nhi hai , ab values check krenge
    if(root1.val !== root2.val) return false;

    // 4. Agr ham yha tak aaye h , to Na vo null hai or Unki values bhi equal h To ab Inke left and right element ko check krenge .. 

    // Checking Without Fliping
    let a = flipEquiv(root1.left, root2.left) && flipEquiv(root1.right, root2.right);

    // Checking With Flipping
    let b = flipEquiv(root1.left, root2.right) && flipEquiv(root1.right, root2.left);

    return a || b;
};
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[][]} descriptions
 * @return {TreeNode}
 */
var createBinaryTree = function (descriptions) {
    let n = descriptions.length;

    let nodes = new Map();
    let childSet = new Set(); // All values that have appeared as children.

    for (let i = 0; i < n; i++) {

        let parentVal = descriptions[i][0];
        let childVal = descriptions[i][1];
        let pos = descriptions[i][2];

        if (!nodes.has(parentVal)) {
            let node = new TreeNode(parentVal);
            // Updating The parent Map Kyuki New Node add hua h
            nodes.set(parentVal, node);
        }

        if(!nodes.has(childVal)) {
            let node = new TreeNode(childVal);
            // ChildNode ko bhi nodes mm dalna hoga 
            nodes.set(childVal, node);
        }

        // Iss Moment par parent or child dono exist krte h .. Ab pos kk hisab ss Link Bnana h .
        let parentNode = nodes.get(parentVal);
        let childNode = nodes.get(childVal);

        if(pos === 1) {
            parentNode.left = childNode;
        }
        else {
            parentNode.right = childNode;
        }

        // Updating ChildSet for every descriptions[i] 
        childSet.add(childVal)
    }

    // Now Returning the Root Node : The root is the only node never seen as a child
    for(const [val, node] of nodes) {
        if(!childSet.has(val)) {
            return node
        }
    }
};
/**
 * @param {string[]} word1
 * @param {string[]} word2
 * @return {boolean}
 */

//! Method 1 :-> Using Join Method But here Space Complexity is O(n + m) where n is length of word1 and m is length of word2


var arrayStringsAreEqual = function(word1, word2) {
    let a = word1.join('');
    let b = word2.join('');

    return a === b
};
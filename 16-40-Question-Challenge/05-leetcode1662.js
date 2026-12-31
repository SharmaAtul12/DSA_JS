/**
 * @param {string[]} word1
 * @param {string[]} word2
 * @return {boolean}
 */

//! Method 1 :-> Using Join Method But here Space Complexity is O(n + m) where n is length of word1 and m is length of word2

var arrayStringsAreEqual = function (word1, word2) {
  let a = word1.join("");
  let b = word2.join("");

  return a === b;
};

//! Using Iteration :-> Visualizing each word as 2D Array

var arrayStringsAreEqual = function (word1, word2) {
  let w1 = 0;
  let w2 = 0;
  let i1 = 0;
  let i2 = 0;

  while (w1 < word1.length && w2 < word2.length) {
    //* Khi Par Bhi Ek bhi word diff hua Means dono equal nhi h so return false , aage check he mt kro .
    if (word1[w1][i1] !== word2[w2][i2]) {
      return false;
    }

    //* Aage badho (same string ka agla index p jao)
    i1++;
    i2++;

    //* Means word1 ke ek string khtm ho gyi , next string p jao ..
    if (i1 === word1[w1].length) {
      i1 = 0;
      w1++;
    }

    //* Means word2 ke ek string khtm ho gyi , next string p jao ..
    if (i2 === word2[w2].length) {
      i2 = 0;
      w2++;
    }
  }

  if (w1 === word1.length && w2 === word2.length) {
    return true;
  } else {
    return false;
  }
};

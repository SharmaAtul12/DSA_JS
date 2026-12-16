//! Using sliding window technique to find the longest substring with same letters after k replacements ---> With HashMap

var characterReplacement = function (s, k) {
    let map = {};
    //! Because map  starting mm {} empty hoga , so we need to initialize the first character of the string in the map with count 1.
    //! So that vo i = 0 and j = 0 ke liye valid window ban sake, otherwise vo invalid window ban jayega.
    map[s[0]] = 1;
    let i = j = 0;
    let maxWindow = 0;

    //! Using while loop instead of for loop beacause we don't want to increment j in every iteration, we want to increment j only when the window is valid.
    while (j < s.length) {
        if (isWindowValid(map, k)) {
            maxWindow = Math.max(maxWindow, j - i + 1)
            j++;
            map[s[j]] = map[s[j]] ? ++map[s[j]] : 1
        }
        else {
            map[s[i]] = map[s[i]] - 1
            i++;
        }
    }

    return maxWindow
};

var isWindowValid = function (map, k) {
    let totalCount = 0;
    let maxCount = 0;

    //! Because There are only 26 letters in the English alphabet, we can loop through all the letters and check their counts in the map.
    for (let i = 0; i < 26; i++) {
        //! for i = 0 -> i + 65 = 65 -> String.fromCharCode(65) = A
        //! for i = 1 -> i + 65 = 66 -> String.fromCharCode(66) = B
        //! and so on...
        let char = String.fromCharCode(i + 65);

        if (map[char]) {
            totalCount = totalCount + map[char];
            maxCount = Math.max(maxCount, map[char])
        }
    }

    let finalCount = totalCount - maxCount;
    return (finalCount <= k)
}

//! Using sliding window technique to find the longest substring with same letters after k replacements ---> With Array


var characterReplacement = function (s, k) {
    //! 0 Index = A, 1 Index = B, 2 Index = C and so on... and ye sabhi fix rhenge, so we can use array instead of hashmap to store the count of each character in the window.
    let map = Array(26).fill(0)

    //! Phle Index Ka Character code nikalenge, fir usko 65 se minus karenge, taki A ka index 0 ho jaye, B ka index 1 ho jaye, C ka index 2 ho jaye and so on...
    //! Ex : s = "ABAB", s.charCodeAt(0) = 65, 65 - 65 = 0, so map[0] = 1

    map[s.charCodeAt(0) - 65] = 1;
    let i = j = 0;
    let maxWindow = 0;

    while (j < s.length) {
        if (isWindowValid(map, k)) {
            maxWindow = Math.max(maxWindow, j - i + 1)
            j++;
            ++map[s.charCodeAt(j) - 65]; //! Incrementing the count of the character at index j in the map Array
        }
        else {
            --map[s.charCodeAt(i) - 65]; //! Decrementing the count of the character at index i in the map Array
            i++;
        }
    }

    return maxWindow
};

var isWindowValid = function (map, k) {
    let totalCount = 0;
    let maxCount = 0;

    for (let i = 0; i < 26; i++) {
        totalCount = totalCount + map[i];
        maxCount = Math.max(maxCount, map[i])
    }

    let finalCount = totalCount - maxCount;
    return (finalCount <= k)
}

//! Third Type of Solution During Revision : Just More Simplified and Clean Code with HashMap

var characterReplacement = function (s, k) {
    let n = s.length;
    let map = {};
    let maxValidWindow = 0;

    let i = 0;
    for (let j = 0; j < n; j++) {
        if (map[s[j]]) {
            map[s[j]] = map[s[j]] + 1;
        }
        else {
            map[s[j]] = 1;
        }

        if (isWindowValid(map, k)) {
            maxValidWindow = Math.max(maxValidWindow, j - i + 1)
        }
        else {
            map[s[i]] = map[s[i]] - 1;
            i = i + 1;
        }
    }

    return maxValidWindow;
};

var isWindowValid = function (map, k) {
    let mapValues = Object.values(map);
    let maxCount = Math.max(...mapValues);

    let totalCount = 0;
    for (let i = 0; i < mapValues.length; i++) {
        totalCount = totalCount + mapValues[i]
    }

    if (totalCount - maxCount <= k) {
        return true
    }
    else {
        return false
    }

}

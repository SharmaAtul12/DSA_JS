/**
 * @param {string} s
 * @return {boolean}
 */
var repeatedSubstringPattern = function(s) {
    let n = s.length;

    for(let length = 1; length <= Math.floor(n/2); length++) {
        //* 1. Check is length ke substrings possible hai ya nhi . agr possible h to -> 
        if(n % length === 0) {

            //* 2.  Substring Bana li .. 
            s1 = s.substring(0, length);

            //* 3. Ab Check krenge ke Kitni bar isko concatenate krna h .. 
            let noOfConcat = Math.floor(n / s1.length);

            //* 4. Now Make the final String With Concatenation
            finalStr = s1.repeat(noOfConcat);

            //* 5. Now Check Krlo with Original String (s) 
            if(s === finalStr) {
                return true;
            }

        }
    }

    //* 6. Matlab sabhi n ke liye check hua but match nhi hua Mtlb Nhi ho payega
    return false;
};
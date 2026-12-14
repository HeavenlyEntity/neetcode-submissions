class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        let letterCounts = {};
        for (let l of s) {
            letterCounts[l] = (letterCounts[l] || 0) + 1;
        }
        for (let l of t) {
            if (!letterCounts[l]) return false;
            letterCounts[l] -= 1;
        }
        return true;
    }
}
class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let buckets = new Set();

        for (let num of nums) {
            if (buckets.has(num)) {
                return true;
            }
            buckets.add(num);
        }

        return false;
    }
}
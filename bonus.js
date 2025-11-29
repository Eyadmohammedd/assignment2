var findKthPositive = function(arr, k) {
    for (let i = 0; i < arr.length; i++) {
        const missingBefore = arr[i] - (i + 1);

        if (missingBefore >= k) {
            return k + i;
        }
    }
    return k + arr.length;
};
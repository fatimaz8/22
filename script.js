function findMax(arr) {
    var max = arr[0]; 

    for (var i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]; 
        }
    }

    return max;
}

var numbers1 = [3, 7, 2, 9, 5];
var numbers2 = [15, 22, 8, 19, 31];
var numbers3 = [-4, -1, -9, -2];

console.log("Максимум в numbers1:", findMax(numbers1));
console.log("Максимум в numbers2:", findMax(numbers2));
console.log("Максимум в numbers3:", findMax(numbers3));
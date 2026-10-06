const data = loadJSON("../DO_NOT_TOUCH/data.json"); //Don't delete this line. All your data is here. It does take a few seconds for Replit to load the data because it's so large.
//This below just shows you how to access the data. You can remove these.
console.log(data);
console.log(data.ident);
class dyanmicArray {
    array;
    n;
    size;
    constructor(array = new Array(16), n = 0, size = 16) {
        this.array = array;
        this.n = n;
        this.size = size;
    }
    increaseSize() {
        let newArray = new Array(this.size * 2);
        for (let i = 0; i < this.size; i++) {
            newArray[i] = this.array[i];
        }
        this.size *= 2;
        this.array = newArray;
        return;
    }
    decreaseSize() {
        let newSize = this.size / 2;
        let newArray = new Array(newSize);
        for (let i = 0; i < newSize; i++) {
            newArray[i] = this.array[i];
        }
        this.size = newSize;
        this.array = newArray;
        return;
    }
    push_back(item) {
        if (this.n == this.array.length) {
            this.increaseSize();
        }
        this.array[this.n++] = item;
        return;
    }
    pop() {
        if (this.n === this.size / 4) {
            this.decreaseSize();
        }
        this.n--;
        delete this.array[this.n];
        return;
    }
}
const searchInput = document.getElementById('searchAirpot');
/**use binary search to find the id of the airports. This is stored onto an array to be returned as a string
 * in the binary search, in order to ensure that we get all of the ids we use a while statement on the left and right of the array to get all adjacent ids.
 * @param s take in the input of the user
 */
// function displayAirports(s:string):any[]{
//   let left = 0;
//   let right = 78312;
//   let results = new dyanmicArray();
//   while(left < right){
//     let mid = left + (right-left)/2;
//     if(data.ident[mid] == s){
//       let x = mid-1;
//       let y = mid +1;
//       while(data.ident[x] == s){
//         results.push_back(data.ident[x]);
//         x--;
//       }
//       while(data.ident[y] == s){
//         results.push_back(data.ident[y]);
//         y--;
//       }
//     }
//     else if(){
//     }
//   }
// }
//# sourceMappingURL=index.js.map
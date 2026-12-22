//! Min Heap ->

class MinHeap {
  constructor() {
    this.heap = [];
  }

  //* Helper Functions ------------------>
  getLeftChildIndex(i) {
    return 2 * i + 1;
  }

  getRightChildIndex(i) {
    return 2 * i + 2;
  }

  getParentIndex(i) {
    return Math.floor((i - 1) / 2);
  }

  insertElement(val) {
    this.heap.push(val);

    //* Call Heapify UP with the lastIndex Kyuki hamne element he last index pp add kiya hai .
    this.heapifyUp(this.heap.length - 1);
  }

  heapifyUp(idx) {
    while (idx > 0) {
      let parentIndex = this.getParentIndex(idx);
      if (this.heap[parentIndex] > this.heap[idx]) {
        let temp = this.heap[parentIndex];
        this.heap[parentIndex] = this.heap[idx];
        this.heap[idx] = temp;

        //! Update idx
        idx = parentIndex;
      } else {
        break;
      }
    }
  }

  deleteElement() {
    if (this.heap.length < 1) return null;

    let deletedElement = this.heap[0];

    let lastIndex = this.heap.length - 1;

    //! Swapping First Node With the last Node
    [this.heap[0], this.heap[lastIndex]] = [this.heap[lastIndex], this.heap[0]];

    //! Now Delete the last Node -> Jiske sath swapping kri thi
    this.heap.pop();

    //! Then Call the HeapifyDown Method with the firstNode Index
    this.heapifyDown(0);

    return deletedElement;
  }

  heapifyDown(i) {
    let leftChildIdx = this.getLeftChildIndex(i);
    let rightChildIdx = this.getRightChildIndex(i);
    let n = this.heap.length;

    //! i matlab root ko he small man liya starting m
    let smallest = i;

    // getLeftChildIndex(i) sirf math (2*i + 1) krta h, jo hamesha ek number return krega—chahe child exist krta ho ya nhi.
    // Isliye 'leftChildIdx < n' check krna zaroori h taaki hum array ke bahar (out-of-bounds) na chale jayein aur confirm
    // ho jaye ki left child sach mein heap mein exist krta h .

    if (leftChildIdx < n && this.heap[leftChildIdx] < this.heap[smallest]) {
      smallest = leftChildIdx;
    }
    //! Agr rightchild chota h root ss to usko smallest m dal do
    if (rightChildIdx < n && this.heap[rightChildIdx] < this.heap[smallest]) {
      smallest = rightChildIdx;
    }

    //! And Agr smallest change hua h to vo i ke equal nhi hoga , joki hamne starting m mana tha
    if (smallest != i) {
      //! Swap krdo Root(i) With Smallest
      [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];

      //! Now Again Calling the HeapifyDown process For below SubTree
      this.heapifyDown(smallest);
    }
  }

  peek() {
    if (this.heap.length < 1) return null;
    return this.heap[0];
  }
}

let minHeap = new MinHeap();
minHeap.insertElement(5);
minHeap.insertElement(20);
minHeap.insertElement(4);
minHeap.insertElement(10);
minHeap.insertElement(1);
minHeap.insertElement(0);
let deletedElement1 = minHeap.deleteElement();
console.log("Deleted Element is : ", deletedElement1);
let deletedElement2 = minHeap.deleteElement();
console.log("Deleted Element is : ", deletedElement2);
console.log("Remaining heap is : ", minHeap.heap);

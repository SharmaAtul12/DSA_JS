
//! Min Heap -> 

class MinHeap {
  constructor() {
    this.heap = [5,10,20,30]
    // Or keep this this.heap = [] . It will also maintain property of heap
  }

  //* Helper Functions ------------------>
  getLeftChildIndex(i) {
    return (2 * i ) + 1
  }

  getRightChildIndex(i) {
    return (2 * i ) + 2
  }

  getParentIndex(i) {
    return Math.floor((i - 1) / 2)
  }

  insertElement(val) {
    this.heap.push(val)

    //* Call Heapify UP with the lastIndex Kyuki hamne element he last index pp add kiya hai .
    this.heapifyUp(this.heap.length - 1);
  }

  heapifyUp(idx) {
    while(idx > 0) {
      let parentIndex = this.getParentIndex(idx);
      if(this.heap[parentIndex] > this.heap[idx]) {
        let temp = this.heap[parentIndex];
        this.heap[parentIndex] = this.heap[idx];
        this.heap[idx] = temp;

        //! Update idx
        idx = parentIndex
      }
      else {
        break;
      }
    }
  }
}

let minHeap = new MinHeap();
minHeap.insertElement(1)
console.log(minHeap.heap)
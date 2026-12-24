class MaxPriorityQueue {
  constructor() {
    this.heap = [];
  }

  //* Enqueue An Item
  enqueue(value, priority) {
    this.heap.push({value, priority});
    this.heapifyUp();
  }

  //* HeapifyUp Based On the Priority 
  heapifyUp() {
    let index = this.heap.length - 1;
    while(index > 0) {
      let parentIdx = Math.floor((index - 1) / 2);
      if(this.heap[index].priority > this.heap[parentIdx].priority) {
        //* Swap Index With Parent 
        this.swap(index, parentIdx);

        //* Now Update Index , Kyuki Swapping Hui h 
        index = parentIdx
      }
      else {
        break;
      }
    }
  }

  swap(index, parentIdx) {
    [this.heap[index].priority, this.heap[parentIdx].priority] = [this.heap[parentIdx].priority, this.heap[index].priority]
  }

  //* Dequeue : Always Top Element Kyuki Uski Sabse Jyda Priority Hogi
  dequeue() {
    if(this.heap.length === 0) return null;

    const max = this.heap[0];
    const end = this.heap.pop();

    if(this.heap.length > 0) {
      this.heap[0] = end;
      this.heapifyDown()
    }

    return max;
  }

  heapifyDown() {
    let index = 0;
    let length = this.heap.length;

    while(true) {
      let leftIdx = (2 * index) + 1;
      let rightIdx = (2 * index) + 2;

      let largest = index;

      if(leftIdx < length && this.heap[leftIdx].priority > this.heap[largest].priority) {
        largest = leftIdx
      }

      if(rightIdx < length && this.heap[rightIdx].priority > this.heap[largest].priority) {
        largest = rightIdx;
      }

      if(largest != index) {
        this.swap(index, largest);
        index = largest
      }
      else {
        break;
      }
    }
  }

  front() {
    if(this.heap.length === 0) return null;
    return this.heap[0];
  }

  size() {
    return this.heap.length;
  }

  isEmpty() {
    return this.heap.length === 0;
  }
}
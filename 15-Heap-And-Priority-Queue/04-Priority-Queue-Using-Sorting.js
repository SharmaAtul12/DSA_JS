class PriorityQueue {
  constructor() {
    this.queue = [];
  }

  enqueue(value, priority) {
    this.queue.push({ value, priority });
    this.queue.sort((a, b) => b.priority - a.priority); //! Descending order (High Priority Served First)
  }

  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.queue.shift();
  }

  isEmpty() {
    return this.queue.length === 0;
  }

  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.queue[0];
  }
}

const pq = new PriorityQueue();
pq.enqueue("Fever", 1);
pq.enqueue("Accident", 5);
pq.enqueue("Cough", 3);

console.log(pq.dequeue()); // { value: 'Accident', priority: 5 }
console.log(pq.dequeue()); // { value: 'Cough', priority: 3 }
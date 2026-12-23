
let arr = [4,10,3,5,1]

function heapSort(arr) {
  let n = arr.length;

  //! Step 1. First We'll Create the MaxHeap
  for(let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapifyDown(arr, i, n)
  }

  //! Step 2. Sort the Array (And Isko > 0 KK Liye Krenge , Because when i = 0 , tab ek hi element bacha hoga , So usko swap krne ki koi jarurat nhi h)
  for(let i = n - 1; i > 0; i--) {

    //* Swap first and last node
    [arr[0], arr[i]] = [arr[i], arr[0]];

    //* Now HeapifyDown Call krenge But Arr ka size ke kam krenge
    heapifyDown(arr, 0, i)
  }

  return arr;
}

function heapifyDown(arr, i, n) {

  let leftChildIndex = (2 * i) + 1;
  let rightChildIndex = (2 * i) + 2;

  let largest = i;

  if(leftChildIndex < n && arr[leftChildIndex] > arr[largest]) {
    largest = leftChildIndex;
  }

  if(rightChildIndex < n && arr[rightChildIndex] > arr[largest]) {
    largest = rightChildIndex;
  }

  //* Mtlb Change Hua h largest
  if(largest != i) {
    //! Swap Values
    [arr[i] , arr[largest]] = [arr[largest] , arr[i]];

    //* Again Call It for it's childrens (largest m ya toh left child hoga ya right child)
    heapifyDown(arr, largest, n)
  }
}

let sortedArr = heapSort(arr);
console.log(`Sorted Array Is : ${sortedArr}`)
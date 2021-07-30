// RECURSION //

function pow(x, n) {
  let result = 1;
  while (n > 0) {
    result *= x;
    n--;
  }
  return result;
}

function powRecur(x, n) {
  return n == 0 ? 1 : x * powRecur(x, n - 1);
}

function powLog(x, n) {
  return n == 0 ? 1 : n % 2 == 0 ? powLog(x ** 2, n / 2) : x * powLog(x, n - 1);
}

let x = 3,
  n = 3;

console.log("iter, recursion, recursion with log order of growth");
console.log(pow(x, n));
console.log(powRecur(x, n));
console.log(powLog(x, n));
console.log("**********");

let company = {
  // the same object, compressed for brevity
  sales: [
    { name: "John", salary: 1000 },
    { name: "Alice", salary: 1600 },
  ],
  development: {
    sites: [
      { name: "Peter", salary: 2000 },
      { name: "Alex", salary: 1800 },
    ],
    internals: [{ name: "Jack", salary: 1300 }],
  },
};

// The function to do the job
function sumSalaries(department) {
  if (Array.isArray(department)) {
    // case (1)
    return department.reduce((prev, current) => prev + current.salary, 0); // sum the array
  } else {
    // case (2)
    let sum = 0;
    for (let subdep of Object.values(department)) {
      sum += sumSalaries(subdep); // recursively call for subdepartments, sum the results
    }
    return sum;
  }
}

console.log(sumSalaries(company)); // 7700

// LINKED LIST //
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null,
      },
    },
  },
};

// different syntax
let list2 = { value: 1 };
list2.next = { value: 2 };
list2.next.next = { value: 3 };
list2.next.next.next = { value: 4 };
list2.next.next.next.next = null;

// to split a list into multiple parts and later joined back
let secondList = list2.next.next; // {3, 4, null}
list2.next.next = null; // {1, 2, null}
list2.next.next = secondList; // join {1, 2, null} with {3, 4, null} by changing null of first list to {3, 4, null}

// To prepend (add to start of list)
//list = { value: "new item", next: list };

// To remove from middle, change next of the previous one
list.next = list.next.next; // {1,2,3,4}

// TASKS //

// Sum all numbers till the given one
let sumTo = (n) => {
  let sum = 0,
    ref = n;
  for (let i = 0; i < n; i++) {
    sum += ref;
    ref--;
  }
  return sum;
};

let sumTo_recur = (n) => {
  return n == 1 ? 1 : n + sumTo_recur(n - 1);
};

let sumTo_iter = (n) => {
  let iter = (a, b, count) => {
    return count == 1 ? a : iter(a + b, b - 1, count - 1);
  };
  return iter(n, n - 1, n);
};

let AP = (n) => {
  return (n / 2) * (2 * n + (n - 1) * -1);
};

// Calculate factorial
let fact_recur = (n) => {
  return n == 0 ? 1 : n * fact_recur(n - 1);
};

let fact_iter = (n) => {
  let iter = (a, b) => {
    return b == 0 ? a : iter(a * b, b - 1);
  };
  return iter(n, n - 1);
};

// Fibonacci numbers
let fib = (n) => {
  return n == 0 ? 0 : n == 1 ? 1 : fib(n - 1) + fib(n - 2);
};

let fib_iter = (n) => {
  let iter = (a, b, count) => {
    return count == 0 ? a : iter(a + b, a, count - 1);
  };
  return iter(0, 1, n);
};

//console.log(fib_iter(77));

// Output a single-linked list
console.log("list:");
console.log(JSON.stringify(list, null, 2));
console.log("**************");

function printListRecur(list) {
  // base case: list.next == null
  if (list == null) {
    return list;
  }
  return {
    value: list.value,
    next: printListRecur(list.next),
  };
}

console.log("printListRecur:");
console.log(JSON.stringify(printListRecur(list), null, 2));
console.log("**************");

// make list with values starting from 1 to n
function make_ordered_list(n) {
  let a = { value: n, next: null };
  let b = { value: n - 1, next: a };
  for (let i = n - 2; i > 0; i--) {
    a = b;
    b = { value: i, next: a };
  }
  return b;
}

console.log("Make list:");
console.log(JSON.stringify(make_list(10), null, 2));
console.log("**************");

// model answer:
function printListIter_2(list) {
  let tmp = list;
  while (tmp) {
    console.log(tmp.value);
    tmp = tmp.next;
  }
}
console.log("printlistIter model answer:");
printListIter_2(list);
console.log("**************");

function printList(list) {
  console.log(list.value);
  if (list.next) {
    printList(list.next);
  }
}
console.log("printListRecur model answer:");
printList(list);
console.log("**************");

// Reverse a linked list

function appendList(l1, l2) {
  if (l1 == null) {
    return l2;
  }
  return { value: l1.value, next: appendList(l1.next, l2) };
}

let list3 = { value: 5, next: { value: 6, next: { value: 7, next: null } } };

console.log("appendList");
console.log(JSON.stringify(appendList(list, list3), null, 2));
console.log("**************");

function reverseList(list) {
  if (list == null) {
    return list;
  }
  return appendList(reverseList(list.next), { value: list.value, next: null });
}

console.log("reverseList");
console.log(JSON.stringify(reverseList(list3), null, 2));
console.log("**************");

// Output a single linked-list in reverse order
// Recursion
function outputReverseRecur(list) {
  let reversed = reverseList(list);
  printList(reversed);
}

let list4 = make_ordered_list(12);

console.log("outputReverseRecur:");
outputReverseRecur(list4);
console.log("**************");

// Loop
function outputReverseIter(list) {
  let arr = [];
  while (list) {
    arr.push(list.value);
    list = list.next;
  }

  for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
  }
}

console.log("outputReverseIter");
outputReverseIter(list4);
console.log("**************");

// Model answer:
// Recursion
function printReverseList(list) {
  if (list.next) {
    printReverseList(list.next);
  }

  console.log(list.value);
}

function make_list(...args) {
  let len = args.length;
  let a = { value: args[len - 1], next: null };
  let b = { value: args[len - 2], next: a };

  for (let i = len - 3; i > 0; i--) {
    a = b;
    b = { value: args[i], next: a };
  }

  return b;
}

let my_list = make_list(0, 4, 3, 10, 29);

function print_list(list) {
  console.log(JSON.stringify(list, null, 2));
}

print_list(my_list);

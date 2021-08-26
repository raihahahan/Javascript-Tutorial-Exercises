// Set and decrease for counter

// Closure
function makeCloseCounter() {
  let count = 0;
  function counter() {
    return count++;
  }
  function set(value) {
    count = value;
  }
  function decrease() {
    count--;
  }

  return { counter, set, decrease };
}

let c = makeCloseCounter();
console.log(c.counter());
console.log(c.counter());
console.log(c.counter());
console.log(c.counter());
console.log(c.counter());
console.log(c.counter());
c.set(100);
c.decrease();

console.log(c.counter());

// Function object
function makeCounter() {
  function counter() {
    return counter.count++;
  }

  counter.count = 0;
  counter.set = (value) => {
    counter.count = value;
  };
  counter.decrease = () => {
    counter.count--;
  };

  return counter;
}

let d = makeCounter();
console.log("*************");
d();
d();
d();
d();
d();
d();
d.set(100);
d.decrease();
console.log(d.count);

// Sum with an arbitrary amount of brackets

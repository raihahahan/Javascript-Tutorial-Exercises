// Sum with closurs
function sum(a) {
  return (b) => a + b;
}

console.log(sum(2)(3));

// Filter through function
function inBetween(a, b) {
  return (item) => item >= a && item <= b;
}

function inArray([...args]) {
  return (item) => args.find((elem) => elem == item);
}

function inArray2([...args]) {
  return (item) => args.includes(item);
}

let arr = [1, 2, 3, 4, 5, 6, 7];

console.log(arr.filter(inArray2([1, 2, 10])));

// Sort by field
let users = [
  { name: "John", age: 20, surname: "Johnson" },
  { name: "Pete", age: 18, surname: "Peterson" },
  { name: "Ann", age: 19, surname: "Hathaway" },
];

function byField(fieldName) {
  switch (fieldName) {
    case "name":
      return (a, b) => (a.name > b.name ? 1 : -1);

    case "surname":
      return (a, b) => (a.surname > b.surname ? 1 : -1);

    case "age":
      return (a, b) => (a.age > b.age ? 1 : -1);

    default:
      break;
  }
}

function byField2(fieldName) {
  return (a, b) => (a[fieldName] > b[fieldName] ? 1 : -1);
}

users.sort(byField("age"));
//console.log(users);

// Army of functions
function makeArmy() {
  let shooters = [];

  function shooter(num) {
    return function () {
      console.log(num);
    };
  }

  let i = 0;
  while (i < 10) {
    shooters.push(shooter(i));
    i++;
  }

  return shooters;
}

var army = makeArmy();
console.log("****************");

// all shooters show 10 instead of their numbers 0, 1, 2, 3...
army[0](); // 10 from the shooter number 0
army[1](); // 10 from the shooter number 1
army[2](); // 10 ...and so on.
army[3]();

(function () {
  console.log("IIFE");
})();

console.log("Hello");

global.console.log("Hello");

// make current user information global
global.currentUser = {
  name: "John",
};

function printNumbers(from, to) {
  let intervalId = setInterval(() => {
    console.log(from++);
    if (from > to) clearInterval(intervalId);
  }, 1000);

  return;
}

printNumbers(1, 10);

// [Running] node "xxx\javascipt.info tasks\Advanced Functions\scheduling.js"
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9
// 10

// [Done] exited with code=0 in 10.198 seconds

function printNumbers_1(from, to) {
  let timerId = setTimeout(function func() {
    console.log(from++);
    if (from > to) {
      clearTimeout(timerId);
      return;
    }
    setTimeout(func, 1000);
  }, 1000);
}

printNumbers_1(1, 6);

// [Running] node "xxx\javascipt.info tasks\Advanced Functions\scheduling.js"
// 1
// 2
// 3
// 4
// 5
// 6

// [Done] exited with code=0 in 6.243 seconds

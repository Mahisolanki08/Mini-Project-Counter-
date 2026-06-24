let count = 0
let display = document.getElementById("count")

function increment() {
  count++;
  display.innerHTML = count;
}

function decrement() {
  if (count > 0) {
    count -- ;
    display.innerHTML = count;
  }
}

function reset() {
  count = 0;
  display.innerHTML = count;
}
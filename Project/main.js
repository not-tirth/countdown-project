let time = 0;
let timer = document.getElementById("timer");

let interval = setInterval(() => {
  time++;
  timer.innerText = time;
}, 1000);

setTimeout(() => {
  clearInterval(interval);
  timer.innerText = "Time out";
}, 10000);

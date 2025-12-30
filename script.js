// let btn = document.querySelector("button");
// let text = document.querySelector("div");

// btn.addEventListener("click", () => {
//   let xhl = new XMLHttpRequest();
//   xhl.open("GET", "./kia.txt", true);
//   xhl.onload = function () {
//     if (this.status == 200) {
//       text.innerHTML = this.responseText;
//     }
//   };
//   xhl.send();
// });

let div = document.querySelector("div");
let btn = document.querySelector('button')

btn.addEventListener('click',clock);

function clock() {
  let d = new Date();
  let hour = d.getHours();
  let min = d.getMinutes();
  let sec = d.getSeconds();

  let p = "AM";
  if (hour > 12) {
    hour -= 12;
    p = "PM";
  }
  if (hour < 10) {
    hour = "0" + hour;
  }
  if (min < 12) {
    min = "0" + min;
  }
  if (sec < 12) {
   sec = "0" +sec;
  }
  let dd = `${hour} : ${min} : ${sec}  ${p}`;
  div.textContent = dd;

  setTimeout("clock()", 1000);
}



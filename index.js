let input = document.getElementById("textinput");
let btn = document.getElementById("btn");
let list = document.getElementById("list");
btn.addEventListener("click", function () {
  let text = input.value;
  if (text === "") {
    return;
  }
  let item = document.createElement("li");

  if (/[\u0600-\u06FF]/.test(text)) {
    item.classList.add("rtl");
  }
  let check = document.createElement("input");

  check.type = "checkbox";

  let span = document.createElement("span");
  span.dir = "auto";
  span.textContent = text;

  let delbtn = document.createElement("button");
  delbtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';

  check.addEventListener("change", function () {
    span.classList.toggle("done");
  });

  delbtn.addEventListener("click", function () {
    item.remove("");
  });
  item.appendChild(check);
  item.appendChild(span);
  item.appendChild(delbtn);
  list.appendChild(item);

  input.value = "";
});
input.addEventListener("keydown", function (e) {
  if (e.key == "Enter") {
    btn.click();
  }
});



function add() {
  let text = document.getElementById("text").value;
  if (text == "") return;

  let li = document.createElement("li");
  li.innerHTML = text + " <span onclick='this.parentNode.remove()'>×</span>";

  document.getElementById("ul").append(li);
  document.getElementById("text").value = "";
}




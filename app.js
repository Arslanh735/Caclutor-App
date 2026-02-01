
function addValue(value) {
  var display = document.getElementById("display");
  if (display.value == "0") {
    display.value = value
  } else {
    display.value += value;
  }

}

function calculate() {
  var display = document.getElementById("display");
  var ans = eval(display.value);
  display.value = ans
}

function clearAll() {
  display.value = "0"
}

function deleteOne() {
display.value = display.value.slice(0, -1);
    if (display.value === "") {
        display.value = "0";
    }
}
const display = document.getElementById("display");
const btns = document.querySelectorAll("button");

let input = "";

for (let exp of btns) {
  exp.addEventListener("click", () => {
    const value = exp.textContent;

    if (value === "AC") {
      input = "";
      display.textContent = "0";
    } 
    else if (value === "DE") {
      input = input.slice(0, -1);
      display.textContent = input || "0";
    } 
    else if (value === "=") {
      try {
        input = eval(input).toString(); 
        display.textContent = input;
      } catch {
        display.textContent = "Error";
        input = "";
      }
    } 
    else {
      input += value;
      display.textContent = input;
    }
  });
}
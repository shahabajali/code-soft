// Wait for the DOM to load

  const display = document.querySelector(".display");
  const buttons = document.querySelectorAll(".buttons button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.textContent;

      switch (value) {
        case "AC":
          display.value = "";
          break;
        case "DE":
          display.value = display.value.slice(0, -1);
          break;
        case "=":
          try {
            display.value = eval(display.value);
          } catch {
            display.value = "Error";
          }
          break;
        default:
          display.value += value;
      }
    });
  });

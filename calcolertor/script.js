document.addEventListener("DOMContentLoaded", () => {
  const btns = document.querySelectorAll("span");
  const result = document.getElementById("result");

  btns.forEach((el) => {
    el.addEventListener("click", function () {
      let value = el.textContent;

      if (value === "=") {
        try {
          result.textContent = eval(result.textContent);
        } catch {
          result.textContent = "Error";
        }
      } else {
        result.textContent += value;
      }
    });
  });
});

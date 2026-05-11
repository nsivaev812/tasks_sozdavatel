const form = document.getElementById("form__main");
const inputs = form.querySelectorAll("input");

function validateInput(input) {
  const reg = input.dataset.reg;
  if (!reg) return true;
  const pattern = new RegExp(reg);
  return pattern.test(input.value);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let allValid = true;
  inputs.forEach((input) => {
    const valid = validateInput(input);
    if (valid) input.style.borderColor = "green";
    else input.style.borderColor = "red";

    if (!valid) allValid = false;
  }); 
  if (allValid) form.submit();
});

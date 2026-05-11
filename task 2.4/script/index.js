document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form__main");
  const inputs = Array.from(form.querySelectorAll("input"));
  const undoBtn = document.getElementById("btn__undo");
  const lastActions = [];

  const getFormState = () => {
    return inputs.map((input) => input.value);
  };

  let currentState = getFormState();

  form.addEventListener("input", () => {
    lastActions.push(currentState);
    currentState = getFormState();
    undoBtn.disabled = lastActions.length === 0;
  });

  undoBtn.addEventListener("click", () => {
    if (lastActions.length > 0) {
      const previousState = lastActions.pop();

      inputs.forEach((input, index) => {
        input.value = previousState[index];
      });

      currentState = previousState;
      undoBtn.disabled = lastActions.length === 0;
    }
  });
});

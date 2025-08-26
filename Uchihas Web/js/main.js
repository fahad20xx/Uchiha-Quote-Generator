document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".form-inline");
  const inputs = form.querySelectorAll("input");
  const buttons = form.querySelectorAll("button");

  const resetButton = buttons[0];
  const remakeButton = buttons[1];

  const output = document.createElement("div");
  output.classList.add("quote-output");
  output.style.marginTop = "20px";
  form.appendChild(output);

  const quotes = [
    (a, b) => `${a} once told ${b}, "When you give up, your dreams and everything else—they're gone."`,
    (a, b) => `"In this world, wherever there is light, there are also shadows." – ${a}, speaking to ${b}`,
    (a, b) => `${b} looked at ${a} and said, "I won't run away anymore... I won't go back on my word... that's my nindō!"`,
    (a, b) => `"A person grows up when he's able to overcome hardships." - ${a} to ${b}`,
    (a, b) => `"Those who break the rules are scum, but those who abandon their friends are worse than scum." - ${a}, remembering what ${b} once said`,
    (a, b) => `"Power is not will. It is the phenomenon of physically making things happen." – ${a} to ${b}`,
    (a, b) => `${a} once said to ${b}, "A smile is the best way to get away with trouble even if it’s a fake one."`
  ];

  remakeButton.addEventListener("click", function (e) {
    e.preventDefault();
    const char1 = inputs[0].value.trim();
    const char2 = inputs[1].value.trim();

    if (!char1 || !char2) {
      output.textContent = "Please enter both names.";
      return;
    }

    
    const randomQuoteFn = quotes[Math.floor(Math.random() * quotes.length)];
   
    output.textContent = randomQuoteFn(char1, char2);
  });

  resetButton.addEventListener("click", function (e) {
    e.preventDefault();
    inputs[0].value = "";
    inputs[1].value = "";
    output.textContent = "";
  });
});

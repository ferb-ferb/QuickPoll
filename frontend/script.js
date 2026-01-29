const button = document.getElementById("ping");
const output = document.getElementById("output");

button.onclick = async () => {
  output.textContent = "Sending request...";

  const response = await fetch("http://localhost:3001/");
  const text = await response.text();

  output.textContent = text;
};

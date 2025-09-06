// Navegación SPA simple
document.querySelectorAll("a[data-view]").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const view = link.getAttribute("data-view");
    document.querySelectorAll(".view").forEach(sec => sec.classList.remove("active"));
    document.getElementById(view).classList.add("active");
  });
});

// Calculadora IMC
document.getElementById("formIMC").addEventListener("submit", e => {
  e.preventDefault();
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const imc = peso / (altura * altura);
  let estado = "";
  if (imc < 18.5) estado = "Bajo peso";
  else if (imc < 25) estado = "Normal";
  else if (imc < 30) estado = "Sobrepeso";
  else estado = "Obesidad";

  document.getElementById("resultado").innerText = `Tu IMC es ${imc.toFixed(2)} (${estado})`;
});

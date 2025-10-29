const prompt = require("prompt-sync")({ sigint: true });

const baseURL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies/eur.json";
const fecha = prompt("Ingrese una fecha (YYYY-MM-DD): ");
const url = baseURL.replace(/@\d{4}-\d{2}-\d{2}/, `@${fecha}`);

fetch(url)
  .then(res => res.json())
  .then(data => {
    console.log(`💱 Cotización EUR/ARS (${fecha}): ${data.eur.ars}`);
  })
  .catch(err => console.error("Error:", err.message));

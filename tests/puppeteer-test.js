const path = require("path");
const assert = require("assert");
const puppeteer = require("puppeteer");

const indexPath = path.resolve(__dirname, "..", "index.html");
const employeesPath = path.resolve(__dirname, "..", "employees.json");

// Pauza simpla intre actiuni pentru a astepta randarea UI-ului.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Extrage toate randurile din tabel ca matrice de texte.
async function getTableRows(page) {
  return page.$$eval("#resultsBody tr", (rows) =>
    rows.map((row) => Array.from(row.querySelectorAll("td")).map((cell) => cell.textContent))
  );
}

async function run() {
  // Pornim browserul headless si deschidem pagina locala.
  const browser = await puppeteer.launch({
    headless: true
  });

  const page = await browser.newPage();
  await page.goto(`file://${indexPath}`, { waitUntil: "domcontentloaded" });

  // Verificam ca dropdown-ul de pozitii are mai mult de o optiune.
  const positionOptions = await page.$$eval("#positionSelect option", (opts) =>
    opts.map((opt) => opt.textContent.trim())
  );
  assert(positionOptions.length > 1, "Expected multiple positions in dropdown");

  // Cautam "jac" si asteptam randarea rezultatelor.
  await page.type("#nameQuery", "jac");
  await page.click("button[type=submit]");
  await delay(200);

  let rows = await getTableRows(page);
  assert(rows.length >= 2, "Expected results for 'jac'");

  // Resetam filtrele pentru a reveni la lista completa.
  await page.click("#resetBtn");
  await delay(200);

  const fileInput = await page.$("#fileInput");
  // Incarcam fisierul JSON si verificam mesajul de succes.
  await fileInput.uploadFile(employeesPath);
  await delay(300);

  const statusText = await page.$eval("#uploadStatus", (el) => el.textContent.trim());
  assert(statusText.includes("success") || statusText.includes("succes"), "Expected upload success message");

  // Resetam din nou pentru a ne asigura ca avem toate datele.
  await page.click("#resetBtn");
  await delay(200);

  // Confirmam ca dupa reset exista randuri in tabel.
  rows = await getTableRows(page);
  assert(rows.length > 0, "Expected rows after reset");

  // Inchidem browserul si afisam mesajul de succes.
  await browser.close();
  console.log("Puppeteer test passed.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});

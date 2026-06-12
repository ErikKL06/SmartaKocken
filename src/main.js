import {
  exists,
  mkdir,
  readDir,
  create,
  remove,
  BaseDirectory,
} from "@tauri-apps/plugin-fs";
import { appDataDir } from "@tauri-apps/api/path";
import { readTextFile } from "@tauri-apps/plugin-fs";

const receptListaElement = document.getElementById("receptLista");
document.getElementById("skapaReceptBtn").addEventListener("click", skapaTom);
document.getElementById("sparaKnapp").addEventListener("click", skapaRecept);
document.getElementById("raderaRecept").addEventListener("click", async () => {
  await remove(
    `recept/${document.getElementById("receptTitelMiddle").textContent}`,
    { baseDir: BaseDirectory.AppData },
  );
  loadRecept();
});
loadRecept();

async function loadRecept() {
  const receptExists = await exists("recept", {
    baseDir: BaseDirectory.AppData,
  });
  if (!receptExists) {
    await mkdir("recept", { baseDir: BaseDirectory.AppData });
    console.log("Skapade mappen 'recept' i AppData.");
  }
  const receptLista = await readDir("recept", {
    baseDir: BaseDirectory.AppData,
  });
  receptListaElement.innerHTML = "";

  receptLista.forEach((entry) => {
    const nyttRecept = document.createElement("li");
    nyttRecept.textContent = entry.name;
    nyttRecept.addEventListener("click", (event) => {
      clearHighlight();
      nyttRecept.style.backgroundColor = "rgb(60, 71, 86)";
      visaRecept(event.target.textContent);
    });
    receptListaElement.appendChild(nyttRecept);
  });
}
function clearHighlight() {
  const items = document.querySelectorAll("li");
  items.forEach((li) => {
    li.style.backgroundColor = ""; // tar bort inline-style
  });
}

async function skapaRecept() {
  const receptNamn = document.getElementById("receptTitelMiddle").textContent;
  const receptText = document.getElementById("receptText").textContent;
  const file = await create(`recept/${receptNamn}`, {
    baseDir: BaseDirectory.AppData,
  });

  await file.write(new TextEncoder().encode(receptText));
  await file.close();
  skapaTom();
  loadRecept();
}
function skapaTom() {
  document.getElementById("receptTitelMiddle").textContent = "Rubrik";
  document.getElementById("receptText").textContent = "Recept grejer";
}
async function visaRecept(namn) {
  const innehall = await readTextFile(`recept/${namn}`, {
    baseDir: BaseDirectory.AppData,
  });
  document.getElementById("receptText").textContent = innehall;
  document.getElementById("receptTitelMiddle").textContent = namn;
}

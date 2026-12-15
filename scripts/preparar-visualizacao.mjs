import { readFile, writeFile } from "node:fs/promises";

const source = await readFile(new URL("../index.html", import.meta.url), "utf8");
const localPage = source
  .replaceAll("%BASE_URL%", "./")
  .replace('href="/styles.css"', 'href="./styles.css"')
  .replace('<script type="module" src="/src/main.jsx"></script>', '<script defer src="./site.js"></script>');
await writeFile(new URL("../visualizar/index.html", import.meta.url), localPage);

const fs = require("fs");
const path = require("path");

const directoryPath = "./src/iconComponents"; // Укажи здесь нужную директорию

function renameTsxFilesToJs(dir) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      renameTsxFilesToJs(fullPath); // рекурсивно
    } else if (path.extname(file) === ".tsx") {
      const newPath = path.join(dir, path.basename(file, ".tsx") + ".js");
      fs.renameSync(fullPath, newPath);
      console.log(`Renamed: ${fullPath} → ${newPath}`);
    }
  });
}

renameTsxFilesToJs(directoryPath);

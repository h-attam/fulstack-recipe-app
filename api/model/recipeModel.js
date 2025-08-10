import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// __dirname'i ESM'de oluşturmak için
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// JSON dosyasının bulunduğu konuma göre tam yolu oluştur
const filePath = path.join(__dirname, "../data.json");

// JSON dosyasının içeriğini okur ve JS objesi olarak döner
export const readRecipes = () => {
  try {
    const text = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(text);
  } catch (error) {
    console.error("readRecipes Hatası:", error);
    return []; // hata durumunda boş dizi döndür
  }
};

// Parametre olarak aldığı veriyi JSON dosyasına yazar
export const writeRecipes = (data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("writeRecipes Hatası:", error);
    return false;
  }
};

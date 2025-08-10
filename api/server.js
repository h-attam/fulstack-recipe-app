import express from "express";
import cors from "cors";
import recipeRouter from "./routes/recipeRoutes.js";

//express kurulumu
const app = express();
const port = 4004;

//cors hatalarını önleyen middleware(otomatik header ekler)
app.use(cors());

//body deki json verilerini çeviren
app.use(express.json());

//tarifler için crud operasyonlarını gerekleştireceğimiz endpointleri tanımla
app.use(recipeRouter);
//dinlenilecek portu belirle
app.listen(port, () => {
  console.log(`Server ${port} portunda çalışmaya başladı`);
});

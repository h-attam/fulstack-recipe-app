import express from "express";
import {
  createRecipe,
  deleteRecipe,
  getAllRecipes,
  getRecipe,
  updateRecipe,
} from "../controllers/recipeController.js";
import controlId from "../middleware/controlId.js";

const router = express.Router();

// Tüm tarifleri listele ve yeni tarif oluştur
router.route("/api/v1/recipes").get(getAllRecipes).post(createRecipe);

// Belirli bir tarifin detayını getir, sil veya güncelle
router
  .route("/api/v1/recipes/:id") // Burada :id parametresi için mutlaka '/' olmalı
  .get(controlId, getRecipe)
  .delete(controlId, deleteRecipe)
  .patch(controlId, updateRecipe);

export default router;

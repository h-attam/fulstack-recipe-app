import { readRecipes, writeRecipes } from "../model/recipeModel.js";
import crypto from "crypto";
import isValid from "./utils/isInValid.js";

// JSON dosyasındaki tarifleri oku
const data = readRecipes();

/**
 * Tüm tarifleri listele
 */
export const getAllRecipes = (req, res) => {
  try {
    let recipes = [...data];

    // Arama parametresi (küçük harf)
    const search = (req.query?.search || "").toLowerCase();

    // Filtreleme
    if (search) {
      recipes = recipes.filter((recipe) =>
        recipe.recipeName.toLowerCase().includes(search)
      );
    }

    // Sıralama
    if (req.query.order) {
      recipes.sort((a, b) =>
        req.query.order === "asc"
          ? a.recipeTime - b.recipeTime
          : b.recipeTime - a.recipeTime
      );
    }

    res.status(200).json({
      status: "success",
      results: recipes.length,
      recipes,
    });
  } catch (err) {
    console.error("Tüm tarifler getirilirken hata:", err);
    res.status(500).json({ message: "Sunucu hatası", error: err.message });
  }
};

/**
 * Yeni tarif oluştur
 */
export const createRecipe = (req, res) => {
  try {
    let newRecipe = req.body;

    // Veri bütünlüğünü kontrol et
    if (isValid(newRecipe)) {
      return res
        .status(400)
        .json({ message: "Lütfen bütün verileri tanımlayın" });
    }

    // id ve rastgele foto ekle
    newRecipe = {
      ...newRecipe,
      id: crypto.randomUUID(),
      photo: `https://picsum.photos/seed/${crypto.randomUUID()}/500/500`,
    };

    // Listeye ekle ve kaydet
    data.push(newRecipe);
    writeRecipes(data);

    res
      .status(201)
      .json({ message: "Yeni tarif oluşturuldu", recipe: newRecipe });
  } catch (err) {
    console.error("Tarif oluşturulurken hata:", err);
    res.status(500).json({ message: "Sunucu hatası", error: err.message });
  }
};

/**
 * Tek tarif getir
 */
export const getRecipe = (req, res) => {
  try {
    res
      .status(200)
      .json({ message: "Aradığınız tarif bulundu", found: req.foundRecipe });
  } catch (err) {
    console.error("Tarif getirilirken hata:", err);
    res.status(500).json({ message: "Sunucu hatası", error: err.message });
  }
};

/**
 * Tarif sil
 */
export const deleteRecipe = (req, res) => {
  try {
    const index = data.findIndex((i) => i.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: "Tarif bulunamadı" });
    }

    data.splice(index, 1);
    writeRecipes(data);

    res.status(204).json({});
  } catch (err) {
    console.error("Tarif silinirken hata:", err);
    res.status(500).json({ message: "Sunucu hatası", error: err.message });
  }
};

/**
 * Tarif güncelle
 */
export const updateRecipe = (req, res) => {
  try {
    const updatedRecipe = { ...req.foundRecipe, ...req.body };
    const index = data.findIndex((i) => i.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: "Tarif bulunamadı" });
    }

    data.splice(index, 1, updatedRecipe);
    writeRecipes(data);

    res.status(200).json({
      message: "Tarif başarıyla güncellendi",
      recipe: updatedRecipe,
    });
  } catch (err) {
    console.error("Tarif güncellenirken hata:", err);
    res.status(500).json({ message: "Sunucu hatası", error: err.message });
  }
};

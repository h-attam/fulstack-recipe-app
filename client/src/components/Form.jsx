import React, { useState } from "react";
import Select from "react-select/creatable";
import { Link } from "react-router-dom";

const Form = ({ isLoading, onSubmit, initialData }) => {
  const [ingredients, setIngredients] = useState(
    initialData?.ingredients || []
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    let newRecipe = Object.fromEntries(formData.entries());

    newRecipe.instructions = newRecipe.instructions
      ? newRecipe.instructions.split(",")
      : [];

    newRecipe.ingredients = ingredients;

    onSubmit(newRecipe);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="my-5 flex flex-col gap-7 max-w-[550px] mx-auto"
    >
      <Field label="Başlık">
        <input
          type="text"
          name="recipeName"
          className="input"
          required
          defaultValue={initialData?.recipeName || ""}
        />
      </Field>
      <Field label="Kategori">
        <input
          type="text"
          name="category"
          className="input"
          required
          defaultValue={initialData?.category || ""}
        />
      </Field>
      <Field label="Süre">
        <input
          type="number"
          name="recipeTime"
          className="input"
          required
          defaultValue={initialData?.recipeTime || ""}
        />
      </Field>
      <Field label="Malzemeler">
        <Select
          isMulti
          onChange={(options) =>
            setIngredients(options.map((opt) => opt.value))
          }
          value={ingredients.map((ing) => ({ label: ing, value: ing }))}
          required
        />
      </Field>
      <Field label="Tarif Adımları ( , ile ayırın)">
        <textarea
          name="instructions"
          className="input min-h-[80px] max-h-[300px]"
          required
          defaultValue={initialData?.instructions?.join(",") || ""}
        />
      </Field>
      <Field label="Sunum Önerisi">
        <textarea
          name="servingSuggestion"
          className="input min-h-[80px] max-h-[300px]"
          defaultValue={initialData?.servingSuggestion || ""}
        />
      </Field>
      <div className="flex justify-end gap-4">
        <Link to="/" className="bg-gray-400 btn hover:bg-gray-500">
          Geri
        </Link>
        <button
          disabled={isLoading}
          className="bg-red-400 btn hover:bg-red-500"
        >
          {initialData ? "Güncelle" : "Oluştur"}
        </button>
      </div>
    </form>
  );
};

const Field = ({ children, label }) => (
  <div className="flex flex-col gap-1">
    <label className="font-semibold">{label}</label>
    {children}
  </div>
);

export default Form;

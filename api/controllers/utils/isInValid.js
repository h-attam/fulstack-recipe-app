const reqFields = [
  "recipeName",
  "category",
  "recipeTime",
  "servingSuggestion",
  "ingredients",
  "instructions",
];

//nesnedeki deüişkenlerin en az biri bile eksikse true
//hepsi tamamsa false döndürür
const isInValid = (data) => {
  return reqFields.some((field) => !data[field]);
};

export default isInValid;

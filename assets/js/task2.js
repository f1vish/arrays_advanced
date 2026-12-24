const products = [
  { id: 1, name: "Молоко", price: 25, quantity: 14, category: "Молочні продукти" },
  { id: 2, name: "Хліб", price: 12, quantity: 100, category: "Хлібобулочні вироби" },
  { id: 3, name: "Яйця", price: 20, quantity: 12, category: "Птахоферма" },
  { id: 4, name: "Масло", price: 35, quantity: 31, category: "Молочні продукти" },
  { id: 5, name: "Цукор", price: 15, quantity: 44, category: "Кондитерські вироби" },
  { id: 6, name: "Картопля", price: 10, quantity: 50, category: "Овочі та фрукти" },
  { id: 7, name: "Помідори", price: 30, quantity: 71, category: "Овочі та фрукти" },
  { id: 8, name: "Індичка", price: 40, quantity: 10, category: "М'ясо та м'ясні вироби" },
  { id: 9, name: "Яловичина", price: 25, quantity: 120, category: "М'ясо та м'ясні вироби" },
  { id: 10, name: "Макарони", price: 18, quantity: 140, category: "Макаронні вироби" },
  { id: 11, name: "Сир", price: 50, quantity: 19, category: "Молочні продукти" },
  { id: 12, name: "Печиво", price: 22, quantity: 56, category: "Кондитерські вироби" },
  { id: 13, name: "Куряче філе", price: 40, quantity: 12, category: "М'ясо та м'ясні вироби" },
  { id: 14, name: "Банани", price: 18, quantity: 63, category: "Овочі та фрукти" },
  { id: 15, name: "Свинина", price: 60, quantity: 3, category: "М'ясо та м'ясні вироби" },
  { id: 16, name: "Чай чорний", price: 30, quantity: 5, category: "Чай та кава" },
  { id: 17, name: "Кава", price: 50, quantity: 8, category: "Чай та кава" },
  { id: 18, name: "Сода", price: 8, quantity: 2, category: "Безалкогольні напої" },
  { id: 19, name: "Сметана", price: 25, quantity: 18, category: "Молочні продукти" },
  { id: 20, name: "Яблука", price: 20, quantity: 88, category: "Овочі та фрукти" },
];


const getTotalQuantity = (items, categoryName) => {
  const filtered = items.filter((item) => item.category === categoryName);
  return filtered.reduce((sum, item) => sum + item.quantity, 0);
};

const getTotalCost = (items, categoryName) => {
  const filtered = items.filter((item) => item.category === categoryName);
  return filtered.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

const sortByQuantityDesc = (items) => [...items].sort((a, b) => b.quantity - a.quantity);

const findCheapestAndMostExpensive = (items) => {
  const sortedByPrice = [...items].sort((a, b) => a.price - b.price);
  return {
    cheapest: sortedByPrice[0],
    mostExpensive: sortedByPrice[sortedByPrice.length - 1],
  };
};

const getAveragePrice = (items, categoryName) => {
  const filtered = items.filter((item) => item.category === categoryName);
  const totalPrice = filtered.reduce((sum, item) => sum + item.price, 0);
  return totalPrice / filtered.length;
};





const CATEGORIES = {
  fruitsVeg: "Овочі та фрукти",
  dairy: "Молочні продукти",
  meat: "М'ясо та м'ясні вироби",
};

console.log(
  `Загальна кількість (${CATEGORIES.fruitsVeg}):`,
  getTotalQuantity(products, CATEGORIES.fruitsVeg)
);

console.log(
  `Загальна вартість (${CATEGORIES.dairy}):`,
  getTotalCost(products, CATEGORIES.dairy)
);

console.log("Відсортовані за зменшенням кількості:", sortByQuantityDesc(products));

const priceExtremes = findCheapestAndMostExpensive(products);
console.log("Найдешевший продукт:", priceExtremes.cheapest);
console.log("Найдорожчий продукт:", priceExtremes.mostExpensive);

console.log(
  `Середня ціна(${CATEGORIES.meat}):`,
  getAveragePrice(products, CATEGORIES.meat)
);



// -------------------------------
// Крок 1. Типи товарів
// -------------------------------

// Базовий тип продукту
export type BaseProduct = {
  id: number;
  name: string;
  price: number;
  description?: string;
  inStock?: boolean;
};

// Специфічний тип — електроніка
export type Electronics = BaseProduct & {
  category: "electronics";
  warrantyMonths: number;
  brand: string;
};

// Специфічний тип — одяг
export type Clothing = BaseProduct & {
  category: "clothing";
  size: string;
  material: string;
};

// Специфічний тип — книги
export type Book = BaseProduct & {
  category: "book";
  author: string;
  pages: number;
};


// -------------------------------
// Крок 2. Функції пошуку та фільтрації
// -------------------------------

/**
 * Пошук товару за id
 * Використовує generic T, який розширює BaseProduct
 */
export const findProduct = <T extends BaseProduct>(
  products: T[],
  id: number
): T | undefined => {
  if (!Array.isArray(products)) return undefined;
  return products.find((p) => p.id === id);
};

/**
 * Фільтрація продуктів за максимальною ціною
 */
export const filterByPrice = <T extends BaseProduct>(
  products: T[],
  maxPrice: number
): T[] => {
  if (!Array.isArray(products)) return [];
  return products.filter((p) => p.price <= maxPrice);
};


// -------------------------------
// Крок 3. Кошик
// -------------------------------

export type CartItem<T> = {
  product: T;
  quantity: number;
};

/**
 * Додавання товару в кошик
 */
export const addToCart = <T extends BaseProduct>(
  cart: CartItem<T>[],
  product: T | undefined,
  quantity: number
): CartItem<T>[] => {
  if (!product) return cart;

  const existing = cart.find((c) => c.product.id === product.id);

  if (existing) {
    existing.quantity += quantity;
    return [...cart];
  }

  return [...cart, { product, quantity }];
};

/**
 * Підрахунок загальної вартості
 */
export const calculateTotal = <T extends BaseProduct>(
  cart: CartItem<T>[]
): number => {
  return cart.reduce((sum, item) => {
    return sum + item.product.price * item.quantity;
  }, 0);
};


// -------------------------------
// Крок 4. Тестові дані та демонстрація роботи
// -------------------------------

// Електроніка
const electronics: Electronics[] = [
  {
    id: 1,
    name: "Телефон",
    price: 10000,
    category: "electronics",
    warrantyMonths: 12,
    brand: "Samsung",
    inStock: true,
  },
  {
    id: 2,
    name: "Ноутбук",
    price: 35000,
    category: "electronics",
    warrantyMonths: 24,
    brand: "HP",
    inStock: true,
  },
];

// Одяг
const clothes: Clothing[] = [
  {
    id: 10,
    name: "Куртка",
    price: 2500,
    category: "clothing",
    size: "L",
    material: "Leather",
  },
];

// Книги
const books: Book[] = [
  {
    id: 20,
    name: "Clean Code",
    price: 800,
    category: "book",
    author: "Robert C. Martin",
    pages: 464,
  },
];


// -------------------------------
// Перевірка роботи всіх функцій
// -------------------------------

// Пошук електроніки
const phone = findProduct<Electronics>(electronics, 1);

// Створення кошика
let cart: CartItem<Electronics | Clothing | Book>[] = [];

// Додаємо знайдений товар
cart = addToCart(cart, phone, 1);

// Додаємо книгу
const book = findProduct(books, 20);
cart = addToCart(cart, book, 2);

// Обчислюємо вартість кошика
const total = calculateTotal(cart);

console.log("Знайдено товар:", phone);
console.log("Кошик:", cart);
console.log("Загальна сума:", total);

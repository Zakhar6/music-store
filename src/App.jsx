import { useState, useEffect } from "react";

function App() {
const [products, setProducts] = useState(() => {
  const savedProducts = localStorage.getItem("products");

  return savedProducts
    ? JSON.parse(savedProducts)
    : [
        {
          id: 1,
          name: "Yamaha F310",
          category: "Струнні інструменти",
          price: 8500,
          discount: 10,
          stock: 12,
          description: "Акустична гітара для початківців.",
          image: "/yamaha-f310.jpg.jpg",
        },
        {
          id: 2,
          name: "Casio CT-S300",
          category: "Клавішні інструменти",
          price: 12000,
          discount: 5,
          stock: 8,
          description: "Компактний електронний синтезатор.",
          image: "/casio-cts300.jpg.jpg",
        },
        {
          id: 3,
          name: "Yamaha YFL-222",
          category: "Духові інструменти",
          price: 15500,
          discount: 15,
          stock: 6,
          description: "Якісна флейта для навчання та виступів.",
          image: "/yamaha-yfl222.jpg.jpg",
        },
        {
          id: 4,
          name: "Pearl Roadshow",
          category: "Ударні інструменти",
          price: 22000,
          discount: 20,
          stock: 3,
          description: "Повний комплект ударної установки.",
          image: "/pearl-roadshow.jpg.jpg",
        },
        {
          id: 5,
          name: "Гітарний ремінь",
          category: "Аксесуари",
          price: 450,
          discount: 0,
          stock: 25,
          description: "Міцний ремінь для гітари.",
          image: "/guitar-strap.jpg.jpg",
        },
      ];
});

  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Усі");

  useEffect(() => {
  localStorage.setItem(
    "products",
    JSON.stringify(products)
  );
}, [products]);

  const sortByPrice = () => {
  const sortedProducts = [...products].sort(
    (a, b) => a.price - b.price
  );

  setProducts(sortedProducts);
};

  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  const clearCart = () => {
    setCartCount(0);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const editProduct = (id) => {
    const editedName = prompt("Введіть нову назву товару:");

    if (!editedName) return;

    setProducts(
      products.map((product) =>
        product.id === id
          ? { ...product, name: editedName }
          : product
      )
    );
  };

  const addProduct = () => {
    if (!newName || !newCategory || !newPrice) {
      alert("Заповніть усі поля!");
      return;
    }

    if (newName.length < 3) {
  alert("Назва товару повинна містити мінімум 3 символи!");
  return;
}

if (Number(newPrice) <= 0) {
  alert("Ціна повинна бути більшою за 0!");
  return;
}

    const newProduct = {
      id: Date.now(),
      name: newName,
      category: newCategory,
      price: Number(newPrice),
      discount: 0,
      stock: 1,
    };

    setProducts([...products, newProduct]);

    setNewName("");
    setNewCategory("");
    setNewPrice("");
  };

const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "Усі" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🎸 Онлайн-магазин музичних інструментів</h1>

      <h2>🛒 Кошик: {cartCount} товарів</h2>

      <button
        onClick={clearCart}
        style={{
          marginBottom: "20px",
          padding: "10px",
        }}
      >
        Очистити кошик
      </button>

      <h2>➕ Додати товар</h2>

      <input
        type="text"
        placeholder="Назва"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Категорія"
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
        style={{ marginLeft: "10px" }}
      />

      <input
        type="number"
        placeholder="Ціна"
        value={newPrice}
        onChange={(e) => setNewPrice(e.target.value)}
        style={{ marginLeft: "10px" }}
      />

      <button
        onClick={addProduct}
        style={{ marginLeft: "10px" }}
      >
        Додати
      </button>

      <h2 style={{ marginTop: "30px" }}>🔍 Пошук товарів</h2>

      <input
        type="text"
        placeholder="Введіть назву товару..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px",
        }}
      />

      <select
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
  style={{
    marginLeft: "10px",
    padding: "10px",
  }}
>
  <option>Усі</option>
  <option>Струнні інструменти</option>
  <option>Клавішні інструменти</option>
  <option>Духові інструменти</option>
  <option>Ударні інструменти</option>
  <option>Аксесуари</option>
</select>

<h2>📊 Сортування товарів</h2>

<button
  onClick={sortByPrice}
  style={{
    marginBottom: "20px",
    padding: "10px",
  }}
>
  Сортувати за ціною
</button>

      <h2>Каталог товарів</h2>

      {filteredProducts.map((product) => (
<div
  key={product.id}
  style={{
    border: "1px solid #666",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "15px",
    backgroundColor: "#2b2b2b",
    boxShadow: "0 8px 25px rgba(0,0,0,0.6)",
    maxWidth: "850px",
  }}
>
         <img
  src={product.image}
  alt={product.name}
  style={{
    width: "250px",
    height: "250px",
    objectFit: "cover",
    borderRadius: "15px",
    marginBottom: "15px",
    border: "3px solid #4f46e5",
  }}
/>

<h3
  style={{
    color: "#facc15",
    fontSize: "32px",
    marginTop: "10px",
  }}
>
  {product.name}
</h3>

          <p>Категорія: {product.category}</p>

          <p
  style={{
    color: "#22c55e",
    fontWeight: "bold",
    fontSize: "22px",
  }}
>
  Ціна: {product.price} грн
</p>

          <p>Знижка: {product.discount}%</p>

          <p>Кількість на складі: {product.stock} шт.</p>

          <p>Опис: {product.description}</p>

          <button onClick={addToCart}>
            Додати в кошик
          </button>

          <button
            onClick={() => editProduct(product.id)}
            style={{
              marginLeft: "10px",
            }}
          >
            Редагувати
          </button>

          <button
            onClick={() => deleteProduct(product.id)}
            style={{
              marginLeft: "10px",
            }}
          >
            Видалити
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
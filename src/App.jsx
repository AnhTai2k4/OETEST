import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import data from '../data/db.json'

function App() {

  const { stores } = data;
  const [selectedStore, setSelectedStore] = useState(1); //Set id store được chọn
  const currentStore = stores.find((store) => store.id === selectedStore); // Set current store được chọnchọn
  const [sortBy, setSortBy] = useState("name_asc");
  const [filter, setFilter] = useState(false);
  const [selectedTopping, setSelectedTopping] = useState([]);

  const sortedProducts = currentStore.products.sort((a, b) => {
    switch (sortBy) {
      case "name_asc":
        return a.name.localeCompare(b.name);
      case "name_desc":
        return b.name.localeCompare(a.name);
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      default:
        return a.id - b.id;
    }
  })

  const handleToppingChange = (e) => {
    const toppingValue = e.target.value;
    const isChecked = e.target.checked;

    if (isChecked) {
      setSelectedTopping((prev) => [...prev, toppingValue]);
    } else {
      setSelectedTopping((prev) => prev.filter((item) => item !== toppingValue));
    }
  };

  const filteredProducts = sortedProducts.filter((product) => {
    if (selectedTopping.length === 0) return true;

    return selectedTopping.every((topping) => product.toppings.includes(topping));
    
  });
  console.log("filteredProducts: ", filteredProducts);
  return (
    <>
      <div className="container">
        {/* side bar */}
        <div className="side-bar">
          <h1>Milk Tea Store</h1>

          {/* store items */}
          <div className="store__container">
            {stores.map((store) => {
              return (
                <>
                  {selectedStore === store.id ? <div className="store__item selected" onClick={() => setSelectedStore(store.id)}>
                    <h3>{store.name}</h3>
                  </div> :
                    <>
                      <div className="store__item" onClick={() => setSelectedStore(store.id)}>
                        <h3>{store.name}</h3>
                      </div>
                    </>}
                </>
              )
            })}
          </div>

        </div>

        {/* main content */}
        <div className="main-content">
          <h1 className="store__title">{currentStore.name} Menu</h1>

          <div className='controll__container'>
            <div className="filter__container" onClick={() => setFilter(!filter)}>Filter</div>

            <div className="sort__container">
              <label className="sort__label">Sort By</label>
              <select className="sort__select" onChange={(e) => setSortBy(e.target.value)}>
                <option value="name_asc">Name (Asc)</option>
                <option value="name_desc">Name (Desc)</option>
                <option value="price_asc">Price (Asc)</option>
                <option value="price_desc">Price (Desc)</option>
              </select>
            </div>
          </div>

          {filter && (
            <div className="filter__content">
              <p>Toppings:</p>
              <div className="filter__checkbox-container">
                <div className="filter__checkbox-container">
                  <div className="filter__checkbox">
                    <input type="checkbox" value="Milk Foam" onChange={handleToppingChange} />
                    <p>Milk Foam</p>
                  </div>
                  <div className="filter__checkbox">
                    <input type="checkbox" value="White Pearl" onChange={handleToppingChange} />
                    <p>White Pearl</p>
                  </div>
                  <div className="filter__checkbox">
                    <input type="checkbox" value="Pearl" onChange={handleToppingChange} />
                    <p>Pearl</p>
                  </div>
                  <div className="filter__checkbox">
                    <input type="checkbox" value="Aloe" onChange={handleToppingChange} />
                    <p>Aloe</p>
                  </div>
                </div>
              </div>

            </div>
          )}
          <div className="product__container">
            {filteredProducts.map((product, index) => {
              return (
                <div className="product__card">
                  <p>{index + 1}</p>
                  <p>{product.name}</p>
                  <hr style={{ width: "100%", border: "1px solid #2f305a" }} />
                  <p>Toppings:</p>
                  <p>{product.toppings.join(", ")}</p>

                  <p style={{ alignSelf: "flex-end", marginTop: "auto" }}>${product.price}</p>

                </div>
              )
            })}
          </div>

        </div>
      </div>
    </>
  )
}

export default App

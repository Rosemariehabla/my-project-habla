import React, { useState } from "react";
import "./App.css";


const rooms = [
  {
    id: "conference",
    name: "Conference Room",
    capacity: 15,
    price: 1500,
    image: "https://tse1.mm.bing.net/th/id/OIP.bgqBVNCDrK-v319vr4XZ1QHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: "auditorium",
    name: "Auditorium Hall",
    capacity: 200,
    price: 5500,
    image: "https://th.bing.com/th/id/OIP.LkJm5S9L5bY7QaXZK45FaQHaFj?w=237&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3https://i.pinimg.com/originals/a4/71/1c/a4711cd57ebedd9a2cac84fd180f33a3.jpg"
  },
  {
    id: "presentation",
    name: "Presentation Room",
    capacity: 50,
    price: 2500,
    image: "https://th.bing.com/th/id/OIP.EGIUXWR0cIN5U7t4ozQbbQHaFj?w=237&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    id: "large",
    name: "Large Meeting Room",
    capacity: 100,
    price: 1000,
    image: "https://th.bing.com/th/id/OIP.fFCEDoGZDqbHXzaHAtjk6AHaEJ?w=292&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    id: "small",
    name: "Small Meeting Room",
    capacity: 10,
    price: 500,
    image: "https://th.bing.com/th/id/OIP.DG4oaxiGLr0lINYSwQWZ7wHaFj?w=222&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  }
];
const addons = [
  {
    id: "projector",
    name: "Projector",
    price: 100,
    image: "https://5.imimg.com/data5/SELLER/Default/2021/11/AA/ZS/LK/70638936/projectors-1000x1000.jpg"
  },
  {
    id: "speaker",
    name: "Speaker",
    price: 45,
    image: "https://th.bing.com/th/id/OIP.I6aDz8PH84H2sYB6Euq9tgHaEC?w=273&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    id: "microphone",
    name: "Microphone",
    price: 30,
    image: "https://th.bing.com/th/id/OIP.NJOwYsxwWkX-Hk-fqW0QkQHaEK?w=271&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    id: "whiteboard",
    name: "Whiteboard",
    price: 80,
    image: "https://th.bing.com/th/id/OIP.Y4nALt9mpMaHVQMa_t_JCAHaID?w=180&h=196&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  }
];

const meals = [
  { id: "breakfast", name: "Breakfast", price: 10 },
  { id: "lunch", name: "Lunch", price: 15 },
  { id: "dinner", name: "Dinner", price: 20 }
];

function App() {
  const [page, setPage] = useState("landing");
  const [roomSelection, setRoomSelection] = useState({});
  const [addonSelection, setAddonSelection] = useState({});
  const [mealSelection, setMealSelection] = useState({});
  const [numPeople, setNumPeople] = useState(1);
  const [showModal, setShowModal] = useState(false);
  

  const updateCount = (setFunc, id, delta) => {
    setFunc((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) + delta, 0)
    }));
  };
  const roomTotal = rooms.reduce(
  (sum, room) => sum + (roomSelection[room.id] || 0) * room.price,
  0
);
const addonTotal = addons.reduce(
  (sum, item) => sum + (addonSelection[item.id] || 0) * item.price,
  0
);
const mealTotal = meals.reduce(
  (sum, meal) => mealSelection[meal.id] ? sum + numPeople * meal.price : sum,
  0
);
  const toggleMeal = (id) => {
    setMealSelection((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

 const roomSubtotal = rooms.reduce((sum, room) => sum + (roomSelection[room.id] || 0) * room.price, 0);
const addonSubtotal = addons.reduce((sum, item) => sum + (addonSelection[item.id] || 0) * item.price, 0);
const mealSubtotal = meals.reduce((sum, meal) => mealSelection[meal.id] ? sum + numPeople * meal.price : sum, 0);
const calculateTotal = () => roomSubtotal + addonSubtotal + mealSubtotal;

  if (page === "landing") {
    return (
      <div className="landing-container">
        <div className="landing-content">
          <h1>Conference Expense Planner</h1>
          <p>Plan your next major event with us!</p>
         <button className="btn-start" onClick={() => setPage("venue")}>Get Started</button>
        </div>
        <div className="landing-description">
          <h2>Welcome to BudgetEase Solutions</h2>
          <p>
            Your trusted partner in simplifying budget management and financial solutions.
            We empower individuals and businesses to take control of their finances and achieve their goals with ease.
            Whether you're a small business owner or a busy professional, we offer tailored solutions to streamline your budgeting process.
          </p>
        </div>
      </div>
    );
  }
 return (
  <div className="app-container">
    {/*  Header with Navigation */}
    <header className="header-nav">
      <h2 className="logo" onClick={() => setPage("landing")}>
        Conference Expense Planner
      </h2>
      <nav className="nav-links">
        <button onClick={() => setPage("venue")}>Venue</button>
        <button onClick={() => setPage("addons")}>Add-ons</button>
        <button onClick={() => setPage("meals")}>Meals</button>
        <button onClick={() => setShowModal(true)}>Show Details</button>
      </nav>
    </header>

    {/*  Venue Section */}
    {page === "venue" && (
      <section className="room-section">
        <h3 className="section-title">Venue Room Selection</h3>
        <div className="room-grid">
          {rooms.map((room) => (
            <div key={room.id} className="room-card">
              <img
                src={room.image}
                alt={room.name}
                className="card-image"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/150x100?text=Image+Unavailable";
                }}
              />
              <div className="card-info">
                <strong>{room.name}</strong><br />
                Capacity: {room.capacity}<br />
                Price: ${room.price}<br />
                <div className="quantity-controls">
                  <button onClick={() => updateCount(setRoomSelection, room.id, 1)}>+</button>
                  <span>{roomSelection[room.id] || 0}</span>
                  <button onClick={() => updateCount(setRoomSelection, room.id, -1)}>-</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {roomTotal > 0 && (
          <div className="room-subtotal-box">
            <h4>Venue Room Subtotal</h4>
            <p>${roomTotal}</p>
          </div>
        )}
      </section>
    )}

    {/* Add-ons Section */}
    {page === "addons" && (
      <section className="addon-section">
        <h3 className="section-title">Add-ons</h3>
        <div className="addon-grid">
          {addons.map((item) => (
            <div key={item.id} className="addon-card">
              <img
                src={item.image}
                alt={item.name}
                className="card-image"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/150x100?text=Image+Unavailable";
                }}
              />
              <div className="card-info">
                <strong>{item.name}</strong><br />
                Price: ${item.price}<br />
                <div className="quantity-controls">
                  <button onClick={() => updateCount(setAddonSelection, item.id, 1)}>+</button>
                  <span>{addonSelection[item.id] || 0}</span>
                  <button onClick={() => updateCount(setAddonSelection, item.id, -1)}>-</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {addonTotal > 0 && (
          <div className="addon-subtotal-box">
            <h4>Add-ons Subtotal</h4>
            <p>${addonTotal}</p>
          </div>
        )}
      </section>
    )}

    {/*  Meals Section */}
    {page === "meals" && (
      <section className="meal-section">
        <h3 className="section-title">Meal Selection</h3>
        <label>
          Number of People:
          <input
            type="number"
            value={numPeople}
            min={1}
            onChange={(e) => setNumPeople(parseInt(e.target.value))}
          />
        </label>
        <div className="meal-grid">
          {meals.map((meal) => (
            <div key={meal.id} className="meal-card">
              <div className="card-info">
                <label>
                  <input
                    type="checkbox"
                    checked={mealSelection[meal.id] || false}
                    onChange={() => toggleMeal(meal.id)}
                  />
                  {meal.name} (${meal.price} per person)
                </label>
              </div>
            </div>
          ))}
        </div>
        {mealTotal > 0 && (
          <div className="meal-subtotal-box">
            <h4>Meals Subtotal</h4>
            <p>${mealTotal}</p>
          </div>
        )}
      </section>
    )}

    {/*  Modal Summary */}
    {showModal && (
      <div className="modal-overlay" onClick={() => setShowModal(false)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <h3>Summary</h3>
          <table className="summary-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Unit Cost</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => roomSelection[room.id] > 0 && (
                <tr key={room.id}>
                  <td>{room.name}</td>
                  <td>${room.price}</td>
                  <td>{roomSelection[room.id]}</td>
                  <td>${roomSelection[room.id] * room.price}</td>
                </tr>
              ))}
              {addons.map((item) => addonSelection[item.id] > 0 && (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>{addonSelection[item.id]}</td>
                  <td>${addonSelection[item.id] * item.price}</td>
                </tr>
              ))}
              {meals.map((meal) => mealSelection[meal.id] && (
                <tr key={meal.id}>
                  <td>{meal.name}</td>
                  <td>${meal.price}</td>
                  <td>{numPeople}</td>
                  <td>${numPeople * meal.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h4>Total Cost: ${calculateTotal()}</h4>
          <button onClick={() => setShowModal(false)}>Close</button>
        </div>
      </div>
    )}

    {/* Footer */}
    <footer className="footer">
      <p>&copy; 2024 Conference Expense Planner. All rights reserved.</p>
    </footer>
  </div>
);
}

export default App;

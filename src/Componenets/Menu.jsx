import React, { useState } from "react";
import CardEx from "./CardEx";

let btnGrp = {
  height: "75px",
  width: "200px",
  borderRadius: "35px",
  fontSize: "36px",
  cursor: "pointer",
  margin: "10px",
  color: "brown",
  backgroundColor: "beige",
  fontWeight: "lighter",
  border: "1px solid brown",
};

let inpLabel = {
  fontSize: "20px",
  color: "brown",
  fontSize: "30px",
  fontWeight: "bolder",
};
let inpGrp = {
  height: "60px",
  width: "100%",
  outline: "none",
  border: "1px solid brown",
  fontSize: "32px",
  borderRadius: "10px",
};
export default function Menu() {
  let [dishes, setDishes] = useState([]);
  useState(() => {
    try {
      async function fetchData() {
        let res = await fetch(
          "https://foods-two-iota.vercel.app/api/foods?utm_source=chatgpt.com",
        );
        let data = await res.json();
        console.log(data);
        setDishes(data);
      }
      fetchData();
    } catch (err) {
      console.log(err);
    }
  }, []);
  return (
    <div>
      <div style={{ backgroundColor: "wheat", padding: "100px" }}>
        <p style={{ color: "orange", fontSize: "40px" }}>CURATED CRAVINGS</p>
        <p style={{ fontSize: "100px" }}>Food Menu</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <div
            style={{
              height: "150px",
              width: "33%",
              backgroundColor: "whitesmoke",
              padding: "20px",
            }}
          >
            <h1 style={{ fontSize: "48px", color: "orange" }}>
              {dishes.length}
            </h1>
            <h1>Total Dishes</h1>
          </div>
          <div
            style={{
              height: "150px",
              width: "33%",
              backgroundColor: "whitesmoke",
              padding: "20px",
            }}
          >
            <h1 style={{ fontSize: "48px", color: "orange" }}>8</h1>
            <h1>Categories</h1>
          </div>
          <div
            style={{
              height: "150px",
              width: "33%",
              backgroundColor: "whitesmoke",
              padding: "20px",
            }}
          >
            {" "}
            <h1 style={{ fontSize: "48px", color: "orange" }}>9</h1>
            <h1>ChefPicks</h1>
          </div>
        </div>
        <div
          style={{
            height: "300px",
            backgroundColor: "whitesmoke",
            marginTop: "20px",
          }}
        >
          <div>
            <button style={btnGrp}>All</button>
            <button style={btnGrp}>Chinese</button>
            <button style={btnGrp}>Dessert</button>
            <button style={btnGrp}>Drink</button>
            <button style={btnGrp}>Mexican</button>
            <button style={btnGrp}>Pasta</button>
            <button style={btnGrp}>Sandwich</button>
            <button style={btnGrp}>Snacks</button>
            <button style={btnGrp}>Wrap</button>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "20px",
            }}
          >
            {/* input fiels */}
            <div>
              <label htmlFor="" style={inpLabel}>
                search
              </label>{" "}
              <br />{" "}
              <input
                type="text"
                name=""
                id=""
                style={inpGrp}
                placeholder="Search for Pasta ,dessert,etc..."
              />
            </div>
            <div>
              <label htmlFor="" style={inpLabel}>
                Sort By
              </label>{" "}
              <br />{" "}
              <select name="" id="" style={inpGrp}>
                <option value="">Chef's Pick first </option>
                <option value="">Price Low to High </option>
                <option value="">Price High to Low</option>
                <option value="">Name A to Z</option>
              </select>
            </div>
            <div>
              <label htmlFor="" style={inpLabel}>
                Max Price:400
              </label>{" "}
              <br />{" "}
              <input
                type="range"
                name=""
                id=""
                style={inpGrp}
                max={400}
                min={100}
              />
            </div>
            <div>
              {" "}
              <input
                type="checkbox"
                name=""
                id=""
                style={{ ...inpGrp, fontSize: "10px" }}
              />
              <label htmlFor="" style={inpLabel}>
                Chef Picks Only
              </label>{" "}
              <br />
            </div>
            <div>
              {" "}
              <button style={btnGrp}> Reset</button>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {dishes.map((cv, i) => {
            return (
              <CardEx
                name={cv.name}
                category={cv.category}
                imag={cv.image}
                price={cv.price}
                des={cv.description}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

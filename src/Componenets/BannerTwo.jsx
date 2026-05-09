import React from "react";
let btnGrp = {
  height: "75px",
  width: "200px",
  borderRadius: "35px",
  fontSize: "28px",
  cursor: "pointer",
  margin: "10px",
  color: "black",
  backgroundColor: "beige",
  fontWeight: "bolder",
  border: "1px solid brown",
};
export default function BannerTwo() {
  return (
    <div>
      <div
        style={{
          height: "auto",
          backgroundColor: "wheat",
          padding: "150px",
          display: "flex",
        }}
      >
        <div style={{ height: "500px", width: "45%" }}>
          {" "}
          <img
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=82"
            alt=""
          />
        </div>
        <div style={{ height: "500px", width: "45%", padding: "100px" }}>
          <h1 style={{ fontSize: "50px", textTransform: "uppercase" }}>
            Made to browse beautifully
          </h1>
          <h1 style={{ fontSize: "85px" }}>
            Fresh choices, clear details, quick decisions.
          </h1>
          <p style={{ fontSize: "40px" }}>
            We build every plate around sunny produce, toasted spices, slow
            sauces, and the kind of comfort food that still feels fresh. Come
            for the warm kitchen energy, stay for the next bite.
          </p>
          <button style={btnGrp}>Fresh prep</button>
          <button style={btnGrp}>Chef picks</button>
          <button style={btnGrp}>Small batch</button>
          <button style={btnGrp}>Cafe classics</button>
        </div>
      </div>
    </div>
  );
}

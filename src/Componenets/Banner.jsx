import React from "react";
import "./bannerimage.avif";
let btnGrp = {
  height: "150px",
  width: "300px",
  borderRadius: "20px",
  fontSize: "36px",
  cursor: "pointer",
  padding:'10px'
};

export default function Banner() {
  return (
    <div>
      <div
        style={{
          padding: "100px 100px",
          backgroundColor: "black",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552960226-639240203497?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            textTransform: "uppercase",
            color: "orange",
          }}
        >
          Fresh menu, live from the kitchen
        </h1>

        <h1 style={{ fontSize: "250px", color: "whitesmoke" }}>
          Sunbite <br /> Kitchen
        </h1>
        <h1
          style={{
            fontSize: "40px",
            textTransform: "capitalize",
            color: "whitesmoke",
          }}
        >
          Warm pastas, bright drinks, crisp snacks, and <br />desserts made for 
          sunny lunches, late cravings, and easy table talk.
        </h1>
        <div style={{ padding: "20px" }}>
          <button
            style={{
              ...btnGrp,
              margin: "0px",
              height: "75px",
              color: "whitesmoke",
              backgroundColor: "orange",
            }}
          >
            Explore More
          </button>
          <button style={{ ...btnGrp, margin: "30px", height: "75px" }}>
            Book a Table
          </button>
        </div>
      </div>
    </div>
  );
}

import React from "react";
let btnGrp = {
  height: "75px",
  width: "150px",
  borderRadius: "35px",
  fontSize: "36px",
  cursor: "pointer",
};

export default function NavBar() {
  return (
    <div style={{ position: "sticky", top: 0 }}>
      <div
        style={{
          display: "flex ",
          height: "150px",
          width: "100%",
          backgroundColor: "orange",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <div>
          <h1 style={{fontSize:"60px"}}>SunBite</h1>
        </div>
        <div
          style={{
            display: "flex ",
            justifyContent: "space-around",
            alignItems: "center",
            width: "500px",
          }}
        >
          <div>
            <h1>Menu</h1>{" "}
          </div>
          <div>
            <h1>About</h1>
          </div>
          <div>
            <h1>Contact</h1>
          </div>
        </div>
        <div>
          <button style={btnGrp}> Dark</button>
        </div>
      </div>
    </div>
  );
}

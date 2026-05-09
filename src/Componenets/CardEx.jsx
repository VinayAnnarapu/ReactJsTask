import React from "react";

export default function CardEx(props) {
  return (
    <div>
      <div
        style={{
          height: "800px",
          width: "550px",
          backgroundColor: "whitesmoke",
          margin: "10px",
          borderRadius: "20px",
        }}
      >
        <img src={props.imag} alt="" style={{ height: "60%", width: "100%" ,borderRadius:'20px'}} />
        <div style={{ padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h1 style={{textTransform:'uppercase'}}>{props.category}</h1>
            <h1 style={{ color: "orange" }}> ${props.price}</h1>
          </div>
          <h1 style={{ fontSize: "36px" ,textTransform:'uppercase' }}>{props.name}</h1>
          <p style={{fontSize:'30px'}}>{props.des}</p>
        </div>
      </div>
    </div>
  );
}

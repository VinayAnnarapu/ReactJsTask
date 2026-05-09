import React from "react";
let inpLabel = {
  fontSize: "20px",
  color: "brown",
  fontSize: "30px",
  fontWeight: "bolder",
  marginTop:'20px'
};
let inpGrp = {
  height: "60px",
  width: "100%",
  outline: "none",
  border: "1px solid brown",
  fontSize: "32px",
  borderRadius: "10px",
};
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

export default function NewsLetter() {
  return (
    <div>
      <div
        style={{
          height: "800px",
          backgroundColor: "wheat",
          padding: "150px",
          display: "flex",
          marginTop: "10px",
          justifyContent: "space-around",
        }}
      >
        <div>
          <h1>PLAN YOUR NEXT BITE</h1>
          <h1 style={{ fontSize: "120px" }}>Contact us</h1>
          <p style={{ fontSize: "35px" }}>
            Tell us what you are craving, reserve a table, or ask about a custom{" "}
            <br />
            order. We will keep something warm ready for you.
          </p>
          <p style={{ fontSize: "35px", color: "orange" }}>+91 98765 43210</p>
          <p style={{ fontSize: "35px", color: "orange" }}>
            hello@sunbite.example
          </p>
          <p style={{ fontSize: "35px" }}>Open daily, 10:00 AM to 11:00 PM</p>
        </div>

        <div
          style={{
            height: "100%",
            width: "40%",
            backgroundColor: "white",
            boxShadow: "2px 2px 10px 5px orange",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "20px",
              flexDirection: "column",
              padding: "50px",
              gap:'30px'
            }}
          >
            {/* input fiels */}
            <div>
              <label htmlFor="" style={inpLabel}>
                Name
              </label>{" "}
              <br />{" "}
              <input
                type="text"
                name=""
                id=""
                style={inpGrp}
                placeholder="Your Name"
              />
            </div>
            <div>
              <label htmlFor="" style={inpLabel}>
                Email
              </label>{" "}
              <br />{" "}
              <input
                type="text"
                name=""
                id=""
                style={inpGrp}
                placeholder="You @gmail.com"
              />
            </div>

            <div>
              <label htmlFor="" style={inpLabel}>
                Message
              </label>{" "}
              <br />
              <textarea
                name=""
                id=""
                style={{ ...inpLabel, height: "100px", width: "100%" }}
                placeholder="Tell me us about Your order"
              ></textarea>
            </div>
            <div>
              {" "}
              <button style={{...btnGrp,width:'100%',backgroundColor:'orange',borderRadius:'20px'}}> Send Message</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

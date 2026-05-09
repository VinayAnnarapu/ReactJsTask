import React from "react";
import NavBar from "./Componenets/NavBar";
import Banner from "./Componenets/Banner";
import Menu from "./Componenets/Menu";
import BannerTwo from "./Componenets/BannerTwo";
import NewsLetter from "./Componenets/NewsLetter";


export default function App() {
  return (
    <div style={{backgroundColor:'whitesmoke'}}>
      <NavBar />
      <Banner />
      <Menu />
      <BannerTwo/>
      <NewsLetter/>
    </div>
  );
}

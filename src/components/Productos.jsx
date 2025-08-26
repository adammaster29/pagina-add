import React from 'react';

import { motion } from "framer-motion";
import servicios  from "../servicio.json"
import { useState } from "react";
import Carousel from './Carousel';



const Productos = () => {

  const [servicio,setServicio] = useState(servicios)
      console.log(servicio);
  return (
         <div >
            <h1 style={{textAlign:"center"}}>Productos</h1>
            <Carousel/>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          height:"100%",
          display: "flex",
          gap:"px",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          borderRadius: "12px"
        }}
      >
       <div className="contenedor-cards">
  {servicio.map((service) => (
    <div className="padre-card" key={service.id}>
      <img src={service.img} alt="no hay img" />
      <p>{service.descripcion}</p>
    </div>
  ))}
</div>

      </motion.div>
    </div>
    );
};



export default Productos;
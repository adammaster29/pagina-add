import React, { useState, useEffect } from "react";

const images = [
  "img/image-1.png",
  "img/image-3.png",
  "img/image-2.png"
  
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  // Cambiar de imagen automáticamente cada 3 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval); // limpiar
  }, []);

  return (
    <div className="carousel">
  {images.map((img, index) => (
    <img
      key={index}
      src={img}
      className={`slide ${index === current ? "active" : ""}`}
      alt="banner"
    />
  ))}

      {/* Botones opcionales */}
      <div className="buttons">
        <button onClick={() => setCurrent((current - 1 + images.length) % images.length)}>◀</button>
        <button onClick={() => setCurrent((current + 1) % images.length)}>▶</button>
      </div>
    </div>
  );
}

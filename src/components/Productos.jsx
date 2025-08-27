
import { motion } from "framer-motion";
import Producto from "../Productos.json";
import Carousel from './Carousel';
import { useState } from "react";

const Productos = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 4 ; // cantidad por página

  // Calcular productos a mostrar
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = Producto.slice(indexOfFirst, indexOfLast);

  // Número total de páginas
  const totalPages = Math.ceil(Producto.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Productos</h1>
      <Carousel />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          borderRadius: "12px",
        }}
      >
        <div className="contenedor-cards">
          {currentProducts.map((service) => (
            <div className="padre-card" key={service.id}>
              <img src={service.img} alt="no hay img" />
              <p>{service.descripcion}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Paginación */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          ◀
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          ▶
        </button>
      </div>
    </div>
  );
};

export default Productos;

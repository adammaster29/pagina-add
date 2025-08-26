
;
import React from 'react';

const Perfil = () => {
    return (
        <section className="padre-perfil animate__animated animate__backInRight">
            <div className="contenedor-tech">
                <h1 className="titulo">Servicios Tech</h1>
                <h2 className="subtitulo">Proveedores de servicios tecnológicos</h2>
                <p className="descripcion">
                    Ofrecemos soluciones digitales y soporte especializado para ayudarte a aprovechar al máximo la tecnología en tus proyectos.
                </p>
            </div>
            <img 
                className="img-perfil" 
                src="img/perfil2.png" 
                alt="Ilustración de perfil tecnológico representando servicios IT"  
            />
        </section>
    );
};

export default Perfil;

// import React from 'react';

// const Navbar = () => {
//     return (
//         <div className='animate__animated animate__backInLeft  padre-nav'>
//             <img  className='img-logo'
//                 src="img/logo.png" 
//                 alt=" error logo  de la empresa no visible." 
//             />
//             <div className="contenedor-nav">
//                 <a href="">Servicios</a>
//                 <a href="">Acerca de</a>
//                 <a href="">Contactos</a>
//             </div>
//         </div>
//     );
// };

// export default Navbar;

import React from 'react';

const Navbar = () => {
    return (
        <nav className='animate__animated animate__backInLeft padre-nav'>
            <img  
                className='img-logo'
                src="img/logo.png" 
                alt="Logo de la empresa"
            />
            <div className="contenedor-nav">
                <a href="#servicios">Servicios</a>
                <a href="#acerca">Acerca de</a>
                <a href="#contactos">Contactos</a>
            </div>
        </nav>
    );
};

export default Navbar;

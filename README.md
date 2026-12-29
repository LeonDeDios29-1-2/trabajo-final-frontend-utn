## Descripción

# Trabajo Práctico Final para la UTN - Fullstack, Front-End

# OBJETIVOS

Crear una web con los siguientes requisitos para poder entregar en la fecha estipudala (28/10/2026).

Desarrollar una aplicación web utilizando React que consuma una API gratuita y permita gestionar información mediante operaciones CRUD (crear, leer, modificar y eliminar).

El proyecto deberá contar con navegación entre diferentes páginas, componentes reutilizables y una interfaz intuitiva.



# Arquitectura del Proyecto 

naturavia/
├── public/
├── assets/
│   │   └── img/
│   │   └── emulador-de-redes/
├── src/
│   ├── router/
│   │   └── App.jsx
│   ├── components/
│   │   ├── ApiCards.jsx
│   │   ├── ApiWhater.jsx
│   │   ├── ContactSend.jsx
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx
│   │   ├── Layout.jsx
│   │   ├── Login.jsx
│   │   └── NavbarHeader.jsx
│   ├── views/
│   │   ├── Home.jsx
│   │   ├── Place.jsx
│   │   ├── Experience.jsx
│   │   ├── Advisors.jsx
│   │   ├── AboutUs.jsx
│   │   └── Contact.jsx
│   ├── styles/
│   │   └── index.css
│   ├── data/
│   │   └── placesData.js
│   ├── hooks/
│   │   ├── UsePages
│   │   └── UseWather
│   └── main.jsx
├── index.html
├── package.json
└── README.md

# Desarrollo

Decidí reutilizar el proyecto de trabajo Intermedio Github=[https://github.com/LeonDeDios29-1-2/trabajo-practico-intermedio], URL=[https://naturavia.vercel.app/] para emigrarlo a [React], así podía mas concentrarme en el código de [React] y no tanto en [HTML]. En algunos códigos se utilizó mucho Codex para poder logra que funcione la API que había elegido. Me sirbió de mucho aprendizaje complejo y darme cuenta que falta muchas cosas por aprender.

# Tecnología usada

* HTML: Para la emulación de las redes, tanto como PC y Celular
* CSS: Para darle estilos visuales a la web en Escritorio y en Celular.
* React: Maquetado de [HTML], codigo de [JavaScript]
* API: se utilizó la API de [https://open-meteo.com/] para obtener el clima en tiempo real para las imágenes de la Galería (Gallery).
* ChatGPT: para consultas, soluciones, y armado de imágenes.
* Github: para documentar el código [https://github.com/LeonDeDios29-1-2/trabajo-final-frontend-utn]
* Vercel.com: Para alojar la Web. [https://naturavia.vercel.app/]

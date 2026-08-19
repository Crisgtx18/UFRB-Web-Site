# Portal Web Institucional - UFRB (Universidade Federal do Recôncavo da Bahia)

Este proyecto consiste en un portal web estático y adaptativo para la **Universidade Federal do Recôncavo da Bahia (UFRB)**. Proporciona a los usuarios e interesados información institucional sobre la universidad, su oferta académica, servicios para la comunidad estudiantil y un sistema interactivo de registro e inscripción.

---

## 🚀 Características Principales

* **Barra de navegación flotante y adaptativa:** Menú de navegación fijo en la parte superior con estados activos dinámicos para facilitar la usabilidad.
* **Información Institucional detallada:** Presentación de la historia de la universidad, su misión socioeconómica, la oferta de pregrado y posgrado (Maestrías y Doctorados) y detalles de sus 7 centros de enseñanza distribuidos en 6 municipios.
* **Catálogo de Servicios:** Tarjetas interactivas con información de la Biblioteca Digital, Portal del Estudiante/Moodle, Becas, Laboratorios, Movilidad Internacional y Restaurante Universitario.
* **Formulario de Inscripción con Validación:** 
  * Validación de campos obligatorios en el cliente (Nombre, Apellido, CPF, Edad y Correo).
  * Mensaje de alerta dinámico cuando falta información.
  * **Generación de comprobantes:** Exportación automática de un archivo de texto plano (`.txt`) con el resumen de la inscripción al presionar el botón de envío.
* **Diseño Responsive (Adaptativo):** Ajuste de maquetación mediante *CSS Grid* y *Flexbox* para óptima visualización en pantallas móviles y de escritorio.

---

## 📁 Estructura del Proyecto

```text
.
├── main.html       # Página de bienvenida, banner principal y acceso directo
├── info.html       # Historia, estructura multicampus, oferta académica e ingreso
├── services.html   # Listado detallado de servicios universitarios
├── forum.html      # Formulario interactivo de registro de inscripción
├── style.css       # Estilos globales, diseño responsive y temas de la interfaz
└── script.js      # Lógica de validación de campos y generación de comprobantes .txt

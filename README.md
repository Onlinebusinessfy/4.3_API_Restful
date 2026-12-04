# Catálogo Rick & Morty – Angular

## Descripción del proyecto

Este proyecto consiste en una aplicación web desarrollada con Angular que consume la API de Rick and Morty para mostrar un catálogo de personajes. Permite consultar información general, visualizar los detalles de cada personaje y navegar entre diferentes secciones mediante el sistema de rutas de Angular.

También se implementaron componentes de ng-bootstrap, un menú lateral, animaciones y mejoras de diseño responsivo para ofrecer una experiencia de usuario más agradable.

## Tecnologías utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap
- ng-bootstrap
- API de Rick and Morty

---

## 1. Diseño responsivo

La aplicación fue adaptada para visualizarse correctamente en tres tamaños de pantalla: escritorio, tablet y dispositivos móviles.

### 1.1 Vista de escritorio

**Resolución sugerida:** 1440 × 900 px.

<!-- Pega aquí la captura de escritorio -->
![Vista de escritorio](./capturas/escritorio.png)

### 1.2 Vista de tablet

**Resolución sugerida:** 768 × 1024 px.

<!-- Pega aquí la captura de tablet -->
![Vista de tablet](./capturas/tablet.png)

### 1.3 Vista de dispositivo móvil

**Resolución sugerida:** 375 × 812 px.

<!-- Pega aquí la captura de móvil -->
![Vista móvil](./capturas/movil.png)

---

## 2. Directivas y componentes de ng-bootstrap

Se utilizaron herramientas de ng-bootstrap para implementar elementos interactivos en la navegación y en la interfaz.

| Directiva o componente | Componente donde se utiliza | Función |
|---|---|---|
| `ngbCollapse` | Componente principal (`app.html`) | Permite mostrar u ocultar el menú de navegación adaptable. |
| `ngbDropdown` | Componente principal (`app.html`) | Permite crear un menú desplegable. |
| `ngbDropdownToggle` | Componente principal (`app.html`) | Activa la apertura y cierre del menú desplegable. |
| `ngbDropdownMenu` | Componente principal (`app.html`) | Contiene las opciones del menú desplegable. |
| `NgbModal` | Componente principal (`app.ts`) | Servicio utilizado para abrir ventanas modales, como la confirmación de cierre de sesión. |

**Nota:** `NgbModal` es un servicio de ng-bootstrap, no una directiva. Se incluye porque también forma parte de los elementos utilizados en la aplicación.

---

## 3. Animaciones implementadas

Se utilizaron diferentes técnicas para mejorar las transiciones y la interacción visual de la aplicación.

| ¿Qué se anima? | Técnica utilizada | Componente o elemento |
|---|---|---|
| Aparición y desaparición de las tarjetas de personajes. | CSS nativo con `animate.enter` y `animate.leave`. | Componente Tarjeta. |
| Cambio entre páginas al navegar por las rutas. | View Transitions con `withViewTransitions()`. | Enrutamiento general de la aplicación. |
| Aparición y salida visual de los elementos. | Animaciones CSS mediante `@keyframes`. | Tarjetas de personajes. |
| Preferencia de movimiento reducido. | Media query `prefers-reduced-motion`. | Aplicación completa. |

### 3.1 CSS nativo en Angular

Se utilizaron los atributos `animate.enter` y `animate.leave` para controlar las animaciones de entrada y salida de las tarjetas.

```html
<div class="tarjeta" animate.enter="entrar" animate.leave="salir">
  ...
</div>
```

Las clases CSS permiten controlar la duración, el movimiento y la opacidad de las animaciones.

### 3.2 View Transitions

Se habilitaron las transiciones entre rutas utilizando `withViewTransitions()` en la configuración de Angular Router.

Esto permite mejorar visualmente la navegación entre Inicio, Catálogo, Detalle y las demás páginas.

---

## 4. Comparativo entre Angular Animations y CSS nativo

Angular permite implementar animaciones mediante el paquete `@angular/animations`. Sin embargo, a partir de Angular 20.2 se recomienda utilizar las animaciones CSS nativas para casos sencillos.

| Criterio | Angular Animations | CSS nativo |
|---|---|---|
| Líneas de código | Generalmente requiere más código y configuración. | Requiere menos código para animaciones sencillas. |
| Facilidad | Tiene funciones y una estructura propia que es necesario aprender. | Es sencillo de implementar si se conoce CSS. |
| Rendimiento | Utiliza el sistema de animaciones de Angular. | Aprovecha las capacidades nativas del navegador. |
| Uso recomendado | Animaciones complejas, estados y secuencias coordinadas. | Animaciones sencillas de entrada, salida y transiciones. |

### ¿En cuál utilizaría cada uno?

**Angular Animations:** Lo utilizaría cuando necesitara animaciones más complejas, con diferentes estados, secuencias o varios elementos que deban animarse de manera coordinada.

**CSS nativo:** Lo utilizaría para animaciones sencillas, como hacer que las tarjetas aparezcan o desaparezcan, ya que requiere menos código y es fácil de implementar.

### Conclusión del comparativo

Considero que CSS nativo es una buena alternativa para este proyecto porque permite implementar animaciones de manera sencilla, utilizando menos código. Angular Animations sería más conveniente cuando se necesitaran efectos más complejos y coordinados.

---

## 5. Accesibilidad

Se agregó una regla CSS para respetar la preferencia de los usuarios que tienen activada la opción de reducir movimiento en su dispositivo.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

Esta regla desactiva las animaciones y transiciones cuando el sistema operativo indica que el usuario prefiere reducir el movimiento. De esta manera, se busca ofrecer una experiencia más accesible y cómoda.

---

## 6. Conclusión general

Durante el desarrollo de esta actividad se reforzaron los conocimientos sobre Angular, Bootstrap y ng-bootstrap. Se implementaron elementos interactivos para mejorar la navegación, un menú lateral adaptable y diferentes animaciones para hacer más agradable la experiencia del usuario.

También se trabajó en el diseño responsivo para que la aplicación pueda utilizarse desde computadoras, tablets y teléfonos móviles. Finalmente, se tomaron en cuenta aspectos de accesibilidad mediante la preferencia de movimiento reducido.

Esta práctica permitió comprender las diferentes alternativas para implementar animaciones en Angular y la importancia de desarrollar aplicaciones que sean funcionales, visualmente atractivas y accesibles.


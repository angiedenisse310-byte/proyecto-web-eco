// Variables globales



let productos = JSON.parse(localStorage.getItem("productos")) || [];



let carrito = JSON.parse(localStorage.getItem("carrito")) || [];







// Eventos



document.addEventListener("DOMContentLoaded", () => {



 mostrarProductos();



 mostrarCarrito();



});







document.getElementById("form-producto").addEventListener("submit", guardarProducto);







// Guardar producto



function guardarProducto(e) {



 e.preventDefault();







 const id = document.getElementById("productoId").value;



 const nombre = document.getElementById("nombre").value;



 const precio = document.getElementById("precio").value;



 const descripcion = document.getElementById("descripcion").value;



 const imagen = document.getElementById("imagen").value || "https://via.placeholder.com/300x200";







 if (id) {



  // Editar



  productos = productos.map(p => p.id == id ? { id: parseInt(id), nombre, precio, descripcion, imagen } : p);



 } else {



  // Nuevo



  const nuevo = {



   id: Date.now(),



   nombre,



   precio,



   descripcion,



   imagen



  };



  productos.push(nuevo);



 }







 localStorage.setItem("productos", JSON.stringify(productos));



 document.getElementById("form-producto").reset();



 document.getElementById("productoId").value = "";



 mostrarProductos();



}







// Mostrar productos



function mostrarProductos() {



 const lista = document.getElementById("lista-productos");



 lista.innerHTML = "";







 productos.forEach(producto => {



  const col = document.createElement("div");



  col.className = "col-md-4";



  col.innerHTML = `



   <div class="card h-100 shadow-sm">



    <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}">



    <div class="card-body">



     <h5 class="card-title">${producto.nombre}</h5>



     <p class="card-text">S/ ${producto.precio}</p>



     <p class="card-text">${producto.descripcion}</p>



     <button class="btn btn-primary btn-sm me-2" xx="agregarAlCarrito(${producto.id})">Agregar al carrito</button>



     <button class="btn btn-warning btn-sm me-2" xx="editarProducto(${producto.id})">Editar</button>



     <button class="btn btn-danger btn-sm" xx="eliminarProducto(${producto.id})">Eliminar</button>



    </div>



   </div>



  `;



  lista.appendChild(col);



 });



}







// Editar producto



function editarProducto(id) {



 const producto = productos.find(p => p.id === id);



 document.getElementById("productoId").value = producto.id;



 document.getElementById("nombre").value = producto.nombre;



 document.getElementById("precio").value = producto.precio;



 document.getElementById("descripcion").value = producto.descripcion;



 document.getElementById("imagen").value = producto.imagen;



}







// Eliminar producto



function eliminarProducto(id) {



 productos = productos.filter(p => p.id !== id);



 localStorage.setItem("productos", JSON.stringify(productos));



 mostrarProductos();



}



// Agregar al carrito



function agregarAlCarrito(id) {



 const producto = productos.find(p => p.id === id);



 carrito.push(producto);



 localStorage.setItem("carrito", JSON.stringify(carrito));



 mostrarCarrito();



}







// Mostrar carrito



function mostrarCarrito() {



 const lista = document.getElementById("lista-carrito");



 const totalCarrito = document.getElementById("totalCarrito");



 const contadorCarrito = document.getElementById("contadorCarrito");







 lista.innerHTML = "";



 let total = 0;







 carrito.forEach((producto, index) => {



  total += parseFloat(producto.precio);







  const col = document.createElement("div");



  col.className = "col-md-4";



  col.innerHTML = `



   <div class="card h-100 shadow-sm">



    <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}">



    <div class="card-body">



     <h5 class="card-title">${producto.nombre}</h5>



     <p class="card-text">S/ ${producto.precio}</p>



     <button class="btn btn-danger btn-sm" xx="eliminarDelCarrito(${index})">Eliminar</button>



    </div>



   </div>



  `;



  lista.appendChild(col);



 });







 totalCarrito.textContent = total.toFixed(2);



 contadorCarrito.textContent = carrito.length;



}







// Eliminar del carrito



function eliminarDelCarrito(index) {



 carrito.splice(index, 1);



 localStorage.setItem("carrito", JSON.stringify(carrito));



 mostrarCarrito();



}







// Finalizar compra



function finalizarCompra() {



 if (carrito.length === 0) {



  alert("El carrito está vacío.");



  return;



 }



 alert("¡Gracias por tu compra!");



 carrito = [];



 localStorage.setItem("carrito", JSON.stringify(carrito));



 mostrarCarrito();



}
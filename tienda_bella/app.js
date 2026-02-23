const app = document.getElementById("app");
let carrito = [];
let usuarios = [];
let usuario = "";


/* PRODUCTOS */

let productos = [

/* FRUTAS */
{id:1,nombre:"🍎 Manzana Roja",precio:1.20,categoria:"Frutas"},
{id:2,nombre:"🍏 Manzana Verde",precio:1.30,categoria:"Frutas"},
{id:3,nombre:"🍌 Banana",precio:0.80,categoria:"Frutas"},
{id:4,nombre:"🍓 Fresa",precio:2.50,categoria:"Frutas"},
{id:5,nombre:"🍇 Uvas",precio:2.20,categoria:"Frutas"},
{id:6,nombre:"🍉 Sandía",precio:4.00,categoria:"Frutas"},
{id:7,nombre:"🍍 Piña",precio:3.50,categoria:"Frutas"},
{id:8,nombre:"🥭 Mango",precio:1.50,categoria:"Frutas"},
{id:9,nombre:"🍑 Durazno",precio:2.00,categoria:"Frutas"},
{id:10,nombre:"🍒 Cereza",precio:3.00,categoria:"Frutas"},

/* VERDURAS */
{id:11,nombre:"🥦 Brócoli",precio:1.10,categoria:"Verduras"},
{id:12,nombre:"🥕 Zanahoria",precio:0.70,categoria:"Verduras"},
{id:13,nombre:"🥔 Papa",precio:0.60,categoria:"Verduras"},
{id:14,nombre:"🍆 Berenjena",precio:1.00,categoria:"Verduras"},
{id:15,nombre:"🌶 Pimiento",precio:1.30,categoria:"Verduras"},
{id:16,nombre:"🥬 Lechuga",precio:0.90,categoria:"Verduras"},
{id:17,nombre:"🧄 Ajo",precio:0.40,categoria:"Verduras"},
{id:18,nombre:"🥒 Pepino",precio:0.80,categoria:"Verduras"},
{id:19,nombre:"🌽 Choclo",precio:1.00,categoria:"Verduras"},
{id:20,nombre:"🧅 Cebolla",precio:0.50,categoria:"Verduras"},

/* CARNES */
{id:21,nombre:"🍗 Pollo Entero",precio:3.50,categoria:"Carnes"},
{id:22,nombre:"🥩 Carne de Res",precio:5.00,categoria:"Carnes"},
{id:23,nombre:"🥓 Tocino",precio:4.00,categoria:"Carnes"},
{id:24,nombre:"🌭 Salchichas",precio:2.80,categoria:"Carnes"},
{id:25,nombre:"🍖 Costillas",precio:6.50,categoria:"Carnes"},
{id:26,nombre:"🐟 Pescado",precio:4.20,categoria:"Carnes"},
{id:27,nombre:"🦐 Camarón",precio:7.00,categoria:"Carnes"},
{id:28,nombre:"🍔 Carne Molida",precio:4.50,categoria:"Carnes"},

/* LACTEOS */
{id:29,nombre:"🥛 Leche",precio:1.20,categoria:"Lacteos"},
{id:30,nombre:"🧀 Queso",precio:2.50,categoria:"Lacteos"},
{id:31,nombre:"🧈 Mantequilla",precio:1.80,categoria:"Lacteos"},
{id:32,nombre:"🥚 Huevos",precio:3.00,categoria:"Lacteos"},
{id:33,nombre:"🍦 Yogurt",precio:1.50,categoria:"Lacteos"},
{id:34,nombre:"🥛 Leche Deslactosada",precio:1.40,categoria:"Lacteos"},

/* PANADERIA */
{id:35,nombre:"🍞 Pan Blanco",precio:1.00,categoria:"Panaderia"},
{id:36,nombre:"🥖 Baguette",precio:1.50,categoria:"Panaderia"},
{id:37,nombre:"🥐 Croissant",precio:1.20,categoria:"Panaderia"},
{id:38,nombre:"🍩 Dona",precio:0.90,categoria:"Panaderia"},
{id:39,nombre:"🍰 Pastel",precio:4.00,categoria:"Panaderia"},

/* BEBIDAS */
{id:40,nombre:"🥤 Gaseosa",precio:1.00,categoria:"Bebidas"},
{id:41,nombre:"💧 Agua",precio:0.70,categoria:"Bebidas"},
{id:42,nombre:"🧃 Jugo",precio:1.20,categoria:"Bebidas"},
{id:43,nombre:"☕ Café",precio:3.00,categoria:"Bebidas"},
{id:44,nombre:"🍵 Té",precio:2.00,categoria:"Bebidas"},
{id:45,nombre:"🍺 Cerveza",precio:1.80,categoria:"Bebidas"},

/* SNACKS */
{id:46,nombre:"🍪 Galletas",precio:1.50,categoria:"Snacks"},
{id:47,nombre:"🍫 Chocolate",precio:1.20,categoria:"Snacks"},
{id:48,nombre:"🍿 Palomitas",precio:1.00,categoria:"Snacks"},
{id:49,nombre:"🥜 Maní",precio:0.90,categoria:"Snacks"},
{id:50,nombre:"🍟 Papas Fritas",precio:1.50,categoria:"Snacks"},

/* ASEO */
{id:51,nombre:"🧴 Detergente",precio:2.50,categoria:"Aseo"},
{id:52,nombre:"🧼 Jabón",precio:1.20,categoria:"Aseo"},
{id:53,nombre:"🪥 Pasta Dental",precio:1.80,categoria:"Aseo"},
{id:54,nombre:"🧻 Papel Higiénico",precio:2.00,categoria:"Aseo"},
{id:55,nombre:"🧽 Esponja",precio:0.80,categoria:"Aseo"},

/* HOGAR */
{id:56,nombre:"🕯 Velas",precio:1.00,categoria:"Hogar"},
{id:57,nombre:"🧹 Escoba",precio:3.00,categoria:"Hogar"},
{id:58,nombre:"🪣 Balde",precio:2.50,categoria:"Hogar"},
{id:59,nombre:"🧴 Limpiador Multiuso",precio:2.20,categoria:"Hogar"},
{id:60,nombre:"💡 Bombillo",precio:1.50,categoria:"Hogar"},

/* MASCOTAS */
{id:61,nombre:"🐶 Comida para Perro",precio:8.00,categoria:"Mascotas"},
{id:62,nombre:"🐱 Comida para Gato",precio:7.50,categoria:"Mascotas"},
{id:63,nombre:"🐾 Arena para Gato",precio:5.00,categoria:"Mascotas"},
{id:64,nombre:"🦴 Hueso para Perro",precio:2.00,categoria:"Mascotas"}

];

/* PORTADA */

function portada(){
app.innerHTML=`
<div class="home portada-bg">

  <div class="header">
    <h2>Tienda Bella</h2>
    <p>BIENVENIDO A LA MEJOR TIENDA</p>
  </div>

  <div class="promo">
    <h3>🔥 20% descuento</h3>
    <p>En frutas 🍌 y verduras 🍅 HOY!!!</p>
    <button class="button" onclick="login()">Comprar ahora</button>
  </div>

  <div style="padding:20px">
    <button class="button" onclick="login()">Iniciar sesión</button>
    <button class="button button-black" onclick="registro()">Registrarse</button>
  </div>

<!-- REDES SOCIALES -->
<div class="redes">
  <p>Síguenos en nuestras redes</p>

  <div class="social-icons">
    <a href="https://facebook.com/tiendabella" target="_blank">
      📘 Facebook - /tiendabella
    </a>

    <a href="https://wa.me/593987654321" target="_blank">
      📱 WhatsApp - 0993356940
    </a>

    <a href="https://instagram.com/tiendabella" target="_blank">
      📸 Instagram - @tiendabella
    </a>
  </div>
</div>
`;
}

/* LOGIN */

function login(){
app.innerHTML=`
<div class="header">
<h2>Iniciar sesión</h2>
</div>

<div style="padding:20px">

<input id="user" class="input" placeholder="Usuario">
<input id="pass" type="password" class="input" placeholder="Contraseña">

<button class="button" onclick="entrar()">Entrar</button>

<br><br>

<p style="text-align:center;font-size:13px;">
¿No tienes cuenta?
</p>

<button class="button button-black" onclick="registro()">
Crear cuenta
</button>

<br><br>

<button class="button" style="background:#888;" onclick="portada()">
Volver al inicio
</button>

</div>
`;
}

function entrar(){

let userInput = document.getElementById("user").value;
let passInput = document.getElementById("pass").value;

if(!userInput || !passInput){
alert("Complete todos los campos");
return;
}

let encontrado = usuarios.find(u => 
u.user === userInput && u.pass === passInput
);

if(!encontrado){
alert("Usuario no registrado. Regístrese primero.");
return;
}

usuario = userInput;
home();
}

/* REGISTRO */

function registro(){
app.innerHTML=`
<div class="header"><h2>Registro</h2></div>

<div style="padding:20px">

<input id="regUser" class="input" placeholder="Usuario">
<input id="regPass" type="password" class="input" placeholder="Contraseña">

<button class="button" onclick="crearCuenta()">Crear cuenta</button>

<br><br>

<button class="button button-black" onclick="login()">Ya tengo cuenta</button>

</div>
`;
}

function crearCuenta(){

let user = document.getElementById("regUser").value;
let pass = document.getElementById("regPass").value;

if(!user || !pass){
alert("Complete todos los campos");
return;
}

let existe = usuarios.find(u => u.user === user);

if(existe){
alert("Ese usuario ya existe");
return;
}

usuarios.push({user:user, pass:pass});

alert("Cuenta creada correctamente. Ahora inicie sesión.");
login();
}

/* HOME */

function home(filtro="Todas",busqueda=""){
let lista=productos.filter(p=>
(filtro==="Todas"||p.categoria===filtro) &&
p.nombre.toLowerCase().includes(busqueda.toLowerCase())
);

let html="";
lista.forEach(p=>{
html+=`
<div class="card">
${p.nombre}
<div class="price">$${p.precio}</div>
<button class="button" onclick="agregar(${p.id})">Agregar</button>
</div>
`;
});

app.innerHTML=`
<div class="header">
<h2>Hola ${usuario}</h2>
<h3 style="margin:5px 0 0 0;">TIENDA BELLA</h3>
<p style="font-size:12px; margin:0;">
Descuentos, ofertas todos los días más barato
</p>
<div class="cart-icon" onclick="verCarrito()">🛒
${carrito.length>0?`<div class="cart-count">${carrito.length}</div>`:""}

</div>
</div>

<div class="search">
<input id="buscador" placeholder="Buscar..." value="${busqueda}">
</div>

<div class="categories">
<div class="cat" onclick="home('Todas')">Todas</div>
<div class="cat" onclick="home('Frutas')">Frutas</div>
<div class="cat" onclick="home('Verduras')">Verduras</div>
<div class="cat" onclick="home('Carnes')">Carnes</div>
<div class="cat" onclick="home('Aseo')">Aseo</div>
</div>

<div class="products">
${html}
</div>
`;

const input = document.getElementById("buscador");

if(input){
    input.addEventListener("input", function(){
        home(filtro, this.value);
    });

    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
}
}


/* CARRITO */

function agregar(id){
let producto=productos.find(p=>p.id===id);
let item=carrito.find(p=>p.id===id);
if(item){item.cantidad++}
else{carrito.push({...producto,cantidad:1})}
home();
}

function verCarrito(){
let subtotal=0;
let html="";

carrito.forEach(p=>{
subtotal+=p.precio*p.cantidad;
html+=`
<div class="card">
${p.nombre}
<div class="qty">
<button onclick="cambiar(${p.id},-1)">-</button>
${p.cantidad}
<button onclick="cambiar(${p.id},1)">+</button>
</div>
</div>
`;
});

let total=subtotal+5;

app.innerHTML=`
<div class="header"><h2>Carrito</h2></div>
<div style="padding:20px">
${html||"Carrito vacío"}
<hr>
Subtotal: $${subtotal.toFixed(2)}<br>
Envío: $5<br>
<h3>Total: $${total.toFixed(2)}</h3>
</div>

<div class="bottom-btn" onclick="datosCliente()">Pagar ahora</div>
`;
}

function cambiar(id,c){
let item=carrito.find(p=>p.id===id);
item.cantidad+=c;
if(item.cantidad<=0){
carrito=carrito.filter(p=>p.id!==id);
}
verCarrito();
}

/* DATOS CLIENTE */

function datosCliente(){
app.innerHTML=`
<div class="home">

<div class="header"><h2>Datos del cliente</h2></div>

<div style="padding:20px">
<input id="nombre" class="input" placeholder="Nombre">
<input id="correo" class="input" placeholder="Correo">
<input id="telefono" class="input" placeholder="Teléfono">
<button class="button" onclick="validarDatos()">Continuar</button>
</div>

</div>
`;
}

function validarDatos(){

let nombre = document.getElementById("nombre").value.trim();
let correo = document.getElementById("correo").value.trim();
let telefono = document.getElementById("telefono").value.trim();

/* VALIDAR NOMBRE */
let nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{3,}$/;

if(!nombreRegex.test(nombre)){
alert("Ingrese un nombre válido (solo letras, mínimo 3 caracteres)");
return;
}

/* VALIDAR CORREO */
let correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!correoRegex.test(correo)){
alert("Ingrese un correo válido");
return;
}

/* VALIDAR TELÉFONO */
let telefonoRegex = /^[0-9]{7,15}$/;

if(!telefonoRegex.test(telefono)){
alert("Ingrese un teléfono válido (solo números)");
return;
}

/* SI TODO ESTÁ BIEN */
delivery();

}


/* DELIVERY */

function delivery(){
app.innerHTML=`
<div class="home">

<div class="header"><h2>Dirección</h2></div>

<div style="padding:20px">
<input id="direccion" class="input" placeholder="Dirección">
<input id="referencia" class="input" placeholder="Referencia">
<input id="ciudad" class="input" placeholder="Ciudad">
<button class="button" onclick="validarDireccion()">Confirmar pedido</button>
</div>

</div>
`;
}

function validarDireccion(){

let direccion = document.getElementById("direccion").value.trim();
let ciudad = document.getElementById("ciudad").value.trim();

if(direccion.length < 5){
alert("Ingrese una dirección válida");
return;
}

if(ciudad.length < 3){
alert("Ingrese una ciudad válida");
return;
}

gracias();

}

/* FINAL */

function gracias(){

app.innerHTML=`
<div class="header">
<h2>🎉 Gracias por tu compra</h2>
</div>

<div style="padding:30px;text-align:center">

<p>Tu pedido llegará pronto.</p>

<h3>Califícanos</h3>

<div id="stars" style="font-size:30px;cursor:pointer;">
<span onclick="calificar(1)">☆</span>
<span onclick="calificar(2)">☆</span>
<span onclick="calificar(3)">☆</span>
<span onclick="calificar(4)">☆</span>
<span onclick="calificar(5)">☆</span>
</div>

<p id="mensajeCalificacion"></p>

<br>

<button class="button" onclick="portada()">Volver al inicio</button>

</div>
`;

carrito=[];
}

function calificar(num){

let stars = document.querySelectorAll("#stars span");

stars.forEach((star,index)=>{
if(index < num){
star.innerText="⭐";
}else{
star.innerText="☆";
}
});

document.getElementById("mensajeCalificacion").innerText =
"Gracias por tu calificación de " + num + " estrellas 💛";
}

/* INICIO */
portada();
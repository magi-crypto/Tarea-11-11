// --- Página Principal ---
function bienvenidaPrincipal() {
    alert("¡Bienvenido a mi página!");
    let nombre = prompt("Por favor, ingresa tu nombre:");
    let apellido = prompt("Ahora ingresa tu apellido:");
    document.getElementById("mensaje-bienvenida").innerHTML = 
        "Hola " + nombre + " " + apellido + ", ¡bienvenido a mi sitio web!";
}

// --- Página Galería ---
function bienvenidaGaleria() {
    alert("Bienvenido a la galería de imágenes");
    let edad = prompt("¿Cuál es tu edad?");
    if (edad > 20) {
        document.getElementById("mensaje-galeria").innerHTML = "Eres mayor de 20 años.";
    } else {
        document.getElementById("mensaje-galeria").innerHTML = "Eres menor o igual a 20 años.";
    }
}

// --- Página Tabla ---
function sumar() {
    let n1 = parseFloat(prompt("Ingrese el primer número:"));
    let n2 = parseFloat(prompt("Ingrese el segundo número:"));
    alert("La suma es: " + (n1 + n2));
}

function dividir() {
    let n1 = parseFloat(prompt("Ingrese el primer número:"));
    let n2 = parseFloat(prompt("Ingrese el segundo número:"));
    if (n2 === 0) {
        alert("No se puede dividir entre 0");
    } else {
        alert("La división es: " + (n1 / n2));
    }
}

function promediar() {
    let n1 = parseFloat(prompt("Ingrese el primer número:"));
    let n2 = parseFloat(prompt("Ingrese el segundo número:"));
    alert("El promedio es: " + ((n1 + n2) / 2));
}

function restar() {
    let n1 = parseFloat(prompt("Ingrese el primer número:"));
    let n2 = parseFloat(prompt("Ingrese el segundo número:"));
    alert("La resta es: " + (n1 - n2));
}
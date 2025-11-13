const express = require("express");
const app = express();
const port = 3000;

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

// Rutas
//Suma
app.get("/suma/:num1/:num2", (req, res) => {
  const n1 = Number(req.params.num1);
  const n2 = Number(req.params.num2);
  const resultado = n1 + n2;
  res.send(`La suma de ${n1} + ${n2} es:  ${resultado}`);
});

//Resta
app.get("/resta/:num1/:num2", (req, res) => {
  const n1 = Number(req.params.num1);
  const n2 = Number(req.params.num2);
  const resultado = n1 - n2;
  res.send(`La resta de ${n1} - ${n2} es:  ${resultado}`);
});

//Multiplicación
app.get("/multiplicacion/:num1/:num2", (req, res) => {
  const n1 = parseInt(req.params.num1);
  const n2 = parseInt(req.params.num2);
  const resultado = n1 * n2;
  res.send(`La Multiplicación de ${n1} * ${n2} es ${resultado}`);
});

// División
app.get("/division/:num1/:num2", (req, res) => {
  const num1 = Number(req.params.num1);
  const num2 = Number(req.params.num2);

  if (num2 === 0) {
    res.send("No se puede dividir entre cero");
  } else {
    const resultado = num1 / num2;
    res.send(`La división de ${num1} ÷ ${num2} es: ${resultado}`);
  }
});

//Saludo Personalizado
app.get("/saludo/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  res.send(`¡Hola, ${nombre}!, Bienvenida a Express`);
});

//Edad Futura
app.get("/edad-futura/:edad", (req, res) => {
  const edad = Number(req.params.edad);
  res.send(`En 5 años tendrás:  ${edad + 5} años`);
});


//Producto con descuento
app.get("/descuento/:producto/:precio", (req, res) => {
  const producto = req.params.producto;
  const precio = Number(req.params.precio);
  const final = precio - precio * 0.1;
  res.send(`El producto ${producto} tiene un 10% de descuento, cuesta: ${final}`);
});


//Temperarura
app.get("/temperatura/:celsius", (req, res) => {
  const c = Number(req.params.celsius);
  const f = (c * 9) / 5 + 32;
  res.send(`${c}°C equivalen a:  ${f}°F`);
});

//Conversor de Moneda
app.get("/conversor/:valor", (req, res) => {
  const valor = Number(req.params.valor);
  const tasa = 4000; 
  const resultado = (valor / tasa).toFixed(2);
  res.send(`${valor} pesos colombianos son ${resultado} dólares`);
});


//Verificador de número par o impar
app.get("/par-impar/:numero", (req, res) => {
  const n = Number(req.params.numero);
  const resultado = n % 2 === 0 ? "par" : "impar";
  res.send(`El número ${n} es: ${resultado}`);
});


//Promedio de tres notas
app.get("/promedio/:num1/:num2/:num3", (req, res) => {
  const num1 =parseFloat(req.params.num1);
  const num2 = parseFloat(req.params.num2);
  const num3 = parseFloat(req.params.num3);
  const promedio = ((num1 + num2 + num3)/ 3).toFixed(1);
   res.send(`El promedio es: ${promedio}`);
})

//Calificación Final 
app.get("/calificacion-final/:nota", (req, res) => {
  const nota = parseFloat(req.params.nota);
  if (nota >= 3) {
    res.send(`El estudiante Si aprueba, su calificacion final es: ${nota}`);
  } else {
    res.send(`El estudiante Reprueba, su calificacion final es:  ${nota}`);
  }
})

//Concatenar Texto
app.get("/concatenar/:texto1/:texto2", (req, res) => {
  const texto1 = req.params.texto1;
  const texto2 = req.params.texto2;

  const concatenar = texto1 + " " + texto2;

  res.send(`El texto concatenado es: ${concatenar}`);
});

//Validar Contraseña 
app.get("/contrasena/:contrasena", (req, res) => {
  const contrasena = req.params.contrasena;

  if (contrasena.length >= 8 ){
    res.send(`La contraseña "${contrasena}" cumple con la longitud minima.`);
  } else {
    res.send(`La contraseña "${contrasena}" NO cumple con la longitud minima.`);
  }
});

//Datos de Usuario 
app.get("/usuario/:nombre/:apellido/:edad", (req, res) => {
  const nombre = req.params.nombre;
  const apellido = req.params.apellido;
  const edad = Number(req.params.edad);

  res.send(`Hola ${nombre} ${apellido}, ¡bienvenido! Tienes ${edad} años.`);
});

//Área de rectángulo
app.get("/area/:base/:altura", (req, res) => {
  const base = parseFloat(req.params.base);
  const altura = parseFloat(req.params.altura);
  const area = base * altura;

  res.send(`El área del rectángulo es: ${area} cm2` );
});

//Número Mayor
app.get("/numero-mayor/:num1/:num2/:num3", (req,res) => {
  const num1 = Number(req.params.num1);
  const num2 = Number(req.params.num2);
  const num3 = Number(req.params.num3);

  const mayor = Math.max(num1, num2, num3); //Math.max() compara todos los números y devuelve el mayor.

  if (num1 && num2 && num3) {
    res.send(`El número mayor es: ${mayor}`);
  } else {
    res.send(`Número Invalido`);
  }
});

//Categoría de Edad 
app.get("/categoria-edad/:edad", (req, res) => {
  const edad = Number(req.params.edad)
  let categoria; 

    if (edad >= 0 && edad <= 12) {
    categoria = "Niño";

  } else if (edad >= 13 && edad <= 17) {
    categoria = "Adolescente";

  } else if (edad >= 18 && edad <= 59) {
    categoria = "Adulto";

  } else if (edad >= 60) {
    categoria = "Adulto mayor";
  } else {
    categoria = "Edad no válida";
  }

  res.send(`Tienes ${edad} años, perteneces a la categoría: ${categoria}`);
});

//Simulación de Pedido
app.get("/pedido/:producto/:cantidad/:precio_unitario", (req, res) => {
  const producto = req.params.producto;
  const cantidad = parseFloat(req.params.cantidad);
  const precio_unitario = parseFloat(req.params.precio_unitario)

  const total = cantidad * precio_unitario;

    res.send(`El valor total del producto "${producto}" es de: $${total}`);
});

//Generar Código de Usuario 
app.get("/codigo/:nombre/:documento", (req, res) => {
  const nombre = req.params.nombre;
  const documento = req.params.documento;
  const codigo = nombre + "@" +documento;

  res.send(`El código único  del usuario es: ${codigo}`);

});
// Ejercicio #1: Factura de compraa simple

//Se solicita el nombre del producto
let nombrePro = prompt("Ingrese el nombre del producto: ");

//Se solicita el precio al usuario
let precio = parseFloat(prompt("Ingrese el precio del producto: "));

//Se solcita la cantidad que va comprar el usuario
let cantidad = parseInt(prompt("Ingrese la cantidad comprada del producto: "));

// Se calcuila el valor total 
let totalPago = precio * cantidad;

//Se imprime el resultado final
alert(`El total a pagar por ${cantidad} ${nombrePro} es: ${totalPago}`);

// Ejercicio #2: salario semanal

//Se solicita al usuario que ingrese el numero de horas
let NumHoras = parseInt(prompt("Ingrese el numero de horas que ha trabajado: "));

// Se solicita al usuario que se ingrese el valor por horas
let ValorHora = parseFloat(prompt("Ingrese el valor de la hora: "));

//Se calcula el valor total del salario
let SalarioTotal = NumHoras * ValorHora;

//Se muestra al usuario el total del salario
alert(`El salario de trabajador por ${NumHoras} trabajadas es de: ${SalarioTotal}`);

// Ejercicio #3: promedio de edad en un grupo

//Se solicitan las edades al usuario
let Edad1 = parseInt(prompt("Ingrese la edad de la persona 1")) 
let Edad2 = parseInt(prompt("Ingrese la edad de la persona 2"))
let Edad3 = parseInt(prompt("Ingrese la edad de la persona 3"))
let Edad4 = parseInt(prompt("Ingrese la edad de la persona 4"))

//Se calcula el promedio de las edades
let PromedioEdad = (Edad1 + Edad2 + Edad3 + Edad4) / 4;

// Se muestra el resultado final al usuario
alert (`La edad promedio de 4 personas es de: ` + PromedioEdad)


// Ejercicio #4: Consumo de gasolina

//Se solicita al usuario los kilometros recorridos
let Kilometros = parseFloat(prompt("Ingrese la cantidad de kilometros recorridos: "));

//El consumo de gasolina
let ConsumoKilometros = parseFloat(prompt("Ingrese la cantidad de gasolin consumido por kilometros: "));

//Se calcula el total de gasolina consumida
let TotalConsumido = Kilometros / ConsumoKilometros;

//Se muestra el resultado al usuario
alert("La cantidad de gasolina consumida es de: " + TotalConsumido);

// Ejercicio #5 Tiempo de viaje

//Se muestra la distancia del recorrido
let DistanciaRe = parseInt(prompt("Ingrese la distancia de un recorrido :"));

//Se muestra la velocidad promedio del viaje
let VelocidadProm = parseFloat(prompt("Ingrese la velocidad promedio en (km/h): "));

//Se calcula el tiempo de viaje
let TiempoViaje = DistanciaRe / VelocidadProm

//Se muestra el resultado
alert(`El tiempo total gastado en el viaje es de ${TiempoViaje}`);

// Ejercicio #6 Conversion de minutos a horas y minutos

//Se solicita el usuario el valor en minutos
let mint = parseInt(prompt("Ingrese un minuto: "))

//Se realizan las respectivas opciones
let convertHoras = mint / 60;
let ConvertMin = mint % 60;

//Se muestra el resultado al usuario
alert(`El Tiempo total de ${mint} minutos es de: ${horas} Horas ${convertHoras} Minutos`);

// Ejercicio #7 Calculo de descuento simple:

//Se solicita al usuario el valor del producto
let PercioProd = parseFloat(prompt("Ingrese el valor de un producto: "));

//Se calcula el descuento aplicado
let TotalDesc = PercioProd - (PercioProd * 0.10);

//Se muestra el valor total del producto
alert(`El valor total del producto mas el descuento de 10% es de: ${TotalDesc}`);
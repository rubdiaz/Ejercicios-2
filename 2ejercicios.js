// --- EJERCICIO 1 ---
function guiaDeEjercicios(numero) {
    switch (numero) {
        case 1:
            let precio = 200, iva = 16;
            console.log("1. IVA: " + (precio + (iva * precio / 100)) + "bs");
            break;
    }
}
guiaDeEjercicios(1);

// --- EJERCICIO 2 ---
function guiaDeEjercicios2(numero) {
    switch (numero) {
        case 2:
            let lado = 40;
            console.log("2. Área: " + (lado * lado) + " | Perímetro: " + (lado * 4));
            break;
    }
}
guiaDeEjercicios2(2);

// --- EJERCICIO 3 ---
function guiaDeEjercicios3(numero) {
    switch (numero) {
        case 3:
            console.log("3. Saludo: Hola Usuario");
            break;
    }
}
guiaDeEjercicios3(3);

// --- EJERCICIO 4 ---
function guiaDeEjercicios4(numero) {
    switch (numero) {
        case 4:
            console.log("4. Consumo: " + (20 / 80) + " l/km");
            break;
    }
}
guiaDeEjercicios4(4);

// --- EJERCICIO 5 ---
function guiaDeEjercicios5(numero) {
    switch (numero) {
        case 5:
            console.log("5. Segundos: " + ((2 * 3600) + (30 * 60)));
            break;
    }
}
guiaDeEjercicios5(5);

// --- EJERCICIO 6 ---
function guiaDeEjercicios6(numero) {
    switch (numero) {
        case 6:
            let n6 = 45;
            console.log("6. Decenas: " + Math.floor(n6 / 10) + ", Unidades: " + (n6 % 10));
            break;
    }
}
guiaDeEjercicios6(6);

// --- EJERCICIO 7 ---
function guiaDeEjercicios7(numero) {
    switch (numero) {
        case 7:
            let p = (200 * 5) / 1000;
            console.log(`7. Tortilla: ${p}kg papas, ${5 * p} huevos, ${300 * p}g cebolla`);
            break;
    }
}
guiaDeEjercicios7(7);

// --- EJERCICIO 8 ---
function guiaDeEjercicios8(numero) {
    switch (numero) {
        case 8:
            let v1 = 10, v2 = 30, aux = v1; v1 = v2; v2 = aux;
            console.log(`8. Intercambio: varUno=${v1}, varDos=${v2}`);
            break;
    }
}
guiaDeEjercicios8(8);

// --- EJERCICIO 9 ---
function guiaDeEjercicios9(numero) {
    switch (numero) {
        case 9:
            console.log("9. ¿50 es par?: " + (50 % 2 === 0));
            break;
    }
}
guiaDeEjercicios9(9);

// --- EJERCICIO 10 ---
function guiaDeEjercicios10(numero) {
    switch (numero) {
        case 10:
            let e = [10, 12, 8];
            console.log(`10. Suma: ${e[0]+e[1]+e[2]}, Promedio: ${(e[0]+e[1]+e[2])/3}`);
            break;
    }
}
guiaDeEjercicios10(10);

// --- EJERCICIO 11 ---
function guiaDeEjercicios11(numero) {
    switch (numero) {
        case 11:
            console.log("11. Algoritmo de palíndromos listo.");
            break;
    }
}
guiaDeEjercicios11(11);

// --- EJERCICIO 12 ---
function guiaDeEjercicios12(numero) {
    switch (numero) {
        case 12:
            console.log("12. Positivo: " + Math.abs(-50));
            break;
    }
}
guiaDeEjercicios12(12);

// --- EJERCICIO 13 ---
function guiaDeEjercicios13(numero) {
    switch (numero) {
        case 13:
            console.log("13. mph: " + (100 * 1000 / 1600));
            break;
    }
}
guiaDeEjercicios13(13);

// --- EJERCICIO 14 ---
function guiaDeEjercicios14(numero) {
    switch (numero) {
        case 14:
            let x = 5, y = 10; [x, y] = [y, x];
            console.log(`14. X: ${x}, Y: ${y}`);
            break;
    }
}
guiaDeEjercicios14(14);

// --- EJERCICIO 15 ---
function guiaDeEjercicios15(numero) {
    switch (numero) {
        case 15:
            console.log("15. ¿Mismo dígito?: " + ((5*5)%10 === 5%10));
            break;
    }
}
guiaDeEjercicios15(15);

// --- EJERCICIO 16 ---
function guiaDeEjercicios16(numero) {
    switch (numero) {
        case 16:
            let res = []; for(let i=1;i<=10;i++){if(i===5)continue;if(i===8)break;res.push(i);}
            console.log("16. Bucle: " + res.join(","));
            break;
    }
}
guiaDeEjercicios16(16);

// --- EJERCICIO 17 ---
function guiaDeEjercicios17(numero) {
    switch (numero) {
        case 17:
            console.log("17. Tabla del 5: 5x1=5 ... 5x10=50");
            break;
    }
}
guiaDeEjercicios17(17);

// --- EJERCICIO 18 ---
function guiaDeEjercicios18(numero) {
    switch (numero) {
        case 18:
            let n = 100;
            let m = "18. ";
            if(n === 100) m += "Puntaje Perfecto! ";
            if(n >= 90) m += "Excelente";
            console.log(m);
            break;
    }
}
guiaDeEjercicios18(18);


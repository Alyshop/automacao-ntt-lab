console.log(true);
console.log(false);
console.log(10 > 9);
console.log(5 < 3);

console.log(typeof true);
console.log(typeof false);
console.log(typeof (10 > 9));
console.log(typeof (5 < 3));

console.log("10 é maior que 9? " + (10 > 9));
console.log(`5 é menor que 3? ${5 < 3}`);
console.log("O resultado de 10 é menor ou igual a 9? " + (10 <= 9));
console.log(`O resultado de 5 é maior ou igual a 3? ${5 >= 3}`);
console.log("O resultado de 'Texto' == 'Texto' é: " + ("Texto" == "Texto"));
console.log(`O resultado de 'Texto' != 'Outro Texto' é: ${"Texto" != "Outro Texto"}`);

console.log("O resultado de 5 é igual a 5? " + (5 === 5));
console.log(`O resultado de 5 é diferente de 3? ${5 !== 3}`);
console.log("O resultado de '10' === 10 é: " + ("10" === 10));
console.log("O resultado de '4' === '4' é: " + ("4" === "4"));

console.log("O resultado de 5 é maior que 3 E menor que 10? " + (5 > 3 && 5 < 10));
console.log(`O resultado de 5 é menor que 3 OU menor que 10? ${5 < 3 || 5 < 10}`);
console.log("O resultado de não(5 é maior que 3)? " + !(5 > 3));

console.log(`Operador ternário (5 > 3): ${5 > 3 ? " Verdadeiro" : " Falso"}`);
console.log(`Operador ternário (4 > 10): ${4 > 10 ? true : false}`);
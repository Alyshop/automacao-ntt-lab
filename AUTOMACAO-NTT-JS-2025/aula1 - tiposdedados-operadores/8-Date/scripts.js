const agora = new Date();
const dataEspecifica = new Date(2025, 11, 25, 15, 30, 0); // Ano, Mês (0-11), Dia, Hora, Minuto, Segundo

const ano = agora.getFullYear();
const mes = agora.getMonth(); 
const dia = agora.getDate();    // E não getDay(), que retorna o dia da semana
const horas = agora.getHours();
const minutos = agora.getMinutes();
const segundos = agora.getSeconds();


console.log("Agora: " + agora);

console.log("Data Específica: " + dataEspecifica);

console.log("Ano Atual: " + ano);
console.log("Mês Atual (0-11): " + mes);
console.log("Dia Atual: " + dia);
console.log("Hora Atual: " + horas);
console.log("Minuto Atual: " + minutos);
console.log("Segundo Atual: " + segundos);

console.log("Data Formatada: " + agora.toLocaleDateString());
console.log(`Hoje é ${dia}/${mes + 1}/${ano} ${horas}:${minutos}:${segundos}`);






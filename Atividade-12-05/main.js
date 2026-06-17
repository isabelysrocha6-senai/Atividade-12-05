// NIVEL 1

// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for(let i = 0; i < num.length; i++) {
//     console.log(num[i]);
// }

// while(num.length > 0) {
//     console.log(num.pop());
// }

// for(let i = 0; i < 21; i++) {
//     if(i % 2 === 0) {
//     console.log(i);
//     }
// }

// for (let i = 0; i < 20; i++) {
//   if (i % 2 != 0) {
//     console.log(i);
//   }
// }

const prompt = require("prompt-sync")();

// let num = Number(prompt("Digite um número: "));

// for(let i = 1; i < 11; i++) {
//     console.log(num * i);
// }

// NIVEL 2

// let soma = 0;
// for(let i = 1; i < 101; i++){
//     soma += i;
// }
// console.log(soma);

// let nota = 0;
// let soma = 0;
// for(let i = 1; i < 5; i++){
//     nota = Number(prompt(`Digite a nota ${i}: `));
//     soma += nota;
// }
// let media = soma / 4;
// console.log(`A média é: ${media}`);

// let senha = Number(prompt("Digite a senha: "));
// if(senha == 1234) {
//     console.log("Acesso permitido.");
// }
// while(senha != 1234) {
//     console.log("Senha incorreta, tente novamente.");
//     senha = Number(prompt("Digite a senha: "));
//     if(senha == 1234) {
//         console.log("Acesso permitido.");
//         break;
//     }
// }

// let contador = 0;
// for(let i = 0; i < 4; i++) {
//     let num = Number(prompt(`Digite o ${i+1}º número: `));
//     if(num >= 0){
//         contador++;
//     }
// }
// console.log(`Tem ${contador} números positivos.`);

// let numeros = [];
// for (let i = 0; i < 5; i++) {
//     let num = parseFloat(prompt(`Digite o ${i + 1}º número: `));
//     numeros.push(num);
// }
// let maior = Math.max(...numeros);
// console.log("O maior número é: " + maior);

// NIVEL 3

// let numero = parseInt(prompt("Digite um número positivo:"));
// let fatorial = 1;

// if (numero < 0) {
//     console.log("Fatorial de número negativo não existe.");
// } else {
//     for (let i = 1; i <= numero; i++) {
//         fatorial *= i
//     }
//     console.log(`O fatorial de ${numero} é ${fatorial}`);
// }

// let n1 = 0;
// let n2 = 1;
// let proximoTermo;
// console.log("Sequência de Fibonacci (10 primeiros):");

// for (let i = 1; i <= 10; i++) {
//     console.log(n1);

//     proximoTermo = n1 + n2;

//     n1 = n2;
//     n2 = proximoTermo;
// }

// let soma = 0;
// let num = Number(prompt("Digite um número: "));
// while (num !== 0) {
//   soma += num;
//   num = Number(prompt("Digite um número: "));
// }

// console.log("A soma dos números digitados é: " + soma);

// function verificarPrimo(num) {
//     if (num <= 1) return false;
//     if (num === 2) return true;
//     if (num % 2 === 0) return false;
//     let limite = Math.sqrt(num);
//     for (let i = 3; i <= limite; i += 2) {
//         if (num % i === 0) {
//             return false;
//         }
//     }
//     return true;
// }

// let numeroDigitado = parseInt(prompt("Digite um número: "));
// if (verificarPrimo(numeroDigitado)) {
//     console.log(numeroDigitado + " é um número primo.");
// } else {
//     console.log(numeroDigitado + " NÃO é um número primo.");
// }

// let opcao = 0;
// while (opcao !== 3) {
//     console.log("Menu:");
//     console.log("1 - Olá");
//     console.log("2 - Data atual");
//     console.log("3 - Sair");
//     opcao = Number(prompt("Escolha uma opção: "));

//     switch (opcao) {
//         case 1:
//             console.log("Olá!");
//             break;
//         case 2:
//             const dataAtual = new Date();
//             console.log("Data atual: " + dataAtual.toLocaleString());
//             break;
//         case 3:
//             console.log("Saindo...");
//             break;
//         default:
//             console.log("Opção inválida. Tente novamente.");
//     }
// }

// INTERPRETACAO
// NUM 1

// for (let i = 1; i <= 15; i++) {
//     let nome = prompt("Digite seu nome: ");
//     console.log("Pessoa ${i} (${nome}) entrou");
// }
// console.log("Todas as 15 pessoas entraram.");

// NUM 2

// for (let i = 1; i <= 8; i++) {
//     if (i <= 3) {
//         console.log("Parcela ${i} paga");
//     } else {
//         console.log("Parcela ${i} em atraso");
//     }
// }

// const quantidades = [8, 3, 10, 2, 7, 1, 6, 9, 4, 11, 2, 5];

// NUM 3

// for (let i = 0; i < quantidades.length; i++) {
//     if (quantidades[i] < 5) {
    //     console.log("Produto ${i + 1}: Repor urgente (quantidade: ${quantidades[i]})");
    // }
    // else if(quantidades[i] >= 6){
    //     console.log("Produto ${i + 1}. (Quantidade: ${quantidades[i]})");
//     }
// }

// NUM 4

// const notas = [7, 5, 8, 4, 10, 6];

// for (let i = 0; i < notas.length; i++) {
//     if (notas[i] >= 6) {
    //     console.log("Aluno ${i + 1} aprovado");
    // } else {
    //     console.log("Aluno ${i + 1} reprovado");
//     }
// }

// NUM 5

// for (let i = 1; i <= 20; i++) {
    // console.log("Chamando senha ${i}");
//     if (i % 5 === 0) {
//         console.log("Pausa para organização");
//     }
// }

// NUM 6

// const consumos = [12, 14, 10, 18, 20, 9, 11];
// let diasAcima15 = 0;

// for (let i = 0; i < consumos.length; i++) {
    // console.log("Dia ${i + 1}: ${consumos[i]} kWh");
//     if (consumos[i] > 15) {
//         diasAcima15++;
//     }
// }

// console.log("Dias com consumo acima de 15 kWh: ${diasAcima15}");

// NUM 7

// NUM 7

// const vendas = [10, 25, 30, 12, 8, 15];
// let total = 0;

// for (let i = 0; i < vendas.length; i++) {
//     total += vendas[i];
// }
// console.log("Total vendido: R$${total}");

// NUM 8

// const vagas = ["ocupada", "livre", "livre", "ocupada", "ocupada", "livre", "livre", "ocupada", "livre", "livre"];
// let vagasLivres = 0;

// for (let i = 0; i < vagas.length; i++) {
    // console.log("Vaga ${i + 1} ${vagas[i]}");
//     if (vagas[i] === "livre") {
//         vagasLivres++;
//     }
// }
// console.log("Total de vagas livres: ${vagasLivres}");

// NUM 9

// let producao = 0;
// let ciclo = 0;
// const meta = 50;
// const porCiclo = 7;

// while (producao < meta) {
//     ciclo++;
//     producao += porCiclo;
//     if (producao >= meta) {
        // console.log("Meta atingida no ciclo ${ciclo}");
//         break;
//     }
// }
// console.log("Total de ciclos necessários: ${ciclo}");

// NUM 10

// const tentativas = ["1234", "admin", "senha123"];
// const senhaCorreta = "senha123";
// let acertou = false;

// for (let i = 0; i < tentativas.length; i++) {
//     if (tentativas[i] === senhaCorreta) {
//         console.log("Senha correta na tentativa " + (i + 1));
//         acertou = true;
//         break;
//     }
// }

// if (!acertou) {
//     console.log("Usuário bloqueado.");
// }

//NUM 11

// const precos = [100, 250, 80, 50, 300];

// for (let i = 0; i < precos.length; i++) {
//     let desconto = precos[i] * 0.10;
//     let precoFinal = precos[i] - desconto;
//     console.log("Produto " + (i + 1) + ": de R$" + precos[i] + " por R$" + precoFinal);
// }

// NUM 12

// const temperaturas = [35, 40, 44, 52, 39, 60, 41];

// for (let i = 0; i < temperaturas.length; i++) {
//     if (temperaturas[i] > 50) {
//         console.log("Alerta no registro " + (i + 1));
//     }
// }

// NUM 13

// const entradas = [3, 2, 5, 1, 4];
// let totalAlunos = 0;

// for (let i = 0; i < entradas.length; i++) {
//     totalAlunos += entradas[i];
// }

// console.log("Total de alunos no ônibus ao final: " + totalAlunos);

// NUM 14

// let acumulado = 0;
// for (let semana = 1; semana <= 12; semana++) {
//     acumulado += 5;
//     console.log("Semana " + semana + ": R$" + acumulado);
// }

// NUM 15

const pedidos = [120, 80, 50, 200, 90, 70];
let acumulado = 0;

for (let i = 0; i < pedidos.length; i++) {
    acumulado += pedidos[i];
    if (acumulado > 500) {
        console.log("Ultrapassou R$500 no pedido " + (i + 1));
        console.log("Total acumulado: R$" + acumulado);
        break;
    }
}
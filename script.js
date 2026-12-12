// Variáveis
let nomeHeroi = "Black Haves";
let xp = 10001;



// Estrutura If Else

if (xp <= 1000) {
    console.log(`O Herói de nome ${nomeHeroi} está no nível de Ferro`);
} else if (xp > 1000 && xp <= 2000) {
    console.log(`O Herói de nome ${nomeHeroi} está no nível de Bronze`);
} else if (xp > 2000 && xp <= 5000) {
    console.log(`O Herói de nome ${nomeHeroi} está no nível de Prata`);
} else if (xp > 5000 && xp <= 7000) {
    console.log(`O Herói de nome ${nomeHeroi} está no nível de Ouro`);
} else if (xp > 7000 && xp <= 8000) {
    console.log(`O Herói de nome ${nomeHeroi} está no nível de Platina`);
} else if (xp > 8000 && xp <= 9000) {
    console.log(`O Herói de nome ${nomeHeroi} está no nível de Ascendente`);
} else if (xp > 9000 && xp <= 10000) {
    console.log(`O Herói de nome ${nomeHeroi} está no nível de Imortal`);
} else if (xp > 10000) {
    console.log(`O Herói de nome ${nomeHeroi} está no nível de Radiante`);
}


// Estrutura switch

// switch (true) {
//     case xp <= 1000:
//         console.log(`O Herói de nome ${nomeHeroi} está no nível de Ferro`);
//         break

//     case xp > 1000 && xp <= 2000:
//         console.log(`O Herói de nome ${nomeHeroi} está no nível de Bronze`);
//         break

//     case xp > 2000 && xp <= 5000:
//         console.log(`O Herói de nome ${nomeHeroi} está no nível de Prata`);
//         break

//     case xp > 5000 && xp <= 7000:
//         console.log(`O Herói de nome ${nomeHeroi} está no nível de Ouro`);
//         break

//     case xp > 7000 && xp <= 8000:
//         console.log(`O Herói de nome ${nomeHeroi} está no nível de Platina`);
//         break

//     case xp > 8000 && xp <= 9000:
//         console.log(`O Herói de nome ${nomeHeroi} está no nível de Ascendente`);
//         break

//     case xp > 9000 && xp <= 10000:
//         console.log(`O Herói de nome ${nomeHeroi} está no nível de Imortal`);
//         break

//     case xp > 10000:
//         console.log(`O Herói de nome ${nomeHeroi} está no nível de Radiante`);
//         break
// }
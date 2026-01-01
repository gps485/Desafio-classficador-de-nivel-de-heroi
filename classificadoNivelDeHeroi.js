let nomeHeroi = "Homem de ferro"
let quantiaDeExp = 10001
let nivel = ""

if (quantiaDeExp <= 1000) {
    nivel = "Ferro"
} else if (quantiaDeExp >= 1001 && quantiaDeExp <= 2000) {
    nivel = "Bronze"
} else if (quantiaDeExp >= 2001 && quantiaDeExp <= 5000) {
    nivel = "Prata"
} else if (quantiaDeExp >= 5001 && quantiaDeExp <= 7000) {
    nivel = "Ouro"
} else if (quantiaDeExp >= 7001 && quantiaDeExp <= 8000) {
    nivel = "Platina"
} else if (quantiaDeExp >= 8001 && quantiaDeExp <= 9000) {
    nivel = "Ascendente"
} else if (quantiaDeExp >= 9001 && quantiaDeExp <= 10000) {
    nivel = "Imortal"
} else {
    nivel = "Radiante"
}
console.log(`O Herói ${nomeHeroi} está no nível ${nivel}`);


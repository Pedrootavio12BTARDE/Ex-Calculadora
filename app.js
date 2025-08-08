function somar(event){
event.preventDefault()
const numero1 = document.querySelector("#valor1").valueAsNumber 
const numero2 = document.querySelector("#valor2").valueAsNumber

const resultado = numero1 + numero2 

const Resultado = document.querySelector("#resultado") 

Resultado.innerText = `Resultado: ${resultado}`

}
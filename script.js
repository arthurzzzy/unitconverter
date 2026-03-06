const type = document.getElementById("type")
const from = document.getElementById("from")
const to = document.getElementById("to")
const language = document.getElementById("language")

const translations = {

en:{
title:"Unit Converter",
convert:"Convert",
temperature:"Temperature",
distance:"Distance",
weight:"Weight",
speed:"Speed",
time:"Time",
storage:"Storage"
},

pt:{
title:"Conversor de Unidades",
convert:"Converter",
temperature:"Temperatura",
distance:"Distância",
weight:"Peso",
speed:"Velocidade",
time:"Tempo",
storage:"Armazenamento"
},

es:{
title:"Conversor de Unidades",
convert:"Convertir",
temperature:"Temperatura",
distance:"Distancia",
weight:"Peso",
speed:"Velocidad",
time:"Tiempo",
storage:"Almacenamiento"
},

fr:{
title:"Convertisseur d'Unités",
convert:"Convertir",
temperature:"Température",
distance:"Distance",
weight:"Poids",
speed:"Vitesse",
time:"Temps",
storage:"Stockage"
},

ru:{
title:"Конвертер Единиц",
convert:"Конвертировать",
temperature:"Температура",
distance:"Расстояние",
weight:"Вес",
speed:"Скорость",
time:"Время",
storage:"Хранилище"
}

}

const units = {

temperature:["Celsius","Fahrenheit","Kelvin"],
distance:["KM","Miles","Meters"],
weight:["KG","Pounds","Grams"],
speed:["KMH","MPH"],
time:["Seconds","Minutes","Hours"],
storage:["Bytes","KB","MB","GB"]

}

function loadTypes(){

let lang = language.value
let t = translations[lang]

type.innerHTML=""

let options = [
["temperature",t.temperature],
["distance",t.distance],
["weight",t.weight],
["speed",t.speed],
["time",t.time],
["storage",t.storage]
]

options.forEach(o=>{

let opt=document.createElement("option")
opt.value=o[0]
opt.text=o[1]

type.appendChild(opt)

})

loadUnits()

}

function loadUnits(){

let selected = type.value

from.innerHTML=""
to.innerHTML=""

units[selected].forEach(u=>{

let o1=document.createElement("option")
o1.value=u
o1.text=u

let o2=document.createElement("option")
o2.value=u
o2.text=u

from.appendChild(o1)
to.appendChild(o2)

})

}

language.addEventListener("change",()=>{

let lang = language.value
let t = translations[lang]

document.getElementById("title").innerText = t.title
document.getElementById("convertBtn").innerText = t.convert

loadTypes()

})

type.addEventListener("change",loadUnits)

loadTypes()

function toggleTheme(){

if(document.body.classList.contains("dark")){

document.body.classList.remove("dark")
document.body.classList.add("light")

}else{

document.body.classList.remove("light")
document.body.classList.add("dark")

}

}

function convert(){

let value=document.getElementById("inputValue").value

let category=type.value

let result=0

if(category==="temperature"){

if(from.value==="Celsius" && to.value==="Fahrenheit")
result=(value*9/5)+32

if(from.value==="Fahrenheit" && to.value==="Celsius")
result=(value-32)*5/9

}

if(category==="distance"){

if(from.value==="KM" && to.value==="Miles")
result=value*0.621371

if(from.value==="Miles" && to.value==="KM")
result=value/0.621371

}

if(category==="weight"){

if(from.value==="KG" && to.value==="Pounds")
result=value*2.20462

if(from.value==="Pounds" && to.value==="KG")
result=value/2.20462

}

if(category==="speed"){

if(from.value==="KMH" && to.value==="MPH")
result=value*0.621371

if(from.value==="MPH" && to.value==="KMH")
result=value*1.609

}

if(category==="time"){

if(from.value==="Seconds" && to.value==="Minutes")
result=value/60

if(from.value==="Minutes" && to.value==="Seconds")
result=value*60

}

if(category==="storage"){

if(from.value==="KB" && to.value==="MB")
result=value/1024

if(from.value==="MB" && to.value==="GB")
result=value/1024

}

document.getElementById("result").innerText="Result: "+result

}
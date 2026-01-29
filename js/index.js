function cambiar(){
    const nombre ='Marco'
    alert(`ahora desde archivo ${nombre}`)
}


const ecma = () => {
alert ('ahora con ecma6',j)
}

var i = 4
let j = 10 

var i = '4'
console.log('@@@ variables =>',i,j)

let isInLove = prompt('Estas enamorill@?')
console.log('@@@ isInLove => ', isInLove,typeof isInLove)

const suma = () => {
    let valor1=prompt('Introduce el primet valor')
    let valor2=prompt('introduce le segundo valor')
        let suma  = Number(valor1)+Number(valor2)
        const label =document.getElementById('suma')
        label.textContent = `El resultado es: ${suma}`
        console.log('@@@ suma =>',valor1,'+',valor2,'=', suma)
    if(suma > 100 && suma <199 ){
        console.log('@@mayor que 100',suma)
    }else if(suma<30){
        suma()
    }else if(suma===200){
        console.log('@@@ comparando igual a 200 con tipo de variable',suma,typeof suma)
    }
    }


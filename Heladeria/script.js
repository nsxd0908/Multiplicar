const SaborHe = document.getElementById("Sabor")
const Cantidad = document.getElementById("Cant")

const DatNom = document.getElementById("Nomsab")
const DatCant = document.getElementById("cant")
const DatPrecio = document.getElementById("tot")

const helado = document.getElementById("ImgHelado")


function cambio(){

    let valores = "0";
    
    if(SaborHe.value == "arequipe"){
    
        valores = "5000";
        pago = valores * DatCant.value
        helado.src = "./imagenes/arequipe.png"
        DatNom.innerText = "Sabor de helado: Arequipe"
        
    }else if(SaborHe.value == "chocolate"){
        
        valores = "7000";
        helado.src = "./imagenes/chocolate.png"
        DatNom.innerText = "Sabor de helado: Chocolate"
        
    }else if(SaborHe.value == "mint"){

        valores = "8000";
        helado.src = "./imagenes/mint.png"
        DatNom.innerText = "Sabor de helado: Menta"
        
    }else if(SaborHe.value == "vainilla"){
        
        valores = "5000";
        helado.src = "./imagenes/vanilla.png"
        DatNom.innerText = "Sabor de helado: Vainilla"
        
    }

    let pago = valores * Cantidad.value;
    DatCant.innerText = "Cantidad: " + Cantidad.value
    DatPrecio.innerText = "Total a pagar: " + pago
    
    
}

SaborHe.addEventListener("input", cambio)
Cantidad.addEventListener("input", cambio)
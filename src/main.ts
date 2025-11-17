import { getPais } from "./services/getPaisService";


const btn = document.getElementById("userNumber") as HTMLButtonElement;
const salida = document.getElementById("usuarios") as HTMLDivElement;

function getIdFromButton(): number | undefined{
    console.log("-----------------------------");
    console.log("Llamada a la funcionn GET ID FROM BUTTON" );
    console.log("-----------------------------");

    const input = prompt("Introduce un nuevo numero identificador de pais:");
    const id = Number(input);
    if(Number.isNaN(id)){
        alert("No has introducido un numero valido");
        return;
    }
    return id;
}

//Ejercicio 2

function findPais(id: number|undefined): void{
    console.log("-----------------------------");
    console.log("Llamada a la funcion FIND PAIS" );
    console.log("-----------------------------");
    getPais(id)
        .then((pais)=>{
            console.log("PROMISE RESOLVE, PASO POR EL THEN");
            console.log(pais,'pais');
            salida.textContent = 'El Pais buscado es: '+pais;
        })
        .catch((error)=>{
            console.log("PROMISE REJECT, PASO POR EL CATCH");
            console.log(error,'ERROR');
            salida.textContent=error;
        })
}

btn.addEventListener("click",()=>{
    console.log("-----------------------------");
    console.log("Evento de click en el boton" );
    console.log("-----------------------------");

    try{
        const id = getIdFromButton();
        findPais(id);
    }catch(error){
        const message = error instanceof Error ? error.message : "Error desconocido";
        salida.textContent=message;
    }
});
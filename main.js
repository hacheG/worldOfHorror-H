const $all = document.querySelectorAll("img");
const $uno = document.querySelector(".uno");
const $dos = document.querySelector(".dos");
const $tres = document.querySelector(".tres");

const $boton = document.querySelector("button");

$dos.addEventListener("animationstart", () => {
    console.log("animation start")
})

$boton.addEventListener("click", ()=>{
    // $boton.style.backgroundColor = "white";
    $dos.classList.add("anim-dos");
    $tres.classList.add("anim-tres");
})

let num = 0
// console.log($uno[num])
/*
setInterval(() => {
    // if ($uno.classList[1] === "on") {
    //     $uno.style.display = "none"
    //     $uno.classList.remove("on");
    //     $uno.classList.add("off");

    //     $dos.style.display = "inline"

    // } else {
    //     $uno.style.display = "inline"
    //     $uno.classList.remove("off");
    //     $uno.classList.add("on");

    //     $dos.style.display = "none"

    // }
    console.log($all[num]);
    $all[num].style.display = "none"
    num++
    if (num >= 3) {
        num = 0;
        $uno.style.display = "inline";
        $dos.style.display = "inline";
    }
}, 5000);
*/

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let opacidad = 0;
let test = "test";
const intervalo = setInterval( ()=> {
    ctx.globalAlpha = opacidad;
    // console.log(opacidad);
    ctx.fillStyle = "blue";
    ctx.fillRect(10, opacidad, 100, 100);
    conteo();
}, 100);

function conteo(){
    opacidad+=0.01
    if (opacidad >= 1){
        console.log(test)
        clearInterval(intervalo)
    }
}


ctx.fillStyle = "red";
ctx.fillRect(50, 50, 100, 100);
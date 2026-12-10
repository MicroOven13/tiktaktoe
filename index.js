let jatekos = "X"
let lepes = 1
let lista = ["_","_","_","_","_","_","_","_","_"]
let vege = false
let mezok = document.getElementsByClassName("kocka")
let szoveg = document.getElementById("soronlevo")
let gomb = document.getElementById("gomb")

for (let i = 0; i < mezok.length; i++) {
    mezok[i].addEventListener("click", kattintas)
    
}
function kattintas(event){
    let i = Number(event.target.id)
    console.log(lista)
    console.log(lista[i])
    if (lista[i] == "_") {
        if (lepes % 2 == 1) {
          event.target.textContent = "X"  
          lista[i] = "X"
          
        }
        else {
            event.target.textContent = "O"
            lista[i] = "O"
        }     
        lepes++;
        
    }
}
gomb.addEventListener("click", ujJatek)

function ujJatek (){
    lepes = 1
    jatekos = "X"

    for (let i = 0; i < mezok.length; i++) {
        mezok[i].textContent = ""
        lista[i] = "_"
    }
    szoveg.textContent = " Az X Játékos következik!"
}
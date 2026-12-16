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
    if (vege) {
        return
    }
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

        //ezek IS segitseggel vannak, nem volt mas otletem hogy lehetett volna ellenorizni, prbaltam lista rendezessel de nem jo
        let nyertes = ellenorizNyertest()
        if (nyertes) {
            vege = true
            szoveg.textContent = `${nyertes} játékos nyert!`
        }
        else if (lepes > 9) {
            vege = true
            szoveg.textContent = "Döntetlen!"
        }
        else {
            jatekos = lepes % 2 == 1 ? "X" : "O"
            szoveg.textContent = `A ${jatekos} játékos következik!`
        }
    }
}

function ellenorizNyertest() {
    let nyeroKombinaciok = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6]             
    ]

    for (let kombinacio of nyeroKombinaciok) {
        let [a, b, c] = kombinacio
        if (lista[a] !== "_" && lista[a] == lista[b] && lista[a] == lista[c]) {
            return lista[a] //ez segitseggel van megprobaltam 2 modszert semelyik nem volt jo
        }
    }
    return null
}

gomb.addEventListener("click", ujJatek)

function ujJatek(){
    lepes = 1;
    jatekos = "X"
    vege = false
    for (let i = 0; i < mezok.length; i++) {
        mezok[i].textContent = ""
        lista[i] = "_"
    }
    szoveg.textContent = " Az X játékos következik"
}
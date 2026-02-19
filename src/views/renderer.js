/*
Processo de Renderização
*/

const { app } = require("electron");

console.log("Processo de Renderização")
console.log(`Electron: ${api.verElectron()}`)

function openChild() {
    // console.log("teste")
    api.open()

}

function info(){
    api.info()
}

function warning(){
    api.warning()
}

function select(){
    api.select()
}

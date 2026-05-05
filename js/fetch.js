// =========================
// PASSAGGI DA FARE:
// =========================
// 1. creare funzione per ottenere dati,
// 2. creare la funzione creazione elementi html con i dati ottenuti.

const { createElement } = require("react");



//FUNZIONE CHIAMATA DATI

async function chiamataDati(url) {
    const risultato = await fetch(url)
    if(!risultato.ok) throw new Error(console.error('la ricerca non ha trovato nulla'));
    const dati = await risultato.json()

    return dati
}

async function inserisciFoto() {
    const foto = await chiamataDati('https://jsonplaceholder.typicode.com/photos')

    const limiteFoto = foto.slice(0, 10);

    limiteFoto.forEach(f => {
        const contenitore = document.getElementById('tutte-le-immagini')
        const div = createElement(div)
        div.classList.add('col-3')
        const creaTagImg = document.createElement('img');
        creaTagImg.src = f.url
        creaTagImg.alt = f.title
        creaTagImg.className = 'rounded mx-auto d-block'
        div.append(creaTagImg)
        contenitore.append(div)
    })
    
}

inserisciFoto()
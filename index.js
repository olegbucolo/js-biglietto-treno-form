const form = document.getElementById('submitTicketData');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameUsername = document.getElementById('nameSurname').value;
    const kmToGo = parseFloat(document.getElementById('kmToGo').value)
    const ageRange = document.getElementById('ageRange').value;
    ;
    const renderContainer = document.getElementById('renderContainer');
    renderContainer.innerHTML += renderTicketData(nameUsername, kmToGo, ageRange);

})

// FUNZIONI UTILIZZATE
// funzione 
function calcTicketType(ageRange) {
    switch (ageRange) {
        case 'junior':
            return "Biglietto Junior";
        case 'senior':
            return "Biglietto Senior"
        default:
            return "Biglietto Standard";
    }
}

function calcCarrozza() {
    return Math.floor(Math.random() * 8 + 1)
}

function calcCodiceCP() {
    return Math.floor(Math.random() * (99000 - 11111) + 11111)
}

function calcTicketPrice(kmToGo, ageRange) {
    const pricePerKM = 0.21
    const discountJunior = 20
    const discountSenior = 40
    let price = kmToGo * pricePerKM;

    switch (ageRange) {
        case 'junior':
            price = price - (price / 100 * discountJunior)
            return price.toFixed(2)
        case 'senior':
            price = price - (price / 100 * discountSenior)
            return price.toFixed(2)
        default:
            return price.toFixed(2)
    }
}

function renderTicketData(nameUsername, kmToGo, ageRange) {
    console.log('nameSurname:', nameUsername, 'kmToGo:', kmToGo, 'age:', ageRange)

    let error;
    if (nameUsername == "") {
        console.log('aggiunti un nome e cognome valido')
        error = `
        <div class="error">
            <h2> Il nome e cognome che hai inserito non son validi</h2>
        </div>`
        return error
    }

    if (isNaN(kmToGo)) {
        console.log('compile the fields properly');

        error = `
        <div class="error">
            <h2> I km che hai inserito non son validi</h2>
        </div>`
        return error
    }

    const renderType = calcTicketType(ageRange);
    const renderCarrozza = calcCarrozza();
    const renderCP = calcCodiceCP();
    const renderPrice = calcTicketPrice(kmToGo, ageRange);

    const renderTr = `
    <tr>
        <td>${nameUsername}</td>
        <td>${renderType}</td>
        <td>${renderCarrozza}</td>
        <td>${renderCP}</td>
        <td>${renderPrice} €</td>
    </tr>`


    console.log(renderTr)
    return renderTr;
}
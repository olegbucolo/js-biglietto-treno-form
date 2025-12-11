const form = document.getElementById('submitTicketData');
form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const nameUsername = document.getElementById('nameSurname').value;
    const kmToGo = parseFloat(document.getElementById('kmToGo').value)
    const ageRange = document.getElementById('ageRange').value;
    renderTicketData(nameUsername, kmToGo, ageRange);    
})

// FUNZIONI UTILIZZATE

function calcTicketPrice(kmToGo, ageRange){
    const discountJunior = 20
    const discountSenior = 40


}

function renderTicketData(nameUsername, kmToGo, ageRange){
    console.log('nameSurname:', nameUsername,'kmToGo:', kmToGo, 'age:', ageRange)

    calcTicketPrice(kmToGo, ageRange);

    const renderContainer = document.getElementById('renderContainer');
    // const renderTr = 
    // `<tr>
    //     <td>${renderOffer}</td>
    //     <td>${renderCarrozza}</td>
    //     <td>${renderCPCode}</td>
    //     <td>${renderPrice}</td>
    // </tr>`
}
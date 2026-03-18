const inputNome = document.getElementById('searchInput');
const btnSearch = document.getElementById('searchButton');
const contactList = document.getElementById('results');

const contacts = [
    { nome: 'Carlos Silva', number: '(11) 98765-4321' },
    { nome: 'Maria Santos', number: '(21) 91234-5678' },
    { nome: 'Pedro Oliveira', number: '(31) 87654-3210' },
    { nome: 'Ana Costa', number: '(41) 99876-5432' },
];

function searchContacts() {
    for (const contact of contacts) {
        if (inputNome.value.toLowerCase() === contact.nome.toLowerCase()) {
            contactList.innerHTML = `
            <h3>Contato encontrado:</h3>
            <p><span>Nome:</span> ${contact.nome}</p>
            <p><span>Telefone:</span> ${contact.number}</p>`
            break
        } else {
            contactList.innerHTML = `
            <h3>Contato não encontrado:</h3> 
            <p>O contato ${inputNome.value} não foi encontrado na lista.</p>`
        }
    }
}
btnSearch.addEventListener('click', () => {
    searchContacts()
    contactList.style.display = 'block'
})
    // let i = 0; // inicia o array com o indice em 0
    // while (i < contacts.length) {
    //     const contact = contacts[i] //define qual vai ser o contato pelo indice
        
    //     if (inputNome.value.toLowerCase() === contact.nome.toLowerCase()) {
    //         contactList.innerHTML = `
    //         <h3>Contato encontrado:</h3>
    //         <p><span>Nome:</span> ${contact.nome}</p>
    //         <p><span>Telefone:</span> ${contact.number}</p>`
            
    //     }
    //     i++; // incrementa o indice para adicionar mais um contato
    //     if (!contact) {
    //         contactList.innerHTML = `
    //         <h3>Contato não encontrado:</h3> 
    //         <p>O contato ${inputNome.value} não foi encontrado na lista.</p>`
    //     }
    // }

//pegando a classe do botão mobile do html
const btnMobile = document.querySelector('.btn-mobile');
//pegando o id do menu do mu UL
const menu = document.getElementById('nav-links');
//pegando os icones do botão de abrir e fechar o menu
const icon= document.querySelector('.btn-mobile i')

//criando a função de click para o botão
btnMobile.addEventListener('click', () =>{
    /*Ao clicar no botao o a class toggle verifica se a classe existe.
    Se existe ele remove se não existir ele adiciona*/
    menu.classList.toggle('show');
    //adicionando ou removendo os icones
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');

})
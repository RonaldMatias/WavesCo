window.addEventListener('scroll', () =>{
 //pegando a header
 const header = document.getElementById('header')
    if(window.scrollY > 0){
        //adicionando a box shadown
        header.style.boxShadow = '-5px 23px 15px 2px rgba(24, 2, 128, 0.59)';
    }else{
        //retirando a box shawdow
        header.style.boxShadow = 'none';
    }

})
let swiper = new Swiper('.mySwiper', {
    
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    // toque/arraste
    simulateTouch: true,
    touchRatio: 1,

    // configuração padrão (mobile first)
    slidesPerView: 1,
    spaceBetween: 10,

    // breakpoints
    breakpoints: {
        640: {       // tablet
            slidesPerView: 2,
            spaceBetween: 20,
        },

        1024: {      // notebook
            slidesPerView: 3,
            spaceBetween: 25,
        },
    }
});
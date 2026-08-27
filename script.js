document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', e => {

        e.preventDefault();

        const alvo = document.querySelector(
            link.getAttribute('href')
        );

        if (alvo) {

            window.scrollTo({
                top: alvo.offsetTop - 60,
                behavior: 'smooth'
            });

        }

    });

});


const form = document.querySelector('.formulario');

if (form) {

    form.addEventListener('submit', e => {

        e.preventDefault();

        alert('✅ Mensagem enviada!');

        form.reset();

    });

}
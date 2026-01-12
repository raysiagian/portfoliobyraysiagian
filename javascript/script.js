// warna header berubah 

document.addEventListener('DOMContentLoaded', () => {
    const homeHeader = document.querySelector('.home-header');
    const hero = document.querySelector('.hero');

    console.log(homeHeader)

    if (!homeHeader || !hero) return;

    const observer = new IntersectionObserver(
        ([entry]) => {
            console.log('Hero kelihatan?', entry.isIntersecting);
            homeHeader.classList.toggle('scrolled', !entry.isIntersecting);
        },
        {
            threshold: 0
        }
    );

    observer.observe(hero);
});

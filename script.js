document.addEventListener('DOMContentLoaded', () => {
    const video = document.querySelector('.fox-video');
    const pictureBlock = document.querySelector('.hero-picture');

    // Функция запуска видео
    const playVideo = () => {
        video.currentTime = 0; // начинаем с начала
        video.play();
    };

    // Функция остановки видео и возврата к картинке
    const stopVideo = () => {
        video.pause();
        video.currentTime = 0;
    };

    // Отслеживаем движение мыши над блоком с картинкой
    pictureBlock.addEventListener('mousemove', (e) => {
        const rect = pictureBlock.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Область головы лисы (подберите под свою картинку):
        // примерно верхняя часть по центру
        const headLeft = rect.width * 0.25;   // отступ слева (25%)
        const headRight = rect.width * 0.65;  // отступ справа (65%)
        const headTop = rect.height * 0.15;   // отступ сверху (15%)
        const headBottom = rect.height * 0.45; // отступ снизу (45%)

        if (x >= headLeft && x <= headRight && y >= headTop && y <= headBottom) {
            playVideo();
        } else {
            stopVideo();
        }
    });

    // Если курсор ушёл с картинки вообще — останавливаем видео
    pictureBlock.addEventListener('mouseleave', stopVideo);
    // Глобальная функция для переиспользования на разных страницах
window.initReveal = function () {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('visible'));
        return;
    }

    revealEls.forEach(el => el.classList.add('js-ready'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
    });

    revealEls.forEach((el) => observer.observe(el));
};

document.addEventListener('DOMContentLoaded', () => {
    if (window.initReveal) window.initReveal();
});
});
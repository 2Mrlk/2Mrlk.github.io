document.addEventListener('DOMContentLoaded', () => {
    const particleContainer = document.getElementById('particle-container');

    // --- CONFIGURAÇÃO DAS PARTÍCULAS ---
    const PARTICLE_IMAGE_URL = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcCDCAtnL9hOBRB_aHA3rcFEkGzZicCJDC9g&s';    const NUMBER_OF_PARTICLES = 50; // Quantidade de partículas
    const MIN_SIZE = 10; // Tamanho mínimo da partícula em pixels
    const MAX_SIZE = 30; // Tamanho máximo da partícula em pixels
    const MIN_DURATION = 10; // Duração mínima da queda em segundos
    const MAX_DURATION = 20; // Duração máxima da queda em segundos
    const EMIT_AREA_HEIGHT_PERCENT = 30; // Porcentagem da altura do topo para emitir partículas
    // --- FIM DA CONFIGURAÇÃO ---

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particleContainer.appendChild(particle);

        const size = Math.random() * (MAX_SIZE - MIN_SIZE) + MIN_SIZE;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundImage = `url(${PARTICLE_IMAGE_URL})`;

        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * (window.innerHeight * (EMIT_AREA_HEIGHT_PERCENT / 100)); // Emite de uma área superior
        particle.style.left = `${startX}px`;
        particle.style.top = `${startY}px`;

        const duration = Math.random() * (MAX_DURATION - MIN_DURATION) + MIN_DURATION;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `-${Math.random() * duration}s`; // Para que as partículas já apareçam "caindo"

        // Variáveis CSS para animação de desvio lateral e rotação
        particle.style.setProperty('--random-x-offset', `${(Math.random() - 0.5) * 200}px`); // Desvio lateral
        particle.style.setProperty('--random-rotate', `${Math.random() * 360}deg`); // Rotação aleatória
    }

    // Cria as partículas iniciais
    for (let i = 0; i < NUMBER_OF_PARTICLES; i++) {
        createParticle();
    }

    // Opcional: Recriar partículas se a tela for redimensionada para ajustar posições
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            particleContainer.innerHTML = ''; // Limpa as partículas existentes
            for (let i = 0; i < NUMBER_OF_PARTICLES; i++) {
                createParticle();
            }
        }, 200); // Pequeno atraso para evitar recriação constante
    });
});
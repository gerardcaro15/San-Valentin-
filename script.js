document.addEventListener('DOMContentLoaded', function() {
    const bgMusic = document.getElementById('bgMusic');
    const heartButton = document.querySelector('.heart-button');
    
    // Estado inicial: música pausada
    let isPlaying = false;
    
    // Crear corazones flotantes
    createFloatingHearts();
});

function toggleMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const heartButton = document.querySelector('.heart-button');
    
    if (bgMusic.paused) {
        bgMusic.play();
        heartButton.textContent = '♥ Pausar';
        heartButton.style.background = 'linear-gradient(135deg, #ff6b9d, #ffa07a)';
    } else {
        bgMusic.pause();
        heartButton.textContent = '♥ Música';
        heartButton.style.background = 'linear-gradient(135deg, #ff1493, #ff69b4)';
    }
}

function createFloatingHearts() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('style', `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `);
    document.body.appendChild(svg);
    
    function createHeart() {
        const heart = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        heart.textContent = '♥';
        heart.setAttribute('x', Math.random() * window.innerWidth);
        heart.setAttribute('y', -30);
        heart.setAttribute('font-size', Math.random() * 20 + 10);
        heart.setAttribute('fill', `rgba(255, 105, 180, ${Math.random() * 0.5 + 0.3})`);
        heart.setAttribute('style', `
            animation: float ${Math.random() * 5 + 5}s linear;
            text-shadow: 0 0 10px rgba(255, 20, 147, 0.5);
        `);
        
        svg.appendChild(heart);
        
        setTimeout(() => heart.remove(), 6000);
    }
    
    // Agregar animación de flotación al documento
    if (!document.querySelector('style[data-hearts]')) {
        const style = document.createElement('style');
        style.setAttribute('data-hearts', 'true');
        style.textContent = `
            @keyframes float {
                to {
                    transform: translateY(${window.innerHeight + 50}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Crear corazones cada 500ms
    setInterval(createHeart, 500);
}

// Agregar efecto de clic en la imagen
document.addEventListener('click', function(e) {
    if (e.target.matches('.main-image')) {
        const rect = e.target.getBoundingClientRect();
        createClickHeart(e.clientX, e.clientY);
    }
});

function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.textContent = '♥';
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 30px;
        color: #ff1493;
        pointer-events: none;
        z-index: 1000;
        animation: floatUp 1.5s ease-out forwards;
        text-shadow: 0 0 10px rgba(255, 20, 147, 0.8);
    `;
    document.body.appendChild(heart);
    
    // Agregar animación si no existe
    if (!document.querySelector('style[data-click-hearts]')) {
        const style = document.createElement('style');
        style.setAttribute('data-click-hearts', 'true');
        style.textContent = `
            @keyframes floatUp {
                to {
                    transform: translateY(-100px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => heart.remove(), 1500);
}

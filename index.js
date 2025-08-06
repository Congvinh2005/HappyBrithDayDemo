// Chờ DOM load xong
document.addEventListener('DOMContentLoaded', function () {
    // Lấy các phần tử
    const startButton = document.getElementById('startButton');
    const cakeSection = document.getElementById('cakeSection');
    const photoGallery = document.getElementById('photoGallery');
    const birthdayMessage = document.getElementById('birthdayMessage');
    const magicButton = document.querySelector('.magic-button');
    const cake = document.querySelector('.cake');

    // Hiệu ứng âm thanh (tùy chọn)
    const playSound = (type) => {
        // Có thể thêm âm thanh sau nếu muốn
        console.log(`Playing ${type} sound effect`);
    };

    // Tạo hiệu ứng confetti
    const createConfetti = () => {
        const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#ff7675'];
        const confettiContainer = document.createElement('div');
        confettiContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        `;

        for (let i = 0; i < 50; i++) {
            const confettiPiece = document.createElement('div');
            confettiPiece.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
                transform: rotate(${Math.random() * 360}deg);
            `;
            confettiContainer.appendChild(confettiPiece);
        }

        document.body.appendChild(confettiContainer);

        // Xóa confetti sau 5 giây
        setTimeout(() => {
            document.body.removeChild(confettiContainer);
        }, 5000);
    };

    // Thêm CSS cho confetti fall
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confettiFall {
            0% {
                transform: translateY(-10px) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Xử lý click button khởi đầu
    magicButton.addEventListener('click', function () {
        playSound('magic');

        // Tạo hiệu ứng boom
        this.style.transform = 'scale(1.2)';
        this.style.background = 'radial-gradient(circle, #fff, #ff6b9d, #4ecdc4)';

        setTimeout(() => {
            // Ẩn button và hiện bánh sinh nhật
            startButton.classList.add('hidden');
            cakeSection.classList.remove('hidden');

            // Tạo confetti
            createConfetti();

            playSound('cake-appear');
        }, 800);
    });

    // Xử lý click bánh sinh nhật
    cake.addEventListener('click', function () {
        playSound('cake-click');

        // Hiệu ứng shake cho bánh
        this.style.animation = 'shake 0.5s ease-in-out';

        setTimeout(() => {
            // Hiện gallery ảnh
            photoGallery.classList.remove('hidden');

            // Tạo confetti lần 2
            createConfetti();

            playSound('photos-appear');

            // Hiện message sau 3 giây
            setTimeout(() => {
                birthdayMessage.classList.remove('hidden');
                playSound('birthday-message');

                // Tạo confetti lần 3
                setTimeout(() => {
                    createConfetti();
                }, 1000);

            }, 3000);

        }, 500);
    });

    // Thêm CSS cho shake animation
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0) scale(1); }
            25% { transform: translateX(-10px) scale(1.05); }
            75% { transform: translateX(10px) scale(1.05); }
        }
    `;
    document.head.appendChild(shakeStyle);

    // Hiệu ứng hover cho ảnh trong gallery
    document.addEventListener('click', function (e) {
        if (e.target.matches('.photo img')) {
            const photo = e.target.parentElement;
            photo.style.transform = 'scale(1.3) rotate(360deg)';
            photo.style.transition = 'transform 0.8s ease';

            setTimeout(() => {
                photo.style.transform = 'scale(1) rotate(0deg)';
            }, 800);

            // Tạo hiệu ứng tia sáng
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: absolute;
                font-size: 2rem;
                pointer-events: none;
                animation: sparkleEffect 1s ease-out forwards;
                top: ${e.clientY - 20}px;
                left: ${e.clientX - 20}px;
                z-index: 1000;
            `;

            document.body.appendChild(sparkle);

            setTimeout(() => {
                document.body.removeChild(sparkle);
            }, 1000);
        }
    });

    // Thêm CSS cho sparkle effect
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleEffect {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1.5) rotate(180deg);
                opacity: 0.8;
            }
            100% {
                transform: scale(2) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(sparkleStyle);

    // Hiệu ứng di chuyển chuột tạo particle
    let mouseTrail = [];
    document.addEventListener('mousemove', function (e) {
        // Tạo particle trail khi di chuyển chuột
        if (Math.random() > 0.9) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: radial-gradient(circle, #ff6b9d, transparent);
                border-radius: 50%;
                pointer-events: none;
                z-index: 999;
                top: ${e.clientY}px;
                left: ${e.clientX}px;
                animation: particleFade 1s ease-out forwards;
            `;

            document.body.appendChild(particle);

            setTimeout(() => {
                document.body.removeChild(particle);
            }, 1000);
        }
    });

    // Thêm CSS cho particle fade
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes particleFade {
            0% {
                transform: scale(1);
                opacity: 1;
            }
            100% {
                transform: scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);

    // Hiệu ứng thông điệp cuối
    setTimeout(() => {
        if (!birthdayMessage.classList.contains('hidden')) {
            // Tạo hiệu ứng pháo hoa cuối
            setInterval(() => {
                if (Math.random() > 0.7) {
                    createConfetti();
                }
            }, 3000);
        }
    }, 10000);

    // Console message cho developer
    console.log(`
    🎉 Chúc Mừng Sinh Nhật! 🎉
    ========================
    Website được tạo với nhiều tình yêu và animation đẹp mắt!
    Bởi: AI Assistant
    
    Các tính năng:
    ✨ Button ma thuật với hiệu ứng rainbow
    🎂 Bánh sinh nhật được vẽ bằng CSS thuần túy
    📸 Gallery ảnh với animation mượt mà
    🎈 Thông điệp chúc mừng với hiệu ứng chữ
    🎊 Confetti và particle effects
    
    Hãy thưởng thức! 🥳
    `);
});

// Hiệu ứng lấp lánh khi click
document.addEventListener('click', function (e) {
    createSparkles(e.clientX, e.clientY);
});

function createSparkles(x, y) {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = (x + Math.random() * 40 - 20) + 'px';
        sparkle.style.top = (y + Math.random() * 40 - 20) + 'px';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.color = getRandomColor();
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
}

function getRandomColor() {
    const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#fd79a8'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Thêm CSS animation cho sparkles
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
@keyframes sparkleAnimation {
    0% {
        transform: scale(0) rotate(0deg);
        opacity: 1;
    }
    50% {
        transform: scale(1.2) rotate(180deg);
        opacity: 0.8;
    }
    100% {
        transform: scale(0) rotate(360deg);
        opacity: 0;
    }
}
`;
document.head.appendChild(sparkleStyle);

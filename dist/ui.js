// визуальные и звуковые эффекты
// инициализация фоновой музыки
export const initMusic = (src, volume) => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = volume;
    audio.play().catch(() => {
        console.warn("Музыка запустится после взаимодействия пользователя.");
    });
};
// появление Эдварда при результате 17
export const showEdward = (imageSrc, soundSrc) => {
    const edward = document.createElement("img");
    edward.src = imageSrc;
    edward.style.position = "absolute";
    edward.style.right = "40px";
    edward.style.bottom = "20px";
    edward.style.height = "600px";
    edward.style.opacity = "0";
    edward.style.transition = "opacity 2s ease-in-out";
    document.body.appendChild(edward);
    const sound = new Audio(soundSrc);
    sound.volume = 1.0;
    sound.play();
    setTimeout(() => (edward.style.opacity = "1"), 100);
    setTimeout(() => {
        edward.style.opacity = "0";
        setTimeout(() => edward.remove(), 2000);
    }, 13000);
};

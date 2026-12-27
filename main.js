const main_character = document.getElementById('main_character');

const going_up_yue = new SpeechSynthesisUtterance('往上, Going up');
going_up_yue.lang = 'yue';

const number_map = {
    1: { zh: '一', en: 'first'},
    2: { zh: '二', en: 'second'},
    3: { zh: '三', en: 'third'},
    4: { zh: "四", en: "fourth" },
    5: { zh: "五", en: "fifth" },
    6: { zh: "六", en: "sixth" },
}

main_character.textContent = "G";

main_character.addEventListener('click', () => {
    main_character.textContent = "⬆︎";
    window.speechSynthesis.speak(going_up_yue);
    setTimeout(() => {
        random_number_generator(1, 6)
    }, 2000)
});

function random_number_generator(min, max) {
    const random_number = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log(random_number)

    const random_number_trans = number_map[random_number]

    const floor_speak = new SpeechSynthesisUtterance(`${random_number_trans.zh}樓, ${random_number_trans.en} floor. 請勿靠近升降機門, Stand clear of doors`);
    floor_speak.lang = 'yue';

    window.speechSynthesis.speak(floor_speak);
    main_character.textContent = random_number;

};
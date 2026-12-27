const main_character = document.getElementById('main_character');
const wrapper_blocking = document.querySelector('.wrapper_blocking');
const stand_clear_of_doors_area = document.getElementById('stand_clear_of_doors_area');

stand_clear_of_doors_area.style.display = 'none';

const going_up_yue = new SpeechSynthesisUtterance('往上, Going up');
going_up_yue.lang = 'yue';

const going_down_yue = new SpeechSynthesisUtterance('往下, Going down');
going_down_yue.lang = 'yue';

const ground_floor = new SpeechSynthesisUtterance('地下, Ground floor. 請勿靠近升降機門, Stand clear of doors');
ground_floor.lang = 'yue';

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
    wrapper_blocking.classList.add('is_disabled');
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

    stand_clear_of_doors_show()
    const floor_speak = new SpeechSynthesisUtterance(`${random_number_trans.zh}樓, ${random_number_trans.en} floor. 請勿靠近升降機門, Stand clear of doors`);
    floor_speak.lang = 'yue';

    window.speechSynthesis.speak(floor_speak);
    main_character.textContent = random_number;

    setTimeout(() => {
        main_character.textContent = "⬇︎";
        window.speechSynthesis.speak(going_down_yue);
    }, 6000)

    setTimeout(() => {
        main_character.textContent = "G";
        stand_clear_of_doors_show()
        window.speechSynthesis.speak(ground_floor);
    }, 8000)

    setTimeout(() => {
        wrapper_blocking.classList.remove('is_disabled');    
    }, 14000)
};

function stand_clear_of_doors_show() {
    setTimeout(() => {
        stand_clear_of_doors_area.style.display = 'block';  
    }, 2000)
    
    setTimeout(() => {
        stand_clear_of_doors_area.style.display = 'none';
    }, 6000)
}
const generateBtn = document.getElementById('generatebtn')
const resetBtn = document.getElementById('resetbtn')
const spellArea = document.getElementById('spellArea')
const ingredientsList= document.getElementById('ingredientsList').getElementsByTagName('li');

function getRandomInt(max){
  return Math.floor(Math.random()*max);
}

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

generateBtn.addEventListener('click', () => {
    let countdown = 3;
    spellArea.textContent = countdown;

    const intervalId = setInterval(() => {
        countdown--;
        if (countdown > 0) {
            spellArea.textContent = countdown;
        } else {
            clearInterval(intervalId);

            const randomIndex = getRandomInt(ingredientsList.length);
            const ingredient = ingredientsList[randomIndex].textContent;

            spellArea.textContent = `${ingredient} Spell!`;

            spellArea.style.backgroundColor = getRandomColor();
        }
    }, 1000);
});

resetBtn.addEventListener('click', () => {
    spellArea.textContent = 'Spell Area';
    spellArea.style.backgroundColor = '#fff';
});
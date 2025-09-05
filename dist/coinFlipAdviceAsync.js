import fetch from 'node-fetch';
// Simulate a coin flip with a Promise
const coinFlip = () => {
    return new Promise((resolve, reject) => {
        const result = Math.random() < 0.5 ? 'win' : 'lose';
        setTimeout(() => {
            if (result === 'win') {
                resolve('win');
            }
            else {
                reject('You lost the coin flip!');
            }
        }, 500);
    });
};
// Fetch random advice from API
const fetchAdvice = async (id) => {
    const response = await fetch(`https://api.adviceslip.com/advice/${id}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch advice: ${response.status}`);
    }
    const data = await response.json();
    return data.slip.advice;
};
// Main function
const playGame = async () => {
    try {
        const result = await coinFlip();
        console.log(`Coin flip result: ${result}`);
        const randomId = Math.floor(Math.random() * 200) + 1;
        const advice = await fetchAdvice(randomId);
        console.log(`💡 Advice: "${advice}"`);
    }
    catch (error) {
        console.error('❌', error);
    }
};
playGame();
//# sourceMappingURL=coinFlipAdviceAsync.js.map
import fetch from 'node-fetch';

// Define the shape of the API response
interface AdviceSlip {
  slip: {
    id: number;
    advice: string;
  };
}

// Simulate a coin flip with a Promise
const coinFlip = (): Promise<'win' | 'lose'> => {
  return new Promise((resolve, reject) => {
    const result = Math.random() < 0.5 ? 'win' : 'lose';
    setTimeout(() => {
      if (result === 'win') {
        resolve('win');
      } else {
        reject('You lost the coin flip!');
      }
    }, 500);
  });
};

// Fetch random advice from API
const fetchAdvice = async (id: number): Promise<string> => {
  const response = await fetch(`https://api.adviceslip.com/advice/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch advice: ${response.status}`);
  }

  const data = await response.json() as AdviceSlip;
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
  } catch (error) {
    console.error('❌', error);
  }
};

playGame();

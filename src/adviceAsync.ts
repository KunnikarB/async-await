// Type for Advice Slip API response
interface AdviceResponse {
  slip: {
    id: number;
    advice: string;
  };
}

// ✅ Fetch random advice with async/await
const fetchRandomAdvice = async (): Promise<void> => {
  try {
    const response = await fetch('https://api.adviceslip.com/advice');

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: AdviceResponse = await response.json();
    console.log(`Advice (ID: ${data.slip.id}): ${data.slip.advice}`);
  } catch (error) {
    console.error('Fetch error :', error);
  }
};


fetchRandomAdvice();

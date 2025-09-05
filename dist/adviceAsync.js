// ✅ Fetch random advice with async/await
const fetchRandomAdvice = async () => {
    try {
        const response = await fetch('https://api.adviceslip.com/advice');
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log(`Advice (ID: ${data.slip.id}): ${data.slip.advice}`);
    }
    catch (error) {
        console.error('Fetch error :', error);
    }
};
fetchRandomAdvice();
export {};
//# sourceMappingURL=adviceAsync.js.map
// ✅ Fetch random advice with async/await
const fetchRandomAdvice = async () => {
    try {
        const response = await fetch('https://api.adviceslip.com/advice', {
            cache: 'no-store',
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log(`Random Advice (ID: ${data.slip.id}): ${data.slip.advice}`);
    }
    catch (error) {
        console.error('Fetch error (random):', error);
    }
};
// 🔹 Example usage
fetchRandomAdvice();
export {};
//# sourceMappingURL=adviceSlipeAsync.js.map
const coinFlip = () => {
    return new Promise((resolve, reject) => {
        const result = Math.random() < 0.5;
        result ? resolve('You win') : reject('You lose');
    });
};
const coinFlipAsync = async () => {
    try {
        const message = await coinFlip();
        console.log(message);
    }
    catch (error) {
        console.error(error);
    }
};
coinFlipAsync();
export {};
//# sourceMappingURL=coinFlipAsync.js.map
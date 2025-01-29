export const guessAValueBetween = (min, max) => {
	const randomNumber = Math.floor(Math.random() * (max - min + 1) + min);
	console.log();

	return randomNumber === min
		? randomNumber + 1
		: randomNumber === max
		? randomNumber - 1
		: randomNumber;
};

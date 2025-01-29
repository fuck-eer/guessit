import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Nav from "../components/Nav";
import GuessBox from "../components/GuessBox";
import ListBox from "../components/ListBox";
import Button from "../components/Button";
import { guessAValueBetween } from "../util/helper";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";

const GamePage = ({ replayGame, enteredValue }) => {
	const [listItems, setListItems] = useState([]);
	const [guessedValue, setGuessedValue] = useState("");
	const [minValue, setMinValue] = useState(1);
	const [maxValue, setMaxValue] = useState(100);

	useEffect(() => {
		setGuessedValue(guessAValueBetween(minValue, maxValue));
	}, [minValue, maxValue]);

	const isHigher = () => {
		setListItems((prev) => [...prev, { id: uuidv4(), value: guessedValue }]);
		setMinValue(guessedValue);
	};
	const isLower = () => {
		setListItems((prev) => [...prev, { id: uuidv4(), value: guessedValue }]);
		setMaxValue(guessedValue);
	};

	const onResetGame = () => {
		setGuessedValue("");
		setListItems([]);
		setMinValue(1);
		setMaxValue(100);
		replayGame();
	};

	return (
		<View style={styles.container}>
			<Nav tries={enteredValue} />
			<GuessBox
				isHigher={isHigher}
				isLower={isLower}
				value={guessedValue}
				enteredValue={enteredValue}
			/>
			<ListBox enteredValue={enteredValue} listItems={listItems} />
			{guessedValue === enteredValue && (
				<View style={styles.buttonContainer}>
					<Button isReplay buttonText={"Replay"} onPress={onResetGame} />
				</View>
			)}
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		paddingVertical: 36,
		paddingHorizontal: 24,
		paddingBottom: 10,
		flex: 1,
	},
	buttonContainer: {
		width: "50%",
		alignSelf: "center",
	},
});

export default GamePage;

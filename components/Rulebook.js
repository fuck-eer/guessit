import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Rulebook = () => {
	return (
		<View style={styles.container}>
			<Text style={styles.h2}>RuleBook</Text>
			<View style={styles.listContainer}>
				<Text style={styles.h3}>
					1. Select a number from 10 - 99 and submit
				</Text>
				<Text style={styles.h3}>
					2. Then Phone will try to guess the number you entered
				</Text>
				<Text style={styles.h3}>
					3. Then all you have to day is say high or low until it gets it right
				</Text>
				<Text style={styles.h3}>
					4. Try to guess keep the no. of tries to the minimum
				</Text>
			</View>
		</View>
	);
};

const styles = new StyleSheet.create({
	h2: {
		fontFamily: "jaro",
		fontSize: 32,
		textAlign: "center",
		textShadowRadius: 3,
		color: "#414141",
		textShadowColor: "#000000",
	},
	h3: {
		fontFamily: "jaro",
		fontSize: 16,
		textAlign: "start",
		color: "#414141",
	},
	listContainer: {
		flexDirection: "column",
		alignItems: "stretch",
		justifyContent: "start",
		gap: 16,
	},
	container: {
		fontFamily: "jaro",
		justifyContent: "center",
		alignItems: "center",
		borderWidth: 1,
		gap: 16,
		boxShadow: "0px -3px 5px #212121",
		borderColor: "#414141",
		borderRadius: 10,
		paddingHorizontal: 16,
		paddingTop: 20,
		paddingBottom: 24,
		backgroundColor: "#191919",
	},
});

export default Rulebook;

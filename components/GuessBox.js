import React from "react";
import { StyleSheet, Text, View } from "react-native";
import SplitButtons from "./SplitButtons";

const GuessBox = ({ value, isHigher, isLower, enteredValue }) => {
	return (
		<View style={styles.container}>
			<Text style={styles.h6}>{value}</Text>
			{enteredValue === value ? (
				<></>
			) : (
				<SplitButtons isHigher={isHigher} isLower={isLower} />
			)}
		</View>
	);
};

const styles = StyleSheet.create({
	h6: {
		fontFamily: "jaro",
		fontSize: 120,
		textAlign: "center",
		color: "#be03fd",
	},
	container: {
		alignItems: "center",
		justifyContent: "center",
		flex: 1,
		gap: 16,
	},
});

export default GuessBox;

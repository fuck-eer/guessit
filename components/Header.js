import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Header = () => {
	return (
		<View style={styles.container}>
			<Text style={styles.h1}>
				Gu<Text style={styles.purple}>ess</Text> It
			</Text>
			<Text style={styles.h3}>
				A useless, boring game of randomness and luck
			</Text>
		</View>
	);
};

const styles = new StyleSheet.create({
	h1: {
		fontSize: 64,
		textAlign: "center",
		color: "#f1f1f1",
		fontFamily: "jaro",
	},
	purple: {
		color: "#be03fd",
		fontFamily: "jaro",
	},
	h3: {
		fontSize: 16,
		textAlign: "center",
		color: "#f1f1f1",
		fontFamily: "jaro",
	},
	container: {
		fontFamily: "jaro",
		justifyContent: "center",
		alignItems: "center",
	},
});

export default Header;

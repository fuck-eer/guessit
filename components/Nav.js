import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Nav = ({ tries }) => {
	return (
		<View style={styles.container}>
			<Text style={styles.h1}>
				Gu<Text style={styles.purple}>ess</Text> It
			</Text>
			<Text style={styles.h3}>{tries}</Text>
		</View>
	);
};

const styles = new StyleSheet.create({
	h1: {
		fontSize: 24,
		textAlign: "center",
		color: "#f1f1f1",
		fontFamily: "jaro",
	},
	purple: {
		color: "#be03fd",
		fontFamily: "jaro",
	},
	h3: {
		fontSize: 20,
		textAlign: "center",
		color: "#be03fd",
		fontFamily: "jaro",
	},
	container: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		width: "100%",
	},
});

export default Nav;

import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const Button = ({ onPress, buttonText, isReplay }) => {
	return (
		<Pressable android_ripple={{ color: "#000000" }} onPress={onPress}>
			<View style={isReplay ? styles.container_replay : styles.container}>
				<Text style={styles.h6}>{buttonText}</Text>
			</View>
		</Pressable>
	);
};

const styles = new StyleSheet.create({
	h6: {
		fontFamily: "jaro",
		fontSize: 16,
		textAlign: "center",
		color: "#f1f1f1",
	},
	container: {
		backgroundColor: "#be03fd",
		padding: 16,
		width: "100%",
		borderRadius: 0,
		borderBottomRightRadius: 6,
		borderBottomLeftRadius: 6,
		borderWidth: 1,
		borderColor: "#f1f1f1",
		alignItems: "center",
		justifyContent: "center",
		gap: 16,
	},
	container_replay: {
		backgroundColor: "#be03fd20",
		padding: 16,
		width: "100%",
		borderRadius: 10,
		borderWidth: 1,
		borderColor: "#f1f1f1",
		alignItems: "center",
		justifyContent: "center",
		gap: 16,
	},
});

export default Button;

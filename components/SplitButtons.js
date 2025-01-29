import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const SplitButtons = ({ isHigher, isLower }) => {
	return (
		<View style={styles.container}>
			<Pressable
				onPress={isHigher}
				style={styles.button_success_w}
				android_ripple={{ color: "#000000" }}
			>
				<View style={styles.button_success}>
					<Text style={styles.h6_success}>High</Text>
				</View>
			</Pressable>
			<Pressable
				onPress={isLower}
				style={styles.button_fail_w}
				android_ripple={{ color: "#000000" }}
			>
				<View style={styles.button_fail}>
					<Text style={styles.h6_fail}>Low</Text>
				</View>
			</Pressable>
		</View>
	);
};

const styles = new StyleSheet.create({
	h6_success: {
		fontFamily: "jaro",
		fontSize: 20,
		textAlign: "center",
		color: "#B6D9A1",
	},
	h6_fail: {
		fontFamily: "jaro",
		fontSize: 20,
		textAlign: "center",
		color: "#FF5050",
	},
	container: {
		alignSelf: "center",
		width: "75%",
		flexDirection: "row",
		justifyContent: "flex-start",
		alignItems: "center",
		gap: 0,
	},
	button_success_w: {
		width: "50%",
	},
	button_fail_w: {
		width: "50%",
	},
	button_success: {
		borderRadius: 6,
		borderWidth: 1,
		borderColor: "#f1f1f1",
		paddingVertical: 10,
		paddingHorizontal: 24,
		borderTopRightRadius: 0,
		borderBottomRightRadius: 0,
		backgroundColor: "#B6D9A120",
	},
	button_fail: {
		borderRadius: 6,
		borderWidth: 1,
		borderColor: "#f1f1f1",
		paddingVertical: 10,
		paddingHorizontal: 24,
		borderTopLeftRadius: 0,
		borderBottomLeftRadius: 0,
		borderLeftWidth: 0,
		backgroundColor: "#ff505020",
	},
});

export default SplitButtons;

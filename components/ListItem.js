import React from "react";
import { StyleSheet, Text, View } from "react-native";

const ListItem = ({ value, tryNumber, enteredValue }) => {
	return (
		<View
			style={{
				...styles.container,
				...(enteredValue === value
					? styles.isEqual
					: enteredValue > value
					? styles.isHigh
					: styles.isLow),
			}}
		>
			<Text
				style={{
					...styles.h6,
					...(enteredValue === value
						? styles.isEqual
						: enteredValue > value
						? styles.isHigh
						: styles.isLow),
				}}
			>
				Try {tryNumber}
			</Text>
			<Text
				style={{
					...styles.h6,
					...(enteredValue === value
						? styles.isEqual
						: enteredValue > value
						? styles.isHigh
						: styles.isLow),
				}}
			>
				{value}
			</Text>
		</View>
	);
};

const styles = new StyleSheet.create({
	h6: {
		fontFamily: "jaro",
		fontSize: 20,
		color: "#414141",
	},
	container: {
		width: "100%",
		marginBottom: 16,
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		gap: 16,
		paddingVertical: 16,
		paddingHorizontal: 24,
		borderWidth: 1,
		borderRadius: 10,
		borderColor: "#414141",
	},
	isHigh: {
		color: "#B6D9A1",
		borderColor: "#B6D9A1",
		// backgroundColor: "#B6D9A120",
	},
	isLow: {
		color: "#ff5050",
		borderColor: "#ff5050",
		// backgroundColor: "#ff505020",
	},
	isEqual: {
		color: "#BE03FD",
		borderColor: "#BE03FD",
		// backgroundColor: "#BE03FD20",
	},
});

export default ListItem;

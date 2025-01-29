import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import Button from "./Button";

const Textbox = ({ onInputSubmit }) => {
	const [numberEntered, setNumberEntered] = useState("");

	const onInputChange = (value) => {
		setNumberEntered(value);
	};
	return (
		<View style={styles.container}>
			<TextInput
				value={numberEntered}
				onChangeText={(e) => {
					if (!parseInt(e) && e !== "") {
						return;
					}
					if ((parseInt(e) > 99 || parseInt(e) < 1) && e !== "") {
						return;
					}
					onInputChange(e);
				}}
				style={styles.textBox}
			/>
			<Button
				buttonText={"Submit"}
				onPress={() => {
					onInputSubmit(numberEntered);
				}}
			/>
		</View>
	);
};

const styles = new StyleSheet.create({
	textBox: {
		fontFamily: "jaro",
		fontSize: 56,
		textAlign: "center",
		color: "#be03fd",
		borderWidth: 1,
		borderBottomWidth: 0,
		borderColor: "#f1f1f1",
		borderRadius: 0,
		borderTopLeftRadius: 6,
		borderTopRightRadius: 6,
		paddingHorizontal: 16,
		paddingVertical: 16,
		backgroundColor: "#191919",
	},
	container: {
		fontFamily: "jaro",
		width: "50%",
		justifyContent: "center",
		alignItems: "stretch",
	},
});

export default Textbox;

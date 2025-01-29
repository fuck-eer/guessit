import React from "react";
import { StyleSheet, View } from "react-native";
import Header from "../components/Header";
import Textbox from "../components/Textbox";
import Rulebook from "../components/Rulebook";

const MainPage = ({ enteredValue, onInputSubmit }) => {
	return (
		<View style={styles.container}>
			<View style={styles.mainContainer}>
				<Header />
				<Textbox enteredValue={enteredValue} onInputSubmit={onInputSubmit} />
			</View>
			<Rulebook />
		</View>
	);
};

const styles = StyleSheet.create({
	mainContainer: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		gap: 44,
		width: "100%",
	},
	container: {
		paddingVertical: 36,
		paddingHorizontal: 24,
		flex: 1,
		alignItems: "center",
		justifyContent: "space-between",
	},
});
export default MainPage;

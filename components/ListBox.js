import React from "react";
import { FlatList, ScrollView, StyleSheet, View } from "react-native";
import ListItem from "./ListItem";

const ListBox = ({ listItems, enteredValue }) => {
	return (
		<View style={styles.container}>
			<FlatList
				alwaysBounceVertical
				data={listItems}
				renderItem={({ item, index }) => (
					<ListItem
						value={item.value}
						enteredValue={enteredValue}
						tryNumber={index + 1}
					/>
				)}
				keyExtractor={(item) => item.id}
			/>
			{/* <ScrollView>
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
				<ListItem value={"1"} tryNumber={"1"} />
			</ScrollView> */}
		</View>
	);
};

const styles = new StyleSheet.create({
	container: {
		flex: 1,
		borderTopWidth: 2,
		borderTopColor: "#414141",
		paddingHorizontal: 12,
		paddingVertical: 16,
		alignItems: "center",
		justifyContent: "center",
	},
});

export default ListBox;

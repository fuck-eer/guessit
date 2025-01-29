import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { useFonts } from "expo-font";
import * as ScreenSplash from "expo-splash-screen";
import { useCallback, useState } from "react";
import MainPage from "./pages/MainPage";
import GamePage from "./pages/GamePage";

ScreenSplash.preventAutoHideAsync();

export default function App() {
	const [enteredValue, setEnteredValue] = useState("");
	const onInputSubmit = (value) => {
		if (value) {
			setEnteredValue(value);
		}
	};
	const replayGame = () => {
		setEnteredValue("");
	};
	const [isLoaded] = useFonts({
		jaro: require("./assets/fonts/Jaro.ttf"),
	});

	const handleOnLayout = useCallback(async () => {
		if (isLoaded) {
			await ScreenSplash.hideAsync(); //hide the splashscreen
		}
	}, [isLoaded]);

	if (!isLoaded) {
		return null;
	}

	return (
		<>
			<View onLayout={handleOnLayout}></View>
			<StatusBar style='auto' />
			{enteredValue ? (
				<GamePage
					replayGame={replayGame}
					enteredValue={parseInt(enteredValue)}
				/>
			) : (
				<MainPage onInputSubmit={onInputSubmit} />
			)}
		</>
	);
}

const styles = StyleSheet.create({});

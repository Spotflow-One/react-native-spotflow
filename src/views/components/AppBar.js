import {StyleSheet, View} from "react-native";
import SpotflowColors from "../utils/SpotflowColors";

function AppBar({icon}) {
    return (
        <View style={styles.appBarStyle}>
            {icon}
        </View>
    )
}

const styles = StyleSheet.create({
    appBarStyle: {
        height: 70,
        backgroundColor: SpotflowColors.primary5,
        width: '100%'
    }
})

export default AppBar
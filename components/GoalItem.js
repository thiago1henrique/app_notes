import {View, StyleSheet, Text, Pressable} from "react-native";

export default function GoalItem(props) {

    return (

        <View style={styles.goalItem}>
            <Pressable
                android_ripple={{color: '#4e08bb'}}
                onPress={props.onDeleteItem.bind(this, props.id)}
                style={({pressed}) => pressed && styles.pressItem}
            >
                <Text style={styles.goalItemText}>{props.text}</Text>
            </Pressable>
        </View>

    )
}

const styles = StyleSheet.create({
    goalItem: {
        margin: 8,
        borderRadius: 6,
        backgroundColor: '#5e08cc',
        overflow: 'hidden',
    },

    pressItem: {
        opacity: 0.5
    },

    goalItemText: {
        color: '#fff',
        padding: 8,
    }
})
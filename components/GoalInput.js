import {Button, TextInput, View, StyleSheet, Modal, Image} from "react-native";
import {useState} from "react";

export default function GoalInput(props) {
    const [entretdGoalText, setEntredtGoalText] = useState('');

    function goalInputHandler(event) {
        setEntredtGoalText(event)
    }

    function addGoalHandler() {
        props.onAddGoal(entretdGoalText);
        setEntredtGoalText('');
    }

    return (
        <Modal visible={props.visible} animationType={'slide'}>
            <View style={styles.inputContainer}>
                <Image style={styles.image} source={require('../assets/goal.png')} />
                <TextInput style={styles.textInput}
                           placeholder={'Entre com a nota'}
                           onChangeText={goalInputHandler}
                           value={entretdGoalText}
                />
                <View style={styles.buttonContainer}>
                    <View style={styles.button}>
                        <Button title={'Add Goal'} onPress={addGoalHandler} color={'#b180f0'}/>
                    </View>
                    <View style={styles.button}>
                        <Button title={'Cancel'} onPress={props.onCancel} color={'#f31282'}/>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    inputContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#311b6b',
    },
    textInput: {
        borderWidth: 1,
        borderColor: '#e4d0ff',
        backgroundColor: '#e4d0ff',
        borderRadius: 6,
        width: '100%',
        marginRight: 8,
        padding: 12,
        color: '#120438',
    },

    buttonContainer: {
        flexDirection: 'row',
    },
    button: {
        marginTop: 8,
        width: '100',
        marginHorizontal: 8,
    },

    image: {
        width: '100',
        height: '100',
        margin: 20,
    }
})
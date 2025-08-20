import {StyleSheet, View, FlatList, Button} from 'react-native';
import { StatusBar} from "expo-status-bar";
import {useState} from "react";

import GoalItem from "./components/GoalItem.js";
import GoalInput from "./components/GoalInput.js";

export default function App() {
    const [courseGoals, setCourseGoals] = useState([]);
    const [modalIsVisible, setModalIsVisible] = useState(false);

    function startAddGoalHandler() {
        setModalIsVisible(true);
    }

    function endAddGoalHandler() {
        setModalIsVisible(false);
    }

    function addGoalInputHandler(enteredGoalText) {
        setCourseGoals(
            currentCourseGoals => [
                ...currentCourseGoals,
                {text: enteredGoalText, id: Math.random().toString()}
            ]
        );
        setModalIsVisible(false);
    }

    function deleteGoalHandler(id) {
        setCourseGoals(currentCourseGoals => currentCourseGoals.filter(goal => goal.id !== id));
    }

    return (
        <>
            <StatusBar style="light" backgroundColor="white"></StatusBar>
            <View style={styles.appContainer}>

                <Button title={'Add new goal'} color={'#5e0acc'} onPress={startAddGoalHandler}/>
                <GoalInput onAddGoal={addGoalInputHandler} visible={modalIsVisible} onCancel={endAddGoalHandler}/>

                <View style={styles.goalsContainer}>
                    <FlatList data={courseGoals} renderItem={(itemData) => {
                        return (
                            <GoalItem text={itemData.item.text} id={itemData.item.id} onDeleteItem={deleteGoalHandler}/>
                        )
                    }}
                              keyExtractor={(item, index) => item.id}
                    />
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    appContainer: {
        paddingTop: 50,
        paddingHorizontal: 16,
        flex: 1,
    },

    goalsContainer: {
        flex: 10,
    }
});

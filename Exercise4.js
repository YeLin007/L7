// Exercise4
import React from "react";
import {View, Text, StyleSheet} from 'react-native';


const styles = StyleSheet.create({
    parent: {
        flex: 1,
        backgroundColor: "whitesmoke",
        marginTop: 30,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
    },
    child: {
        width: 80,
        height: 80,
        marginHorizontal: 10,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 4,
    },
    label: {
        color: "#1f2a44",
        fontSize: 14,
        fontWeight: "600",
    },
});

const Exercise4 = () => {
    return (
        <View style={styles.parent}>
            <View style={[styles.child, { backgroundColor: "skyblue" }]}>
                <Text style={styles.label}>Square 1</Text>
            </View>

            <View style={[styles.child, { backgroundColor: "green" }]}>
                <Text style={styles.label}>Square 2</Text>
            </View>

            <View style={[styles.child, { backgroundColor: "red" }]}>
                <Text style={styles.label}>Square 3</Text>
            </View>
        </View>
    );
};
export default Exercise4;
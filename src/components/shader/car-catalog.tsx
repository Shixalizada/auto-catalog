import { FlatList, StyleSheet, Text, View } from "react-native";
import { layoutTheme } from "../../../constants/theme";
import { carModels } from "../../data/car-models";
import CarDetailsCard from "./car-details-card";
import { useState } from "react";
import { CarModel } from "@/types/car-model.types";

export default function CarCatalog() {

    const[refleshm, setReflesh] = useState(false)

    const shuffleCarModels = (array:CarModel[]) => {
        const shuffled = [...array].sort(() => Math.random() - 0.5);
    }

    const [cars,setCars] = useState(()=> shuffleCarModels(carModels))

    const onReflesh = ()=>{
        setReflesh(true)
        setCars(shuffleCarModels(carModels))
        setTimeout(()=>{
            setReflesh(false)
        }, 1000)
    }
    
    return (

        <View style={styles.carListContainer}>
            <Text style={styles.carListTitle}>Cars Available Near You</Text>
            <FlatList
                data={carModels}
                renderItem={({ item }) => <CarDetailsCard car={item} />}
                refreshing={refleshm}
                onRefresh={onReflesh}
                contentContainerStyle={styles.carListContentContainer}
                numColumns={2}

            />
        </View>


    )

}

const styles = StyleSheet.create({
    carListContainer: {
        paddingHorizontal: 16,
        paddingVertical: 8,

    },
    carListContentContainer: {
        gap: 8,
    },
    carListTitle: {
        fontFamily: layoutTheme.fonts.hind.regular,
        fontSize: 24,
        color: "#000",
        marginVertical: 16,
        marginLeft: 8,

    },
})



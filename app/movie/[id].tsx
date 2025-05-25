import {View, Text, ScrollView, Image, StyleSheet} from 'react-native'
import React, {Component, useEffect} from 'react'
import {useLocalSearchParams} from "expo-router";
import {fetchDetails} from "@/services/api";
import useFetch from "@/services/useFetch";
import ImageColors from "react-native-image-colors";






const MovieDetails = () => {
    const { id } = useLocalSearchParams();
    const { data: movie, loading } = useFetch(() => fetchDetails(id as string));
    const [borderColor, setBorderColor] = React.useState<string>('#6366f1');

    useEffect(() => {
        const extractColors = async () => {
            if(movie?.poster_path){
                try{
                    const imageUri = `https://image.tmdb.org/t/p/w500${movie?.poster_path}`;
                    const colors = await ImageColors.getColors(imageUri, {
                        fallback: '#6366f1',
                        cache: true,
                        key: imageUri,
                        });
                    let dominantColor = '#6366f1';

                    if (colors.platform === 'android'){
                        dominantColor = colors.dominant || colors.vibrant
                    } else if (colors.platform === 'ios'){
                        dominantColor = colors.primary || colors.background
                    }

                    setBorderColor(dominantColor); //set border color based on platform
                    console.log(dominantColor);
                } catch (error){
                    console.log(error)
                    setBorderColor('#6366f1'); //keep border color default on error
                }
            }
        };
        extractColors();
    }, [movie?.poster_path]); //run when poster changes

    return (
        <View className="bg-primary flex-1">
            <ScrollView contentContainerStyle={{paddingBottom: 80}}>

                {/*Poster w/ dynamic border*/}
                <View className="items-center">
                    <View
                        style={{
                            borderWidth: 4,
                            borderColor: borderColor,
                            borderRadius: 12,
                            padding: 2,
                        }}
                    >
                    <Image
                        source={{uri:`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}}
                        className="rounded-lg w-[330px] h-[530px]"
                        resizeMode="stretch" />
                    </View>
                </View>

                {/*Title, check if movie is Adult*/}
                <View className="flex-col items-center mt-5 px-5">
                    {movie?.adult ? (
                        <Text  className="text-center text-indigo-300 font-bold text-3xl" numberOfLines={1}>{movie?.title}
                            <Text className="text-red-600 text-3xl"> 18+</Text>
                        </Text>
                    ) : (
                        <Text  className="text-center text-indigo-300 font-bold text-3xl" numberOfLines={1}>{movie?.title}</Text>
                    )}
                </View>


                {/*About header*/}
                <View className="flex-col mt-5 items-start ">
                    <Text className="text-indigo-100 font-semibold px-7 text-2xl">About {movie?.title} {"\n"}
                        <Text className="text-indigo-100 text-lg">{movie?.overview} {"\n \n"}</Text>
                    </Text>
                </View>

                {/*Producer*/}
                <View className="flex-col items-start px-7">
                    <Text className="text-teal-100 text-xl font-bold">{"Production Company: "}
                        <Text className="text-teal-100 text-lg font-semibold">{movie?.production_companies?.[0]?.name}</Text>
                    </Text>

                </View>

                {/*Genre*/}
                <View className="flex-col items-start px-7">
                    <Text style={{color: ''}} className="text-xl font-bold">{"Genre(s): "}
                        <Text className="text-teal-100 text-lg font-semibold">{movie?.genres?.[0]?.name}</Text>
                    </Text>

                </View>

            </ScrollView>

        </View>
    )
}
    export default MovieDetails;

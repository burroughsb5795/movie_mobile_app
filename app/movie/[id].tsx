import {View, Text, ScrollView, Image} from 'react-native'
import React from 'react'
import {useLocalSearchParams} from "expo-router";
import {fetchDetails} from "@/services/api";
import useFetch from "@/services/useFetch";


const MovieDetails = () => {
    const { id } = useLocalSearchParams();
    const { data: movie, loading } = useFetch(() => fetchDetails(id as string));
    return (
        <View className="bg-primary flex-1">
            <ScrollView contentContainerStyle={{paddingBottom: 80}}>

                {/*Poster*/}
                <View>
                    <Image source={{uri:`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}} className="w-full h-[550px]" resizeMode="stretch" />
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
                    <Text className="text-xl color:#F0F8 font-bold">{"Genre(s): "}
                        <Text className="text-teal-100 text-lg font-semibold">{movie?.genres?.[0]?.name}</Text>
                    </Text>

                </View>

            </ScrollView>

        </View>
    )
}
    export default MovieDetails;

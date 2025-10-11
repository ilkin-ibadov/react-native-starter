import { useEffect } from 'react';
import { View, Text, Dimensions, TouchableOpacity } from 'react-native'
import FastImage from 'react-native-fast-image'
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useMMKVBoolean } from 'react-native-mmkv';

const Onboarding = () => {
    const [isOnboardingCompleted, setIsOnboardingCompleted] = useMMKVBoolean('isOnboardingCompleted');
    const screenHeight = Dimensions.get('screen').height;
    const animatedHeight = useSharedValue(screenHeight); // Initial height

    const animatedStyle = useAnimatedStyle(() => {
        return {
            height: animatedHeight.value,
        };
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            animatedHeight.value = withSpring(500);
        }, 2000);

        return () => clearTimeout(timer); // Cleanup on unmount
    }, [])


    return (
        <View className="flex-1 bg-red-950">
            <Animated.View style={animatedStyle} className="justify-center items-center bg-white rounded-b-3xl">
                <FastImage
                    style={{ width: 180, height: 180 }}
                    source={require('../assets/images/opening.gif')}
                // resizeMode={FastImage.resizeMode.cover}
                />
            </Animated.View>
            <View className='flex-1 justify-between pb-14'>
                <View>
                    <Text className="text-center text-3xl font-semibold text-white mt-20">Welcome to Demo App</Text>
                    <Text className="text-center text-lg text-white mt-4 px-8">Your gateway to seamless experiences. Let's get started!</Text>
                </View>
                <TouchableOpacity onPress={() => setIsOnboardingCompleted(true)}>
                    <Text className='text-center text-white bg-red-800 mx-4 py-4 rounded-xl text-xl'>Get Started</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default Onboarding

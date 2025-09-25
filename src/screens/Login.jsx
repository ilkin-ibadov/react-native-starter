import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useState } from 'react'
import { useMMKVBoolean, useMMKVString } from 'react-native-mmkv';
import {setToken, setRefreshToken} from '../utils/store.js';
import axios from 'axios';

const Login = () => {
    const [formdata, setFormdata] = useState({})
    const [showPassword, setShowPassword] = useState(false)
    const [isAuthenticated, setIsAuthenticated] = useMMKVBoolean('isAuthenticated');

    const handleInput = (text, type) => {
        setFormdata(prevState => ({
            ...prevState,
            [type]: text
        }))
    }

    const handleLogin = async () => {
        try {
            const { data } = await axios.post('https://lvn-invoicer-api.runasp.net/api/user/login', formdata);
            setToken(data.accessToken)
            setRefreshToken(data.refreshToken)
        } catch (error) {
            console.error('Login error:', error);
        }
    }

    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        }}>
            <Text style={{ fontSize: 24, fontWeight: '600' }}>Login</Text>
            <TextInput onChangeText={(text) => {
                handleInput(text, 'email')
            }} placeholder='Enter email' style={{ borderWidth: 1, borderColor: 'lightgray', width: 350, paddingLeft: 16, marginTop: 16 }} />

            <View style={{ borderWidth: 1, borderColor: 'lightgray', width: 350, marginTop: 16, position: 'relative' }}>
                <TextInput onChangeText={(text) => {
                    handleInput(text, 'password')
                }} secureTextEntry={!showPassword} placeholder='Enter password' style={{ width: 350, paddingLeft: 16 }} />
                <TouchableOpacity onPress={() => {
                    setShowPassword(prevState => !prevState)
                }} style={{ position: 'absolute', right: 16, top: 8 }}>
                    <Text>X</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity className='w-full' onPress={() => {
                handleLogin()
            }} style={{ backgroundColor: 'blue', paddingHorizontal: 20, paddingVertical: 10, marginTop: 20 }}>
                <Text style={{ color: 'white', fontSize: 20, fontWeight: '500', textAlign: 'center' }}>
                    Submit
                </Text>
            </TouchableOpacity>
        </View>
    )
}

export default Login
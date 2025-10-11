import { Text, FlatList, TouchableOpacity } from 'react-native'
import { useEffect, useState } from 'react'
import { languages } from '../locales/index'
import { useTranslation } from 'react-i18next'
import { useMMKVObject } from 'react-native-mmkv'

const LanguageSelect = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { i18n } = useTranslation();
    const [selectedLanguage, setSelectedLanguage] = useMMKVObject("selectedLanguage");

    useEffect(() => {
    selectedLanguage ? i18n.changeLanguage(selectedLanguage.value) : i18n.changeLanguage("az")
    }, [selectedLanguage])

    return (
        <TouchableOpacity onPress={() => {
            setIsOpen(true);
        }} className='bg-white relative w-[100px] h-[30px] border-[1px] border-zinc-300 justify-center items-center rounded-md'>
            <Text className='text-black font-medium'>{selectedLanguage?.label}</Text>
            {isOpen && <FlatList className='absolute -bottom-[80px]' contentContainerClassName='gap-3 bg-white p-4 rounded-md' data={languages} renderItem={({ item }) => <TouchableOpacity onPress={() => {
                setSelectedLanguage(item);
                setIsOpen(false);
            }}><Text className='text-black text-sm'>{item.label}</Text></TouchableOpacity>} />}
        </TouchableOpacity>
    )
}

export default LanguageSelect
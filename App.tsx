import React, { useEffect, useState } from 'react'
import { TextInput, View, StyleSheet, Text } from 'react-native'


const DATA = [
'Apple',
'Banana',
'Orange',
'Mango',
'Pineapple',
'Grapes',
'Strawberry',
'Watermelon',
]

function App() {

  const [text, setText] = useState('')
  const [debouncedText, setDebouncedText] = useState('')
  const [filteredList, setFilteredList] = useState(DATA)

  
  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedText(text)
  }, 2000)

  return () => clearTimeout(timer)
}, [text])

  
  useEffect(function () {

    if (debouncedText === '') {
      setFilteredList(DATA)
      return
    } 

    const mainFunc = DATA.filter(function (item) {
      return item.toLowerCase().includes(debouncedText.toLowerCase())
    })

    setFilteredList(mainFunc)
  }, [debouncedText])

  return (
    <>
      <View style={styles.conatainer} >
        <TextInput placeholder='Type Something...' onChangeText={setText} value={text} style={styles.mainInput} />
        {
          filteredList.map((item, index) => {
            return <Text key={index} style={styles.mainText}>{ item }</Text>
          })
        }
      </View>
    </>
  )
}


export default App


const styles = StyleSheet.create({
  conatainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black'
  },

  mainInput: {
    width: '80%',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 10,
    color: 'white'
  },

  mainText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 20,
    marginBottom: 20
  }
})
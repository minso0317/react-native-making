import React, {useState} from 'react';
import {
  Button,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

function App() {
  const [value, setValue] = useState('');

  return (
    <SafeAreaView>
      <ScrollView>
        <Text>텍스트</Text>
        <Image
          style={styles.tinyLogo}
          source={{
            uri: 'https://reactnative.dev/img/tiny_logo.png',
          }}
        />
        <TextInput value={value} onChangeText={text => setValue(text)} />
        <Button title="버튼이름" onPress={() => console.log('hi')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tinyLogo: {
    width: 50,
    height: 50,
  },
});

export default App;

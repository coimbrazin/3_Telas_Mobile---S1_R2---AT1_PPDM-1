import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Pressable, Alert, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Produtos() {
  // const navigation = useNavigation();
  return (
    // <SafeAreaView style={{ flex: 1 }}>
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#323232' }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>

      <Image source={require('../../../images/braincoin.png')} style={{ width: '100%', height: 130 }} resizeMode='cover'></Image>

      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>

        {/* <View style={styles.container}> */}

        <StatusBar style='auto' />

        {/* 1º Primeiro Produto */}

        <Image source={{ uri: 'https://http2.mlstatic.com/D_NQ_NP_2X_904830-MLB100270221571_122025-F.webp' }} style={{ width: '100%', height: 350 }}></Image>
        <Text style={styles.textTitle}>Tung tung tung sahur</Text>

        <Text style={styles.paymentTitle}>Preço:
          <Text style={styles.price}> R$55.90</Text>
        </Text>

        <Text style={styles.paymentTitle}>Preço no PIX:
          <Text style={styles.price}> R$ 47.90</Text>
        </Text>

        <Text style={styles.text}>Quantidade</Text>
        <TextInput style={styles.input} placeholder='Digite a quantidade'></TextInput>

        <Pressable style={({pressed}) => [
          styles.button,
          {opacity: pressed ? 0.7 : 1}
        ]} onPress={() => Alert.alert('Adicionado ao carrinho', 'Tung tung tung sahur, adicionado!', [
          {
            text: 'Ok',
            onPress: () => console.log('Adicionado ao carrinho'),

          },
        ])}>
          <View style={styles.alinharLinha}>
            <FontAwesome name='cart-plus' size={25} color={'white'}></FontAwesome>
            <Text style={styles.textAddCarrinho}> Adicionar ao carrinho</Text>
          </View>
        </Pressable>


        {/* 2º Primeiro Produto */}

        <Image source={{ uri: 'https://img.olx.com.br/images/33/331665737966336.jpg' }} style={{ width: '100%', height: 450, marginTop: 50 }}></Image>
        <Text style={styles.textTitle}>Capuccino Assasino</Text>

        <Text style={styles.paymentTitle}>Preço:
          <Text style={styles.price}> R$47.90</Text>
        </Text>

        <Text style={styles.paymentTitle}>Preço no PIX:
          <Text style={styles.price}> R$ 39.90</Text>
        </Text>

        <Text style={styles.text}>Quantidade</Text>
        <TextInput style={styles.input} placeholder='Digite a quantidade'></TextInput>

        <Pressable style={({pressed}) => [
          styles.button,
          {opacity: pressed ? 0.7 : 1}
        ]} onPress={() => Alert.alert('Adicionado ao carrinho', 'Capuccino Assasino!', [
          {
            text: 'Ok',
            onPress: () => console.log('Adicionado ao carrinho'),

          },
        ])}>
          <View style={styles.alinharLinha}>
            <FontAwesome name='cart-plus' size={25} color={'white'}></FontAwesome>
            <Text style={styles.textAddCarrinho}> Adicionar ao carrinho</Text>
          </View>
        </Pressable>


        {/* 3º Primeiro Produto */}

        <Image source={{ uri: 'https://http2.mlstatic.com/D_NQ_NP_2X_787265-MLB86930999864_072025-F.webp' }} style={{ width: '100%', height: 450, marginTop: 50 }}></Image>
        <Text style={styles.textTitle}>Prime Sigma Tung tung tung sahur</Text>

        <Text style={styles.paymentTitle}>Preço:
          <Text style={styles.price}> R$117.90</Text>
        </Text>

        <Text style={styles.paymentTitle}>Preço no PIX:
          <Text style={styles.price}> R$ 97.90</Text>
        </Text>

        <Text style={styles.text}>Quantidade</Text>
        <TextInput style={styles.input} placeholder='Digite a quantidade'></TextInput>

        <Pressable style={({pressed}) => [
          styles.button,
          {opacity: pressed ? 0.7 : 1}
        ]} onPress={() => Alert.alert('Adicionado ao carrinho', 'Prime Sigma Tung tung tung sahur!', [
          {
            text: 'Ok',
            onPress: () => console.log('Adicionado ao carrinho'),

          },
        ])}>
          <View style={styles.alinharLinha}>
            <FontAwesome name='cart-plus' size={25} color={'white'}></FontAwesome>
            <Text style={styles.textAddCarrinho}> Adicionar ao carrinho</Text>
          </View>
        </Pressable>


        {/* 4º Primeiro Produto */}

        <Image source={{ uri: 'https://http2.mlstatic.com/D_NQ_NP_2X_960086-MLB108030123149_032026-F.webp' }} style={{ width: '100%', height: 280, marginTop: 50 }}></Image>
        <Text style={styles.textTitle}>Tralaleiro Tralala</Text>

        <Text style={styles.paymentTitle}>Preço:
          <Text style={styles.price}> R$47.90</Text>
        </Text>

        <Text style={styles.paymentTitle}>Preço no PIX:
          <Text style={styles.price}> R$ 39.90</Text>
        </Text>

        <Text style={styles.text}>Quantidade</Text>
        <TextInput style={styles.input} placeholder='Digite a quantidade'></TextInput>

        <Pressable style={({pressed}) => [
          styles.button,
          {opacity: pressed ? 0.7 : 1}
        ]} onPress={() => Alert.alert('Adicionado ao carrinho', 'Tralaleiro Tralala!', [
          {
            text: 'Ok',
            onPress: () => console.log('Adicionado ao carrinho'),

          },
        ])}>
          <View style={styles.alinharLinha}>
            <FontAwesome name='cart-plus' size={25} color={'white'}></FontAwesome>
            <Text style={styles.textAddCarrinho}> Adicionar ao carrinho</Text>
          </View>
        </Pressable>


        {/* 5º Primeiro Produto */}

        <Image source={require('../../../images/bombardino crocodilo.png')} style={{ width: '100%', height: 350, marginTop: 50 }}></Image>
        <Text style={styles.textTitle}>Bombardino Crocodilo</Text>

        <Text style={styles.paymentTitle}>Preço:
          <Text style={styles.price}> R$97.90</Text>
        </Text>

        <Text style={styles.paymentTitle}>Preço no PIX:
          <Text style={styles.price}> R$ 77.90</Text>
        </Text>

        <Text style={styles.text}>Quantidade</Text>
        <TextInput style={styles.input} placeholder='Digite a quantidade'></TextInput>

        <Pressable style={({pressed}) => [
          styles.button,
          {marginBottom: 40},
          {opacity: pressed ? 0.7 : 1}
        ]} onPress={() => Alert.alert('Adicionado ao carrinho', 'Bombardino Crocodilo!', [
          {
            text: 'Ok',
            onPress: () => console.log('Adicionado ao carrinho'),

          },
        ])}>
          <View style={styles.alinharLinha}>
            <FontAwesome name='cart-plus' size={25} color={'white'}></FontAwesome>
            <Text style={styles.textAddCarrinho}> Adicionar ao carrinho</Text>
          </View>
        </Pressable>

        {/* </View> */}

      </ScrollView>
    </KeyboardAvoidingView>
    // </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#323232',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  textTitle: {
    width: '95%',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 25,
    marginBottom: 30
  },
  paymentTitle: {
    width: '95%',
    color: 'white',
    fontSize: 15
  },
  price: {
    color: '#00b061',
    fontWeight: 'bold'
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
    marginTop: 15
  },
  button: {
    backgroundColor: '#260ff1',
    width: '95%',
    justifyContent: 'center',
    height: 48,
    alignItems: 'center',
    borderRadius: 10,
    color: 'white'
  },
  textAddCarrinho: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15
  },
  input: {
    borderWidth: 1,
    borderColor: '#d8d7de',
    backgroundColor: '#fafafa',
    borderRadius: 10,
    padding: 10,
    width: '95%',
    marginBottom: 10,
    marginTop: 5
  },
  alinharLinha: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 10,
    gap: 10,
  }
},
);
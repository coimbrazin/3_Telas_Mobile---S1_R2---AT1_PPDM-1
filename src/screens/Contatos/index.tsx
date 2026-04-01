import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Pressable, Alert, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, FontAwesome, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
// import { RootStackParamList } from '../../../App';


export default function Contatos() {
  // const navigation = useNavigation();
  return (
    // <SafeAreaView style={{ flex: 1 }}>
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#323232' }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>


      <Image source={require('../../../images/braincoin.png')} style={{ width: '100%', height: 130 }} resizeMode='cover'></Image>


      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>


        {/* <View style={styles.container}> */}
        <StatusBar style='auto' />
        <View style={styles.alinharLinha}>
          <FontAwesome name='phone' size={23} color={'white'} />
          <Text style={styles.textTitle}>Contatos:</Text>
        </View>
        <Text style={styles.textTitleInformations}>Telefone:
          <Text style={styles.textInformations}> (19) 4002-8922</Text>
        </Text>
        <Text style={styles.textTitleInformations}>WhatsApp:
          <Text style={styles.textInformations}> (19) 99876-5432</Text>
        </Text>

        <View style={styles.alinharLinha}>
          <FontAwesome5 name='map-pin' size={23} color={'white'} />
          <Text style={styles.textTitle}>Endereço:</Text>
        </View>
        <Text style={styles.textTitleInformations}>Rua:
          <Text style={styles.textInformations}> Av. Paulista, 1500</Text>
        </Text>
        <Text style={styles.textTitleInformations}>Bairro:
          <Text style={styles.textInformations}> Bela Vista</Text>
        </Text>
        <Text style={styles.textTitleInformations}>Cidade:
          <Text style={styles.textInformations}> São Paulo - SP</Text>
        </Text>
        <Text style={styles.textTitleInformations}>CEP:
          <Text style={styles.textInformations}> 01310-200</Text>
        </Text>


        <View style={styles.alinharLinha}>
          <FontAwesome name='file' size={23} color={'white'} />
          <Text style={styles.textTitle}>Dados Legais:</Text>
        </View>
        <Text style={styles.textTitleInformations}>CNPJ:
          <Text style={styles.textInformations}> 12.345.678/0001-99</Text>
        </Text>
        <Text style={styles.textTitleInformations}>Inscrição Estadual:
          <Text style={styles.textInformations}> 123.456.789.112</Text>
        </Text>


        <View style={styles.alinharLinha}>
          <FontAwesome name='clock-o' size={23} color={'white'} />
          <Text style={styles.textTitle}>Horário de funcionamento:</Text>
        </View>
        <Text style={styles.textTitleInformations}>Segunda a Sexta:
          <Text style={styles.textInformations}> 09:00 - 18:00</Text>
        </Text>
        <Text style={styles.textTitleInformations}>Sábado:
          <Text style={styles.textInformations}> 09:00 - 13:00</Text>
        </Text>
        <Text style={styles.textTitleInformations}>Domingo:
          <Text style={styles.textInformations}> Fechado</Text>
        </Text>


        {/* </View> */}
      </ScrollView>




    </KeyboardAvoidingView>
    // {/* </SafeAreaView> */ }


  )
};


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#323232',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  textTitle: {
    width: '80%',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 25
  },

  textInformations: {
    fontWeight: 'normal'
  },

  textTitleInformations: {
    width: '90%',
    color: 'white',
    marginLeft: 120,
    fontWeight: 'bold',
    marginTop: 4
  },

  alinharLinha: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 10,
    gap: 10,
    marginTop: 20
  }
},
);
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Pressable, Alert, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProps = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function Home() {
  const navigation = useNavigation<NavigationProps>();
  return (
    // <SafeAreaView style={{ flex: 1 }}>
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#323232' }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>

      <Image source={require('../../../images/braincoin.png')} style={{ width: '100%', height: 130 }} resizeMode='cover'></Image>

      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>

        {/* <View style={styles.container}> */}


        <StatusBar style='auto' />
        <Text style={styles.text}>Você não precisava disso. Mas vai querer.</Text>


        <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('Produtos')} style={styles.button}>

          <FontAwesome name='mobile' size={28} color={'white'} />
          <Text style={styles.textButton}>Acessar página Produtos</Text>

        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('Contatos')} style={styles.button}>

          <FontAwesome name='address-book' size={18} color={'white'} />
          <Text style={styles.textButton}>Acessar página Contatos</Text>

        </TouchableOpacity>

        <View style={styles.cardAbout}>
          <View style={styles.alinharLinha}>
            <AntDesign name='info-circle' size={18} color={'white'}></AntDesign>
            <Text style={styles.textAboutTitle}>Sobre Nós</Text>
          </View>
          <Text style={styles.textAbout}>A BrainCoin é uma empresa criativa especializada em bonecos Brainrot personagens únicos, caóticos e cheios de personalidade. Nosso objetivo é transformar ideias malucas em colecionáveis exclusivos, misturando humor, design e originalidade. Aqui, cada produto é mais do que um boneco é uma experiência fora do comum.
          </Text>
        </View>


        {/* </View> */}


      </ScrollView>


    </KeyboardAvoidingView >
    // </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#323232',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 20
  },
  text: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
    marginTop: 30
  },
  button: {
    backgroundColor: '#260ff1',
    width: '95%',
    height: 48,
    borderRadius: 10,
    marginTop: 30,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10
  },
  textButton: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
  textAboutTitle: {
    width: '90%',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18
  },
  textAbout: {
    color: 'white',
    fontSize: 12
  },
  alinharLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10
  },
  cardAbout: {
    backgroundColor: '#1e1e1e',
    width:'90%',
    padding:15,
    borderRadius: 12,
    marginTop:150,
  }

},
);
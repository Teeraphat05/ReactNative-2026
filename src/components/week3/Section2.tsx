import { FontAwesome6 } from '@expo/vector-icons';
import { Text, View } from 'react-native';

export default function Section2() {
  return (
    <View
      style={{
        flex: 1,
        marginTop: -25,
        marginHorizontal: 20,
        padding: 15,
        backgroundColor: 'white',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        elevation: 3,
      }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center' }}>
        Hilton San Francisco
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 5 }}>
        <FontAwesome6 name="star" size={15} color="orange" />
        <FontAwesome6 name="star" size={15} color="orange" />
        <FontAwesome6 name="star" size={15} color="orange" />
        <FontAwesome6 name="star" size={15} color="orange" />
        <FontAwesome6 name="star-half-stroke" size={15} color="orange" />
      </View>
      <Text style={{ fontSize: 12, textAlign: 'center', color: 'gray' }}>
        Facilities provided may range from a modest quality mattress in a small room to large suites
      </Text>
    </View>
  );
}
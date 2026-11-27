import { ScrollView } from 'react-native';
import Hotel from '../components/week3/Hotel';
import Menu from '../components/week3/Menu';
import Signup from '../components/week3/Signup';

import Card from '@/components/week3/Card';
export default function Travel() {
  return (
    <ScrollView style={{ flex: 1, paddingTop: 20 }}>
      <Menu />
      <Card />
      <Hotel />
      <Signup />
    </ScrollView>
  );
}
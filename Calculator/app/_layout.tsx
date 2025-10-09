import { Platform, View } from 'react-native';

import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';

import { globalStyles } from '@/styles/global-styles';
import { useMediaQuery } from 'usehooks-ts';


const isAndroid = Platform.OS === 'android';

export default function RootLayout() {
    const matches = useMediaQuery('(min-width: 768px)')

  const [loaded] = useFonts({
    ArialCE: require('../assets/fonts/ArialCE.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    
    <View style={globalStyles.background}>
      <Slot />
          <div>
      {`The view port is ${matches ? 'at least' : 'less than'} 768 pixels wide`}
    </div>

      <StatusBar style="light" />
    </View>
  );
};
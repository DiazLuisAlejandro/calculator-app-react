import CalculatorButton from '@/components/CalculatorButton';
import ThemeText from '@/components/ThemeText';
import { Colors } from '@/constants/Colors';
import { useCalculator } from '@/hooks/useCalculator';
import { globalStyles } from '@/styles/global-styles';
import { View } from 'react-native';

const CalculatorApp = () => {
  const {
    formula,
    prevNumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateSubResult,
    calculateResult,
  } = useCalculator();

  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 30, marginBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>

        {formula === prevNumber ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{prevNumber}</ThemeText>
        )}
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          label="C"
          font-color="black"
          color={Colors.blue}
          onPress={clean}
        />
        <CalculatorButton
          label="+/-"
          color={Colors.blue}
          onPress={toggleSign}
        />
        <CalculatorButton
          label="del"
          font-color="black"
          color={Colors.blue}
          onPress={deleteLast}
        />
        <CalculatorButton
          label="÷"
          font-color="black"
          color={Colors.pink}
          onPress={divideOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton label="7" color={Colors.green} onPress={() => buildNumber('7')} />
        <CalculatorButton label="8" color={Colors.green} onPress={() => buildNumber('8')} />
        <CalculatorButton label="9" color={Colors.green} onPress={() => buildNumber('9')} />
        <CalculatorButton
          label="X"
          color={Colors.pink}
          onPress={multiplyOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton label="4" color={Colors.green} onPress={() => buildNumber('4')} />
        <CalculatorButton label="5" color={Colors.green} onPress={() => buildNumber('5')} />
        <CalculatorButton label="6" color={Colors.green} onPress={() => buildNumber('6')} />
        <CalculatorButton
          label="-"
          color={Colors.pink}
          onPress={subtractOperation} 
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton label="1" color={Colors.green} onPress={() => buildNumber('1')} />
        <CalculatorButton label="2" color={Colors.green} onPress={() => buildNumber('2')} />
        <CalculatorButton label="3" color={Colors.green} onPress={() => buildNumber('3')} />
        <CalculatorButton
          label="+"
          color={Colors.pink}
          onPress={addOperation}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          label="%"
          color={Colors.pink}
          onPress={() => null}
        />
        <CalculatorButton
          label="0"
          color={Colors.green}
          
          onPress={() => buildNumber('0')}
        />
        <CalculatorButton label="." color={Colors.pink} onPress={() => buildNumber('.')} />

        <CalculatorButton
          label="="
          color={Colors.pink}
          onPress={calculateResult}
        />
      </View>
    </View>
  );
};

export default CalculatorApp;

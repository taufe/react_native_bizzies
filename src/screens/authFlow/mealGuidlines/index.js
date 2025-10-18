import { View, Text } from 'react-native'
import React from 'react'
import { Buttons, Headers, ScrollViews, Spacers, Texts, Wrappers } from '../../../components';
import { height } from 'react-native-dimension';
import styles from './styles';
import mealGuidelinesData from '../../../../mealGuidlines';
import { useSelector } from 'react-redux';
import { routes } from '../../../services';

const MealGuidlines = ({ navigation, route }) => {
  const{mealguidline} = route?.params ??''
  const { navigate ,goBack} = navigation
  const { user_info } = route?.params ?? {}
  const pre_condition_redux = useSelector(state => state?.pre_existing_condition)
  // const { pre_existing_condition } = route?.params?.user_info ?? ''
  const mealGuidelineData = mealGuidelinesData[pre_condition_redux.toLowerCase()];
  // console.log('pre_existing_condition', pre_existing_condition);
  console.log('mealGuidelineData', mealGuidelineData);
  console.log('pre_condition_redux', pre_condition_redux);


  return (
    <Wrappers.Main >
      <ScrollViews.KeyboardAvoiding>
        <Spacers.Base />
        <Wrappers.Component>
          <Headers.Primary title={'MEAL DETAIL'} />
          <Spacers.Spacer height={height(3)} />
          {mealGuidelineData &&
            <>
              <Texts.TinyTitle style={styles.title}>{mealGuidelineData.title}</Texts.TinyTitle>
              <Spacers.Spacer height={height(3)} />
              <Texts.Medium style={styles.detail}>{mealGuidelineData.details}</Texts.Medium>
              <Spacers.Base />
              <Texts.Medium>Meal Guidlines</Texts.Medium>
              <Spacers.Base />
              <Texts.Regular style={styles.detail}>
                {mealGuidelineData.guidelines.map((guideline, index) => (
                  <React.Fragment key={index}>
                    {index !== 0 && '\n'}{'\u2022'} {guideline}
                  </React.Fragment>
                ))}
              </Texts.Regular>
            </>
          }

        </Wrappers.Component>
      </ScrollViews.KeyboardAvoiding>
      <Buttons.Colored text={'continue'} buttonStyle={styles.button} onPress={() => mealguidline?goBack():navigate(routes.classes, { user_info: user_info })} />
    </Wrappers.Main>
  )
}

export default MealGuidlines
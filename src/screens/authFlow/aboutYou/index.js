import { View, Text } from 'react-native'
import React, { useState } from 'react'
import { width, height, totalSize } from 'react-native-dimension';
import { Buttons, Spacers, Texts, Wrappers, Icons, Headers, ScrollViews, Cards, Images } from '../../../components';
import { appImages, colors, routes } from '../../../services';
import styles from './styles';
import DropDownPicker from 'react-native-dropdown-picker';
import { ScrollView } from 'react-native-gesture-handler';
import DropDown from '../../../assets/svgs/dropDown.svg'
import DatePicker from 'react-native-date-picker'
import { TouchableOpacity } from 'react-native';
import moment from 'moment';
import Ruler from 'react-native-animated-ruler';
import Toast from 'react-native-root-toast';
import { useDispatch } from 'react-redux';
import { setPreExistingCondition } from '../../../redux/actions';


const CustomMarker = () => {
    return (
        <View style={{
            width: 15,
            height: 30,
            color: 'red',
            borderWidth: 2,
            borderColor: 'black',
            borderRadius: 5,
            backgroundColor: 'white',
            shadowColor: 'black',
            shadowOpacity: 0.5,
            shadowRadius: 5,
        }}>

        </View>
    )
}

const AboutYou = ({ navigation }) => {
    // const [value, setValue] = useState(0)
    const [sliderValue, setSliderValue] = useState(80)
    const [heightSliderValue, setHeightSliderValue] = useState(48)
    const gender = ['Male', 'Female', 'Other']
    const [activeGender, setActiveGender] = useState('')
    const [date, setDate] = useState(new Date())
    const [openDatePicker, setOpenDatePicker] = useState(false)
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('');
    const [items11, setItems11] = useState([
        { label: 'None', value: 'None' },
        { label: 'Hypotention', value: 'Hypotention' },
        { label: 'COPD', value: 'COPD' },
        { label: 'Hypothyroidism', value: 'Hypothyroidism' },
        { label: 'Hyperthyroidism', value: 'Hyperthyroidism' },
        { label: 'Diabetes', value: 'Diabetes' },
        { label: 'Hypercholesterolemia', value: 'Hypercholesterolemia' },
        { label: 'Obecity', value: 'Obecity' },
        { label: 'Gastrointestinal', value: 'Gastrointestinal' },
        { label: 'Stroke/CVA', value: 'Stroke/CVA' },
        { label: 'Arthritis', value: 'Arthritis' },
        { label: 'Chronic', value: 'Chronic' },
        { label: 'Kidney Disease', value: 'Kidney Disease' },
        { label: 'Retention', value: 'Retention' },
        { label: 'Urinary', value: 'Urinary' },
        { label: 'Consipation', value: 'Consipation' },
        { label: 'Osteoporosis', value: 'Osteoporosis' },
        { label: 'Dementia', value: 'Dementia' },
        { label: 'Renal Failure', value: 'Renal Failure' },
        { label: 'Arthritis', value: 'Arthritisv' },
        { label: 'Rheumatoid', value: 'Rheumatoid' },
    ]);
    const [items, setItems] = useState([
        { label: 'Hyperthyroidism', value: 'Hyperthyroidism' },
        { label: 'Hypothyroidism', value: 'Hypothyroidism' },
        { label: 'Diabetes', value: 'Diabetes' },
        { label: 'Obesity', value: 'Obesity' },
        { label: 'kidneyDisease', value: 'kidneyDisease' },
        { label: 'Hypertension', value: 'Hypertension' },
        { label: 'DashDiet', value: 'DashDiet' },
        { label: 'Hypotension', value: 'Hypotension' },
        { label: 'Hypercholesterolemia', value: 'Hypercholesterolemia' },
        { label: 'Copd', value: 'Copd' },
        { label: 'Arthritis', value: 'Arthritis' },
        { label: 'Dementia', value: 'Dementia' },
        { label: 'Stroke', value: 'Stroke' },
        { label: 'Osteoporosis', value: 'Osteoporosis' },
        { label: 'UrinaryRetention', value: 'UrinaryRetention' },
        { label: 'ChronicPain', value: 'ChronicPain' },
        { label: 'Constipation', value: 'Constipation' },
      
    ]);
    let dateOfBirth = moment(date).format("MMM-DD-YYYY")
    let month = moment(date).format("MMMM")
    let dates = moment(date).format("DD")
    let year = moment(date).format("YYYY")
    const [genderError, setGenderError] = useState('')
    const [heightError, setHeightError] = useState('')
    const [weightError, setWeightError] = useState('')
    const [conditionError, setConditionError] = useState('')

    const { navigate } = navigation
    const dispatch = useDispatch()
    const openDOBPicker = () => {
        setOpenDatePicker(true)
    }
    const DropDownIcon = () => {
        return (
            <TouchableOpacity onPress={openDOBPicker}>
                <DropDown height={height(1.8)} />
            </TouchableOpacity>
        )
    }

    var feet = Math.floor(heightSliderValue / 12);
    var remainingInches = heightSliderValue % 12;

    const Validation = () => {
        !activeGender ? setGenderError('Please select your Gender') : setGenderError('')
        !sliderValue ? setWeightError('Please select your weight') : !sliderValue < 80 ? setWeightError('Your weight should be atleast 80 lbs') : setWeightError('')
        !heightSliderValue ? setHeightError('Please select your height') : !heightSliderValue < 48 ? setHeightError('Your height should be atleast 4ft') : setHeightError('')
        !value ? setConditionError('please select your pre-existing conditions') : setConditionError('')

        if (activeGender.length > 1 && value.length > 1) {
            return true
        } else return false

    }

    const handleContinue = () => {
        if (Validation()) {
            let About_information = {
                gender: activeGender,
                height: `${feet}ft ${remainingInches} In`,
                weight: `${sliderValue} lbs`,
                date_of_birth: dateOfBirth,
                pre_existing_condition: value,

            }
            dispatch(setPreExistingCondition(About_information?.pre_existing_condition))
            navigate(routes.mealGuidlines,{user_info: About_information})
            // navigate(routes.classes, { user_info: About_information })
        }
    }
    return (
        <Wrappers.Main >
            <ScrollViews.KeyboardAvoiding>
                <Spacers.Base />
                <Wrappers.Component>
                    <Headers.Primary title={'About You'} />
                    <Spacers.Base />
                    <Texts.TinyTitle>Gender</Texts.TinyTitle>
                    <Spacers.Base />
                    <Wrappers.Row style={{ marginHorizontal: width(5) }}>
                        {
                            gender.map((e, isActive) => {
                                return (
                                    <Wrappers.Card
                                        onPress={() => {
                                            setActiveGender(e);
                                            setGenderError('')
                                        }}
                                        style={{ backgroundColor: activeGender == e ? colors.primary : colors.appBgColor1, marginHorizontal: 0, width: width(23), height: height(10), justifyContent: 'center', alignItems: 'center' }}>
                                        <Texts.Medium style={{ color: activeGender == e ? colors.appBgColor1 : colors.appTextColor3 }}>{e}</Texts.Medium>
                                    </Wrappers.Card>
                                )
                            })
                        }
                    </Wrappers.Row>
                    {
                        genderError ? (
                            <>
                                <Spacers.Small />
                                <Texts.Small style={[{ color: colors.error, textAlign: 'left', }]}>
                                    {genderError}
                                </Texts.Small>
                            </>
                        ) : null
                    }

                    <Spacers.Base />
                    <Wrappers.Row >
                        <Texts.TinyTitle style={styles.height}>Height</Texts.TinyTitle>
                        <Texts.Small style={styles.heightUnit}>{`${feet}ft ${remainingInches} In`}</Texts.Small>
                    </Wrappers.Row>
                    <Spacers.Base />
                    <Ruler
                        style={{ borderRadius: 10, elevation: 3 }}
                        width={width(90)}
                        height={70}
                        onChangeValue={value => setHeightSliderValue(value)}
                        minimum={48}
                        maximum={180}
                        segmentWidth={1.5}
                        segmentSpacing={15}
                        indicatorColor={colors.primary}
                        indicatorWidth={100}
                        indicatorHeight={45}
                        indicatorBottom={47}
                        step={12}
                        stepColor={colors.textColor3}
                        stepHeight={40}
                        normalColor={colors.textColor3}
                        normalHeight={20}
                        numberSize={30}
                        unit=''
                        unitBottom={20}
                        unitSize={16}
                    />

                    <Spacers.Base />

                    <Wrappers.Row >
                        <Texts.TinyTitle style={styles.height}>Weight</Texts.TinyTitle>
                        <Texts.Small style={styles.heightUnit}>{`${sliderValue} lbs`}</Texts.Small>
                    </Wrappers.Row>
                    <Spacers.Small />
                    <Ruler
                        weightScale={true}
                        style={{ borderRadius: 10, elevation: 3 }}
                        width={width(90)}
                        height={70}
                        onChangeValue={value => setSliderValue(value)}
                        minimum={80}
                        maximum={200}
                        segmentWidth={1.5}
                        segmentSpacing={15}
                        indicatorColor={colors.primary}
                        indicatorWidth={100}
                        indicatorHeight={45}
                        indicatorBottom={47}
                        step={10}
                        stepColor={colors.textColor3}
                        stepHeight={40}
                        normalColor={colors.textColor3}
                        normalHeight={20}
                        numberSize={30}
                        unit=''
                        unitBottom={20}
                        unitSize={16}
                    />
                    <Spacers.Spacer height={height(3)} />
                    <Texts.TinyTitle style={styles.height}>Date of Birth</Texts.TinyTitle>
                    <Spacers.Tiny />
                    <Wrappers.Row style={styles.dropDown}>
                        <>
                            <Texts.Medium>{month}</Texts.Medium>
                            <DropDownIcon />
                        </>
                        <View style={styles.line}>
                        </View>
                        <>
                            <Texts.Medium>{dates}</Texts.Medium>
                            <DropDownIcon />
                        </>
                        <View style={styles.line}>
                        </View>
                        <Texts.Medium>{year}</Texts.Medium>
                        <DropDownIcon />
                    </Wrappers.Row>
                    <DatePicker
                        modal
                        mode={'date'}
                        open={openDatePicker}
                        date={date}
                        onConfirm={(date) => {
                            setOpenDatePicker(false)
                            setDate(date)
                        }}
                        onCancel={() => {
                            setOpenDatePicker(false)
                        }}
                    />
                    <Spacers.Base />

                    <Texts.TinyTitle style={styles.height}>Pre-Existing Conditions</Texts.TinyTitle>
                    <Spacers.Tiny />

                    <DropDownPicker
                        showTickIcon={true}
                        closeIconStyle={styles.dropDownIcon}
                        tickIconStyle={styles.dropDownIcon}
                        style={styles.dropDown}
                        containerStyle={{}}
                        ArrowDownIconComponent={() => {
                            return (
                                <DropDown height={height(1.8)} />
                            );
                        }}
                        open={open}
                        setOpen={setOpen}
                        value={value}
                        setValue={setValue}
                        items={items}
                        setItems={setItems}
                        zIndex={1000}
                        // stickyHeader={true}
                        listMode="MODAL"
                    />
                    {/* <Spacers.Base /> */}
                    {
                        conditionError ? (
                            <>
                                <Spacers.Small />
                                <Texts.Small style={[{ color: colors.error, textAlign: 'left', }]}>
                                    {conditionError}
                                </Texts.Small>
                            </>
                        ) : null
                    }
                </Wrappers.Component>
                <Spacers.Base />
                <Buttons.Colored onPress={handleContinue} text={'Continue'} />
                <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
            </ScrollViews.KeyboardAvoiding>


        </Wrappers.Main >

    )
}

export default AboutYou
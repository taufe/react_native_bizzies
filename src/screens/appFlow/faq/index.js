import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'
import { Buttons, Headers, Icons, Images, ScrollViews, Spacers, TextInputs, Texts, Wrappers } from '../../../components'
import { Faqs } from '../../../services/constants/dummyData';
import styles from './styles'
import { height, totalSize, width } from 'react-native-dimension';
import { appImages, colors } from '../../../services';

const Faq = () => {
    const [expanded, setExpanded] = useState([]);
    const [filtered_faq, set_filtered_faq] = useState('');
    const [searchQuery, setSearchFaq] = useState([]);


    const toggleExpand = (id) => {
        if (expanded.includes(id)) {
            setExpanded(expanded.filter(item => item !== id));
        } else {
            setExpanded([...expanded, id]);
        }
    }

    const renderFaqs = ({ item }) => {
        return (
            <Wrappers.Primary >
                <Wrappers.Card style={styles.card} onPress={() => toggleExpand(item.id)}>
                    <Wrappers.Row >
                        <Texts.TinyTitle style={styles.question}>{item.question}</Texts.TinyTitle>
                        <Icons.Primary iconSize={totalSize(2)} iconColor={colors.iconColor3} iconName={'downcircleo'} iconType={'antdesign'} />
                    </Wrappers.Row>
                    {expanded.includes(item.id) && <Texts.Small style={styles.answer}>{item.answer}</Texts.Small>}
                </Wrappers.Card>
            </Wrappers.Primary>
        );
    }

    const SearchedFaq = text => {
        let faq_search = Faqs?.filter(function (item) {
            const item_data = `${item?.question}`.toUpperCase();
            const text_data = text.toUpperCase();
            return item_data.indexOf(text_data) > -1;
        })
        setSearchFaq(faq_search)

    }
    return (
        <Wrappers.Main>
            <Wrappers.Component>
                <Spacers.Base />
                <Headers.Primary title={'FAQ'} />
            </Wrappers.Component>
            <Spacers.Base />
            <TextInputs.Search
                value={filtered_faq}
                onChangeText={e => {
                    set_filtered_faq(e)
                    SearchedFaq(e)
                }}
                iconName={'search'} placeholder={'Search'} />
            <Spacers.Base />
            <FlatList
                data={filtered_faq ? searchQuery : Faqs}
                renderItem={renderFaqs}
                keyExtractor={item => item.id}
            />
            <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
        </Wrappers.Main>
    )
}

export default Faq
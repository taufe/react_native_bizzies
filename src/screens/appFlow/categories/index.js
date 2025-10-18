import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Cards, Headers, Images, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import { appImages, colors, routes } from '../../../services'
import styles from './styles'
import { useSelector } from 'react-redux'

const Categories = ({ navigation, route }) => {
    
    const categories = route?.params?.categories || {}
    const isActive = route?.params?.isActive || false
    const category = ['Explore', 'My Classes',]
    const [activeCategory, setActiveCategotry] = useState(isActive == true ? 'My Classes' : 'Explore')
    const [myClasses, setMyClasses] = useState([])

    const user_redux = useSelector(state => state?.user)
    const explore_classes_redux = useSelector(state => state?.explore_classes)
    
    const [user, setUser] = useState(user_redux)
    const [explore_classes, set_explore_classes] = useState(explore_classes_redux)

    useEffect(() => {
        setUser(user_redux)
    }, [user_redux])
  
    useEffect(() => {
        setActiveCategotry(isActive == true ? 'My Classes' : 'Explore')
    }, [isActive])

    useEffect(() => {
        let myClass = explore_classes_redux?.filter(item =>item?.category == categories.category && item?.joinedMembers?.find(i => i?.user_id == user?.user_id))
        setMyClasses(myClass)
        let filteredClasses = explore_classes_redux?.filter(i => i?.category == categories.category)
        set_explore_classes(filteredClasses)
    }, [explore_classes_redux, isActive])
       
    const renderCategories = ({ item, index }) => {
        return (
            <Cards.CategoryList
                title={item?.className}
                discription={item?.classDescription?.length>40 ? item?.classDescription?.substring(0,40)+ '...' : item?.classDescription}
                wrapperStyle={{ backgroundColor: index % 2 == 0 ? colors.bgColor11 : colors.bgColor12 }}
                source={item?.classPhoto ? { uri: item?.classPhoto } : null}
                // noOfClasses={`${explore_classes_redux?.length} classes`}
                onPress={() => activeCategory == 'My Classes' ? navigation?.navigate(routes?.joinClass,{videos:item}) : navigation.navigate(routes.yourClasses, { classes: item,activeCategory:activeCategory, categories:categories })} />
        )
    }

    return (
        <Wrappers.Main>
            <ScrollViews.KeyboardAvoiding>
                <Wrappers.Component>
                    <Spacers.Base />
                    <Headers.Profile title={categories?.category} customerService onPressNotification={() => navigation.navigate(routes.notifications)} />
                    <Spacers.Base />
                    <Wrappers.RowBasic style={styles.bgWrapper}>
                        {
                            category.map(e => {
                                return (
                                    <TouchableOpacity style={activeCategory == e ? styles.selected : styles.unSelected}
                                        onPress={() => {
                                            setActiveCategotry(e);
                                        }}>
                                        <Texts.TinyTitle style={[styles.title, { color: activeCategory == e ? colors.appBgColor1 : colors.appTextColor3 }]}>{e}</Texts.TinyTitle>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </Wrappers.RowBasic>
                    <Spacers.Base />
                    <Texts.TinyTitle> {activeCategory} </Texts.TinyTitle>
                    <Spacers.Base />
                    <FlatList
                        data={activeCategory == 'Explore' ? explore_classes : myClasses}
                        renderItem={renderCategories}
                        keyExtractor={item => item?.id}
                    />
                </Wrappers.Component>
            </ScrollViews.KeyboardAvoiding>
        </Wrappers.Main >
    )
}

export default Categories
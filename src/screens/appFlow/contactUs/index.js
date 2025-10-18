import { View, Text, TouchableOpacity } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { Headers, Icons, Spacers, Wrappers } from '../../../components'
import { Actions, Bubble, Composer, GiftedChat, InputToolbar, Send, Time } from 'react-native-gifted-chat';
import { width, totalSize } from 'react-native-dimension'
import { colors } from '../../../services';
import { Icon } from 'react-native-elements';
import DocumentPicker from 'react-native-document-picker';
import { firebase } from '@react-native-firebase/auth';
import { addToArrayCustom, saveData, uniqueID } from '../../../backend/utility';

const ContactUs = ({ navigation, route }) => {
    const [messages, setMessages] = useState([]);

    let room_id = route?.params?.userObject?.room_id || ''
    let sender = route?.params?.userObject?.sender || {}
    let reciever = route?.params?.userObject?.reciever || {}



    useEffect(() => {
        const unsub = firebase
            .firestore()
            .collection('Chats')
            .doc(room_id)
            .onSnapshot(doc => {
                if (doc.exists) {
                    const msgs = doc?.data();
                    setMessages(msgs['messages'].reverse());
                }
            });
        return () => unsub();
    }, []);



    const renderSend = (props) => {
        return (

            <Send
                alwaysShowSend={true}
                {...props}
            >

                <View style={{ marginRight: width(2.5) }}>
                    <Icons.Button onPress={() => props.text.trim().length > 0 ? (props.onSend({ text: props.text }, true)) : null} iconName={'send'} iconType={'font-awesome'} iconSize={totalSize(2.3)} iconColor={colors.appBgColor1} />

                </View>
            </Send>
        )

    }


    const renderBubble = (props) => {
        return (
            <Bubble
                {...props}
                wrapperStyle={{
                    right: {
                        backgroundColor: colors.bgColor9,
                        padding: 5,
                        // borderWidth: 1,
                        // marginLeft: 0
                    },
                    left: {
                        backgroundColor: colors.bgColor8,
                        padding: 5,
                        // borderWidth: 1,
                        // marginLeft: 0

                    }
                }}
                textStyle={{
                    right: {
                        fontFamily: 'Axiforma-Regular',
                        color: colors.appBgColor1
                    },
                    left: {
                        fontFamily: 'Axiforma-Regular',
                        color: colors.appBgColor1

                    }
                }}
            />
        )
    }

    const onSend = useCallback((messages = []) => {
        setMessages(previousMessages =>
            GiftedChat.append(previousMessages, messages[0]),
        );
        messages[0]._id = uniqueID();
        messages[0].createdAt = Date.parse(messages[0].createdAt);
        messages[0].reciever_id = reciever?.user_id

        addToArrayCustom('Chats', room_id, 'messages', messages[0]).then(res => {
            if (!res) {
                let obj = {
                    keys: [sender?.user_id, reciever?.user_id],
                    last_message_time: messages[0].createdAt,
                    ['messages']: [messages[0]],
                    room_id: room_id,
                    user: [
                        {
                            _id: sender?.user_id,
                            user_name: sender?.user_name,
                            profile: sender?.profile ?? ''
                        },
                        {
                            _id: reciever?.user_id,
                            user_name: sender?.user_name,
                        },
                    ],
                };
                console.log(obj);
                saveData('Chats', room_id, obj).then((res) => {

                }).catch((err) => {

                })
            }
        },
        );
    }, []);

    const renderTime = props => {
        return (
            <Time
                {...props}
                timeTextStyle={{
                    left: {
                        color: colors.appBgColor1,
                        fontSize: 10,
                        fontFamily: 'Poppins-Regular',
                        textAlign: 'right', // or position: 'right'
                    },
                    right: { color: colors.appBgColor1, fontSize: 10, fontFamily: 'Rubik' },
                }}
            />
        );
    };

    const handleDocumentPicker = async () => {
        try {
            const result = await DocumentPicker.pickSingle({
                type: [DocumentPicker.types.allFiles],
            });
            console.log(
                '1', result.uri,
                '2', result.type, // mime type
                '3', result.name,
                '4', result.size
            );
        } catch (err) {
            if (DocumentPicker.isCancel(err)) {
                console.log('Canceled from single doc picker');
            } else {
                throw err;
            }
        }
    };
    return (
        <Wrappers.Main>
            <Spacers.Base />
            <Wrappers.Component>
                <Headers.Profile customerService title={'CUSTOMER SERVICE'} />
                <Spacers.Base />
            </Wrappers.Component>

            <GiftedChat
                // renderInputToolbar={props => (
                //     <>

                //         <InputToolbar {...props} />

                //         <Icons.Primary iconStyle={{ position: 'absolute', left: 0, right: 0 }} onPress={() => console.log('Camera button pressed')} iconName={'camera'} iconType={'feather'} size={20} iconColor={colors.iconColor2} />
                //     </>
                // )}

                renderInputToolbar={props => (
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center', justifyContent: 'space-between',
                    }}>
                        <InputToolbar {...props} />
                        <TouchableOpacity
                            style={{ padding: 10, marginLeft: 10 }}
                            onPress={handleDocumentPicker}
                        >
                            <Icon name="attachment" type='entypo' size={20} color="#4F8EF7" />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{ padding: 10, marginRight: width(20) }}
                            onPress={() => console.log('Camera button pressed')}
                        >
                            <Icon name="camera" type='feather' size={20} color="#4F8EF7" />
                        </TouchableOpacity>
                    </View>
                )}


                renderAvatar={() => null}
                renderBubble={renderBubble}
                renderSend={renderSend}
                // renderActions={(props) => (
                //     <TouchableOpacity onPress={() => console.log('Like button pressed')}>
                //         <Icon name="thumbs-up" size={50} color="#4F8EF7" />
                //     </TouchableOpacity>
                // )}
                renderTime={renderTime}
                multiline
                textInputStyle={{ marginLeft: width(2), paddingLeft: width(12), marginRight: width(2), borderRadius: totalSize(1), backgroundColor: colors.bgColor10 }}

                messages={messages}
                onSend={messages => onSend(messages)}
                user={{
                    _id: 1,
                }}
            />
        </Wrappers.Main>
    )
}

export default ContactUs
const functions = require("firebase-functions");
const admin = require('firebase-admin');
const fieldValue = admin.firestore.FieldValue;
admin.initializeApp(functions.config().firebase);
let db = admin.firestore();
db.settings({ timestampsInSnapshots: true });

async function getAllOfCollection(collection) {
    let data = [];
    let querySnapshot = await db.collection(collection).get();
    querySnapshot.forEach(function (doc) {
        if (doc.exists) {
            data.push(doc.data());
        } else {
            console.log('No document found!');
        }
    });
    return data;
}
function uniqueID() {
    // this.setState({indicator: true});
    function chr4() {
        return Math.random()
            .toString(16)
            .slice(-4);
    }
    return (
        chr4() +
        chr4() +
        '-' +
        chr4() +
        '-' +
        chr4() +
        '-' +
        chr4() +
        '-' +
        chr4() +
        chr4() +
        chr4()
    );
}

async function saveData(collection, doc, jsonObject) {
    const success = await db
        .collection(collection)
        .doc(doc)
        .set(jsonObject, { merge: true })
        .then(() => {
            return true;
        })
        .catch(function (error) {
            Error(error.message);
            return false;
        });

    return success;
}

async function getDocByKeyValue(collection, key, value) {
    let data = [];
    let querySnapshot = await db
        .collection(collection)
        .where(key, '==', value)
        .get();
    await querySnapshot.forEach(function (doc) {
        data.push(doc.data());
    });
    return data;
}
async function getAllFriends(collection, key, value) {
    let querySnapshot = await db
        .collection(collection)
        .where(key, 'array-contains', value)
        .get();
    let data = await querySnapshot.docs.map(doc => {
        return { ...doc.data() };
    });
    return data;
}
async function getData(collection, doc, objectKey) {
    // check if data exists on the given path
    if (objectKey === undefined) {
        return db
            .collection(collection)
            .doc(doc)
            .get()
            .then(function (doc) {
                if (doc.exists) {
                    return doc.data();
                } else {
                    return false;
                }
            });
    } else {
        return db
            .collection(collection)
            .doc(doc)
            .get()
            .then(function (doc) {
                if (doc.exists && doc.data()[objectKey] != undefined) {
                    return doc.data()[objectKey];
                } else {
                    return false;
                }
            });
    }
}
async function deleteDocument(collection, doc, field) {

    db.collection(collection)
        .doc(doc)
        .delete()
        .then(function () {
            console.log('Document successfully deleted!');
        })
        .catch(function (error) {
            console.error('Error removing document: ', error);
        });
}

// // Create and Deploy Your First Cloud Functions
// // https://firebase.google.com/docs/functions/write-firebase-functions
//
// exports.helloWorld = functions.https.onRequest((request, response) => {
//   functions.logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

exports.updateUserGlobally = functions.firestore
    .document('Users/{id}')
    .onUpdate((change, context) => {
        const afterData = change.after.data()

        getAllFriends('Chats', 'keys', afterData._id).then((chats) => {

            chats.map((chat) => {
                let new_User = chat.user.map((item) => {
                    if (item._id == afterData.user_id) {
                        item.user_name = afterData.user_name
                        item.profile = afterData.profile
                        return item
                    } else {
                        return item
                    }
                })

                saveData('Chat', chat.room_id, { user: new_User }).then((res) => {

                })

            })
        })
    })


exports.UserDeleteFunctions = functions.firestore
    .document('Users/{id}')
    .onDelete((snap, context) => {
        let data = snap.data()
        console.log("delete data", data)


        getAllFriends('Chats', 'keys', data.user_id).then((res) => {
            console.log("res", res)
            res.map(async (item) => {
                console.log("item", item)
                await deleteDocument('Chats', item.room_id)
            })
        })


        return admin.auth().deleteUser(context.params.id);
    })

exports.sendChatNotification = functions.firestore
    .document('Chats/{id}')
    .onUpdate(async (change, context) => {
        let afterData = change.after.data()
        let beforedata = change.before.data()
        if (afterData.messages.length > beforedata.messages.length) {
            let sender = afterData.users.find((item) => item._id !== afterData.messages[afterData.messages.length - 1].reciever_id)
            getData('Users', sender._id).then((res) => {
                const payload = {
                    notification: {
                        title: `New message from ${sender.user_name}`,
                        body: `${afterData.messages[afterData.messages.length - 1].text}`,
                    },
                    'data': {
                        'type': 'newChatMessage',
                        'sender': JSON.stringify(sender),
                        'room_id': afterData.room_id,

                    }
                }
                return admin.messaging().sendToDevice(res.fcm_token, payload)

            })
        }
    })


exports.sendChatNotificationCreate = functions.firestore
    .document('Chats/{id}')
    .onCreate(async (snap, context) => {
        let afterData = snap.data()
        let sender = afterData.user.find((item) => item._id !== afterData.messages[afterData.messages.length - 1].reciever_id)
        getData('Users', afterData.messages[afterData.messages.length - 1].reciever_id).then((res) => {
            const payload = {
                notification: {
                    title: `New message from ${sender?.user_name}`,
                    body: `${afterData.messages[afterData.messages.length - 1].text}`,
                },
                'data': {
                    'type': 'newChatMessage',
                    'sender': JSON.stringify(sender),
                    'room_id': afterData.room_id,

                }
            }

            return admin.messaging().sendToDevice(res.fcm_token, payload)

        })
    })

exports.sendNewProductNotification = functions.firestore
    .document('Products/{id}')
    .onCreate(async (snap, context) => {
        let data = snap
        const payload = {
            notification: {
                title: 'Check new product',
                body: 'You have new product, tap to view!'
            },
            'data': {
                'type': 'product',
            }
        }
        return admin.messaging().sendToTopic('VideoNotification', payload)
    })



exports.sendVideoNotificationCategory = functions.firestore
    .document('Videos/{id}')
    .onCreate(async (snap, context) => {
        const video = snap.data()
        getDocByKeyValue('Users', 'goal', video?.videoPurpose).then(res => {
            if (res) {
                const payload = {
                    notification: {
                        title: 'Your category video uploaded',
                        body: 'New video has been uploaded, tap to view!'
                    },
                }
                res?.map(item => {
                    admin.messaging().sendToDevice(item.fcm_token, payload)
                })
            } else {
                console.log('loggggggggggg')
            }
        })

    })

exports.sendClassNotification = functions.firestore
    .document('Classes/{id}')
    .onUpdate(async (change, context) => {
        let afterData = change.after.data()
        let id = afterData?.joinedMembers?.map(res => {
            getData('Users', res?.user_id).then(user => {
                const payload = {
                    notification: {
                        title: 'New video has been uploaded',
                        body: 'You have new video from previous class',
                    },
                }
                 admin.messaging().sendToDevice(user.fcm_token, payload)
            })
        });

    })

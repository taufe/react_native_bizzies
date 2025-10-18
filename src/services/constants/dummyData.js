import { routes } from '.';
import { appIcons, appImages } from '../utilities';

export const OnBoardingsData = [
  {
    id: 1,
    welcome: 'Welcome',
    title: 'Workout Anywhere',
    discription: 'An innovative user-friendly application that helps members along their wellness and fitness journey. BizzieFit is here for the everyday user to the fitness professional',
    image: appImages.welcome1,
  },
  {
    id: 2,
    welcome: 'Welcome',
    title: 'Watch Fitness Videos at Home',
    discription: 'Visual references and support on demand at your fingertips',
    image: appImages.welcome2,

  },
  {
    id: 3,
    welcome: 'Welcome',
    title: 'Explore Nutritional Recomandations',
    discription: "leading dietary recommendations to support lifestyle changes. We have instituted dietary options that address simple corrective measures to reach your goals and pre-existing conditions.",
    image: appImages.welcome3,

  },

];

export const workOutLevels = [
  {
    id: 1,
    title: 'Beginner',
    isSelected: false
  },
  {
    id: 2,
    title: 'Intermediate',
    isSelected: false
  },
  {
    id: 3,
    title: 'Advance',
    isSelected: false
  },
]
export const goals = [
  {
    id: 1,
    title: 'Increase Caedio Level',
    isSelected: false
  },
  {
    id: 2,
    title: 'Lose Weight',
    isSelected: false
  },
  {
    id: 3,
    title: 'Stay Toned',
    isSelected: false
  },
  {
    id: 4,
    title: 'Build Muscle',
    isSelected: false
  },
  {
    id: 5,
    title: 'Increase Flexbility',
    isSelected: false
  },
  {
    id: 6,
    title: 'Maintenance',
    isSelected: false
  },
  {
    id: 7,
    title: 'Hospital/Surgical Recovery',
    isSelected: false
  },
]

export const Payments = [
  {
    id: 1,
    title: 'Paypal',
    image: appIcons.payPal,
    isSelected: false
  },
  {
    id: 2,
    title: 'Google Pay',
    image: appIcons.googlePay,
    isSelected: false
  },
  {
    id: 3,
    title: 'Apple Pay',
    image: appIcons.applePay,
    isSelected: false
  },
]

export const recentSearches = [
  {
    id: 1,
    searchTitle: 'Fitness video'
  },
  {
    id: 2,
    searchTitle: 'Exercise video'
  },
  {
    id: 3,
    searchTitle: 'Yoga video'
  },
  {
    id: 4,
    searchTitle: 'Fitness video'
  },
  {
    id: 5,
    searchTitle: 'Exercise video'
  },

]

export const notification = [
  {
    id: 1,
    title: 'Payment Successful',
    message: 'Your Payment id done',
    notification: true,
  },
  {
    id: 2,
    title: 'Lorem Ipsum',
    message: 'Lorem Ipsum',
  },
  {
    id: 3,
    title: 'Lorem Ipsum',
    message: 'Lorem Ipsum',
  },
  {
    id: 4,
    title: 'Lorem Ipsum',
    message: 'Lorem Ipsum',
  },
  {
    id: 5,
    title: 'Lorem Ipsum',
    message: 'Lorem Ipsum',
  },
  {
    id: 6,
    title: 'Lorem Ipsum',
    message: 'Lorem Ipsum',
  },
]


export const videos = [
  {
    id: 1,
    source: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    title: 'Yoga Videos',
    paused: true,
  },
  {
    id: 2,
    source: 'https://vjs.zencdn.net/v/oceans.mp4',
    title: 'Fitness Videos',
    paused: true,
  },
  {
    id: 3,
    source: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    title: 'Yoga Videos',
    paused: true,
  },
]

export const exploreCategories = [
  {
    id: 1,
    title: 'Yoga',
    description: 'This section is about yoga classes',
    image: appImages.yoga
  },
  {
    id: 2,
    title: 'Flexbility',
    description: 'This section is about flexbility of body',
    image: appImages.exercise
  },
  {
    id: 3,
    title: 'Balance',
    description: 'This section is about balancing of body',
    image: appImages.fitness
  },

]

export const Faqs = [
  {
    id: 1,
    question: 'What is Bizziefit?',
    answer: 'Lorem ipsum dolor sit amet consectetur. Dignissim suspendisse odio eget pellentesque donec amet mattis arcu in. Ultricies commodo.',
  },
  {
    id: 2,
    question: 'How It Working?',
    answer: 'Lorem ipsum dolor sit amet consectetur. Dignissim suspendisse odio eget pellentesque donec amet mattis arcu in. Ultricies commodo.',
  },
  {
    id: 3,
    question: 'How To use Bizziefit?',
    answer: 'Lorem ipsum dolor sit amet consectetur. Dignissim suspendisse odio eget pellentesque donec amet mattis arcu in. Ultricies commodo.',
  },
]

export const ShopItems = [
  {
    id: 1,
    image: appImages.feed,
    title: 'Supplements',
    description: 'Lorem ipsum dolor sit amet consectetur.'
  },
  {
    id: 2,
    image: appImages.shake,
    title: 'Protein Shake',
    description: 'Lorem ipsum dolor sit amet consectetur.'
  },
  {
    id: 3,
    image: appImages.cap,
    title: 'Caps',
    description: 'Lorem ipsum dolor sit amet consectetur.'
  },
  {
    id: 4,
    image: appImages.shirt,
    title: 'Shirts',
    description: 'Lorem ipsum dolor sit amet consectetur.'
  },
  {
    id: 5,
    image: appImages.feed,
    title: 'Supplements',
    description: 'Lorem ipsum dolor sit amet consectetur.'
  },
  {
    id: 6,
    image: appImages.shake,
    title: 'Protein Shake',
    description: 'Lorem ipsum dolor sit amet consectetur.'
  },

]

export const productsImages = [
  {
    id: 1,
    image: appImages.feed
  },
  {
    id: 2,
    image: appImages.shake
  },
  {
    id: 3,
    image: appImages.cap
  },
  {
    id: 4,
    image: appImages.shirt
  },
]

export const favoriteVideos = [
  {
    id: 1,
    source: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoTitle: 'Yoga Videos',
    videoTime: '20 Min',
    paused: true,
    favorite: false
  },
  {
    id: 2,
    source: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoTitle: 'Fitnes Videos',
    videoTime: '30 Min',
    paused: true,
    favorite: false
  },
  {
    id: 3,
    source: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoTitle: 'Exer Videos',
    videoTime: '15 Min',
    paused: true,
    favorite: false
  },
  {
    id: 4,
    source: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoTitle: 'Yoga Videos',
    videoTime: '25 Min',
    paused: true,
    favorite: false
  },
]

export const relatedVideos = [
  {
    id: 1,
    title: 'Yoga',
    detail: 'This Video is about yoga classes',
    duration: '30 minutes',
    videoSource: 'https://vjs.zencdn.net/v/oceans.mp4',
  },
  {
    id: 2,
    title: 'Fitness',
    detail: 'This Video is about Fitness classes',
    duration: '15 minutes',
    videoSource: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',

  },

]

export const videoCategories = [
  {
    id: 1,
    categoryImage: 'https://firebasestorage.googleapis.com/v0/b/react-native-bizzies.appspot.com/o/videos%2Ffitness.jpeg?alt=media&token=34464aa6-74d7-49d6-993d-2d906ec517c9',
    category: 'Fitness',
    description: 'This class is about Fitness',
  },
  {
    id: 2,
    categoryImage: 'https://firebasestorage.googleapis.com/v0/b/react-native-bizzies.appspot.com/o/videos%2Fexercise.jpg?alt=media&token=1719fd9d-a747-4ea1-a96b-8f409d92e938',
    category: 'Exercise',
    description: 'This class is about exercise',
  },
  {
    id: 3,
    categoryImage: 'https://firebasestorage.googleapis.com/v0/b/react-native-bizzies.appspot.com/o/videos%2Fyouga.jpg?alt=media&token=fa910d75-1fbd-4ef7-abeb-7d5e68066d53',
    category: 'Yoga',
    description: 'This class is about Yoga',
  },

]

export const dummyVideos = [
  {
    id: 1,
    category: 'Yoga',
    description: 'This class is about yoga for beginners',
    title: 'Yoga video',
    video_thumbanil: 'https://firebasestorage.googleapis.com/v0/b/react-native-bizzies.appspot.com/o/videos%2Fyouga.jpg?alt=media&token=fa910d75-1fbd-4ef7-abeb-7d5e68066d53',
    video_url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  },
  {
    id: 2,
    category: 'Fitness',
    description: 'This class is about fitness',
    title: 'Fitness video',
    video_thumbanil: 'https://firebasestorage.googleapis.com/v0/b/react-native-bizzies.appspot.com/o/videos%2Ffitness.jpeg?alt=media&token=34464aa6-74d7-49d6-993d-2d906ec517c9',
    video_url: 'https://vjs.zencdn.net/v/oceans.mp4',
  },
  {
    id: 3,
    category: 'Yoga',
    description: 'This class is about yoga for advance level',
    title: 'Yoga video',
    video_thumbanil: 'https://firebasestorage.googleapis.com/v0/b/react-native-bizzies.appspot.com/o/videos%2Fordernow.png?alt=media&token=632cae61-db06-4d6b-8d99-49895673e71f',
    video_url: 'https://vjs.zencdn.net/v/oceans.mp4'
  },
  {
    id: 4,
    category: 'Exercise',
    description: 'This class is about exercise',
    title: 'Exercise video',
    video_thumbanil: 'https://firebasestorage.googleapis.com/v0/b/react-native-bizzies.appspot.com/o/videos%2Fexercise.jpg?alt=media&token=1719fd9d-a747-4ea1-a96b-8f409d92e938',
    video_url: 'https://vjs.zencdn.net/v/oceans.mp4',
  },
]


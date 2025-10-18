import { SET_CURRENT_ROUTE, USER, VIDEOS, FAVORITE_VIDEOS, RATING, CATEGORIES, PRODUCTS, EXPLORECLASSES, YOURCLASSES, PREEXISTINGCONDITION } from '../types';
const initialState = {
  user: {},
  // currentRoute: null,
  currentRoute: '',
  videos: {},
  favorite_videos: [],
  rating: '',
  categories: [],
  shopProducts: [],
  explore_classes:[],
  your_classes:[],
  pre_existing_condition:''

};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case USER: {
      return {
        ...state,
        user: action.payload,
      }
    }

    case SET_CURRENT_ROUTE: {
      return {
        ...state,
        currentRoute: action.payload,
      };
    }

    case VIDEOS: {
      return {
        ...state,
        videos: action.payload,
      };
    }

    case FAVORITE_VIDEOS: {
      return {
        ...state,
        favorite_videos: action.payload,
      };
    }

    case RATING: {
      return {
        ...state,
        rating: action.payload,
      };
    }

    case CATEGORIES: {
      return {
        ...state,
        categories: action.payload,
      };
    }

    case PRODUCTS: {
      return {
        ...state,
        shopProducts: action.payload,
      };
    }
    case EXPLORECLASSES: {
      return {
        ...state,
        explore_classes: action.payload,
      };
    }
    case YOURCLASSES: {
      return {
        ...state,
        your_classes: action.payload,
      };
    }
    case PREEXISTINGCONDITION: {
      return {
        ...state,
        pre_existing_condition: action.payload,
      };
    }

    default:
      return state;
  }
};
export default reducer;

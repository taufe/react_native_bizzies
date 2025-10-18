import { SET_CURRENT_ROUTE, USER, VIDEOS, FAVORITE_VIDEOS, RATING, CATEGORIES, PRODUCTS, EXPLORECLASSES, YOURCLASSES, PREEXISTINGCONDITION } from '../types';

export const user_setup = payload => {
  return {
    type: USER,
    payload: payload,
  };
};

export const setCurrentRoute = data => {
  return {
    type: SET_CURRENT_ROUTE,
    payload: data,
  };
};

export const setVideos = data => {
  return {
    type: VIDEOS,
    payload: data,
  };
};

export const set_favorite_videos = data => {
  return {
    type: FAVORITE_VIDEOS,
    payload: data,
  };
};

export const set_rating = data => {
  return {
    type: RATING,
    payload: data,
  };
};

export const set_categories = data => {
  return {
    type: CATEGORIES,
    payload: data,
  };
};

export const SetShopProducts = data => {
  return {
    type: PRODUCTS,
    payload: data,
  };
};
export const setExploreClasses = data => {
  return {
    type: EXPLORECLASSES,
    payload: data,
  };
};
export const setYourClasses = data => {
  return {
    type: YOURCLASSES,
    payload: data,
  };
};
export const setPreExistingCondition = data => {
  return {
    type: PREEXISTINGCONDITION,
    payload: data,
  };
};

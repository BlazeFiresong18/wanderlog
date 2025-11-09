import Cookies from 'js-cookie';

export const getCookie = (name) => {
  return Cookies.get(name);
};

export const setCookie = (name, value, days = 365) => {
  Cookies.set(name, value, { expires: days });
};

export const removeCookie = (name) => {
  Cookies.remove(name);
};

// Generate or get user cookie for anonymous users
export const getUserCookie = () => {
  let userCookie = getCookie('userCookie');
  if (!userCookie) {
    userCookie = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    setCookie('userCookie', userCookie);
  }
  return userCookie;
};

// Theme management
export const getTheme = () => {
  return getCookie('theme') || 'light';
};

export const setTheme = (theme) => {
  setCookie('theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
};

export const initTheme = () => {
  const theme = getTheme();
  setTheme(theme);
};

// Post interactions
export const getLikedPosts = () => {
  const liked = getCookie('liked_posts');
  return liked ? JSON.parse(liked) : [];
};

export const addLikedPost = (postId) => {
  const liked = getLikedPosts();
  if (!liked.includes(postId)) {
    liked.push(postId);
    setCookie('liked_posts', JSON.stringify(liked));
  }
};

export const getFavoritedPosts = () => {
  const favorited = getCookie('favorited_posts');
  return favorited ? JSON.parse(favorited) : [];
};

export const addFavoritedPost = (postId) => {
  const favorited = getFavoritedPosts();
  if (!favorited.includes(postId)) {
    favorited.push(postId);
    setCookie('favorited_posts', JSON.stringify(favorited));
  }
};

export const removeFavoritedPost = (postId) => {
  const favorited = getFavoritedPosts();
  const updated = favorited.filter(id => id !== postId);
  setCookie('favorited_posts', JSON.stringify(updated));
};

export const getViewedPosts = () => {
  const viewed = getCookie('viewed_posts');
  return viewed ? JSON.parse(viewed) : [];
};

export const addViewedPost = (postId) => {
  const viewed = getViewedPosts();
  if (!viewed.includes(postId)) {
    viewed.push(postId);
    setCookie('viewed_posts', JSON.stringify(viewed));
  }
};


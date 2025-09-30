// Local storage utilities for user data

export interface UserData {
  email: string;
  name: string;
  isFirstLogin: boolean;
  bookmarks: string[];
  recentlyViewed: string[];
}

export const getUserData = (): UserData | null => {
  if (typeof window === 'undefined') return null;
  
  const data = localStorage.getItem('user');
  if (!data) return null;
  
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
};

export const saveUserData = (data: UserData) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('user', JSON.stringify(data));
};

export const isUserLoggedIn = (): boolean => {
  return getUserData() !== null;
};

export const toggleBookmark = (bookId: string): boolean => {
  const userData = getUserData();
  if (!userData) return false;

  const bookmarks = userData.bookmarks || [];
  const index = bookmarks.indexOf(bookId);
  
  if (index > -1) {
    bookmarks.splice(index, 1);
  } else {
    bookmarks.push(bookId);
  }

  saveUserData({ ...userData, bookmarks });
  return index === -1; // Returns true if bookmarked, false if unbookmarked
};

export const isBookmarked = (bookId: string): boolean => {
  const userData = getUserData();
  if (!userData) return false;
  return (userData.bookmarks || []).includes(bookId);
};

export const addToRecentlyViewed = (bookId: string) => {
  const userData = getUserData();
  if (!userData) return;

  let recentlyViewed = userData.recentlyViewed || [];
  
  // Remove if already exists
  recentlyViewed = recentlyViewed.filter(id => id !== bookId);
  
  // Add to beginning
  recentlyViewed.unshift(bookId);
  
  // Keep only last 5
  recentlyViewed = recentlyViewed.slice(0, 5);

  saveUserData({ ...userData, recentlyViewed });
};

export const markAsReturningUser = () => {
  const userData = getUserData();
  if (!userData) return;
  
  saveUserData({ ...userData, isFirstLogin: false });
};


export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
  },
  BLOG: {
    GET_ALL: "/api/user/blogs",
    GET_BY_SLUG: "/api/user/blogs/{slug}",
    CREATE: "/api/blogs",
    UPDATE: "/api/blogs/{id}",
    DELETE: "/api/blogs/{id}",
    UPLOAD_IMAGE: "/api/blogs/upload-image",
  },
  COMMENT: {
    CREATE: "/api/comments",
    UPDATE: "/api/comments/{commentId}",
    DELETE: "/api/comments/{commentId}",
  },
  LIKE: {
    CREATE: "/api/likes",
    REMOVE: "/api/likes/{blogId}",
  },
  BOOKMARK: {
    GET_ALL: "/api/bookmarks",
    CREATE: "/api/bookmarks",
    REMOVE: "/api/bookmarks/{blogId}",
  },
  DROPDOWN: {
    AUTHOR: "/api/dropdown/author",
    CATEGORY: "/api/dropdown/category",
  },
  AUTHOR: {
    GET_PROFILE: "/api/users/authors",
  },
  FOLLOW: {
    CREATE: "/api/follows",
    DELETE: "/api/follows/{authorId}",
  },
  CATEGORY: {
    GET_ALL: "/api/categories",
    GET_BY_ID: "/api/categories/{id}",
    CREATE: "/api/categories",
    UPDATE: "/api/categories/{id}",
    DELETE: "/api/categories/{id}",
  },
};

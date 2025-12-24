const baseUrl = import.meta.env.VITE_API_BASE_URL;
export const api = {
  user: {
    get: `${baseUrl}/api/user`,
  },
  auth: {
    login: `${baseUrl}/api/user/login`,
    logout: `${baseUrl}/api/user/logout`,
    profile: `${baseUrl}/api/user/profile`,
  },
  posts: {
    list: `${baseUrl}/api/post/get_list`,
    delete: `${baseUrl}/api/post`,
    get: `${baseUrl}/api/post`,
    preview: `${baseUrl}/post`,
  },
  tags: {
    list: `${baseUrl}/api/tag/get_list`,
    delete: `${baseUrl}/api/tag`,
    get: `${baseUrl}/api/tag`,
  },
  sites: {
    list: `${baseUrl}/api/site/get_list`,
    delete: `${baseUrl}/api/site`,
    get: `${baseUrl}/api/site`,
  },
  media: {
    status: `${baseUrl}/media/status`,
    list: `${baseUrl}/api/media/`,
    delete: `${baseUrl}/api/media/delete`,
    upload: `${baseUrl}/api/media/upload`,
  },
};

import axios from 'axios';
import { CommonActions } from '@react-navigation/native';
import { storeToken, getToken, removeToken } from '../helpers';
import { navigationRef } from './navigationservices';
import { env } from '../env';
import { getDeviceHeaders } from '../helpers/metricsData';

export const apiInstance = axios.create({
  baseURL: env.baseUrl,
  timeout: 60_000,
  headers: {
    'Content-Type': 'text/plain',
  },
});

apiInstance.interceptors.request.use(
  async request => {
    console.log({ request });
    const token = (await getToken()) || '';
    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`);
    }

    // Device headers
    // const deviceHeaders = await getDeviceHeaders(token);

    // Object.entries(deviceHeaders).forEach(([key, value]) => {
    //   request.headers.set(key, String(value));
    //   // console.log(key, String(value));
    // });
    // const accessToken = "";
    // if (accessToken) {
    //   request.headers.set("accessToken", accessToken);
    // }
    // request.headers.set('content-type', `application/json`);
    // const originalBody = request?.data;

    // if (
    //   originalBody &&
    //   typeof originalBody === "object" &&
    //   originalBody.sessionId !== undefined
    // ) {
    //   originalBody.sessionId = sessionId;
    // }
    // if (
    //   originalBody &&
    //   typeof originalBody === "object" &&
    //   originalBody.SessionId !== undefined
    // ) {
    //   originalBody.SessionId = sessionId;
    // }

    return request;
  },
  async error => {
    return Promise.reject(error);
  },
);

let isLoggingOut = false;
apiInstance.interceptors.response.use(
  response => {
        console.log({ response });
    return response;
  },
  async error => {
    const status = error?.response?.status;
    error.config;
    const isAuthRoute = error.config?.url?.includes('/logout');

    if (status === 401 && !isAuthRoute && !isLoggingOut) {
      console.log('Unauthorized — logging out user.');

      try {
        await removeToken();

        navigationRef?.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: 'Logout' }],
          }),
        );
      } catch (err) {
        console.error('Error removing token:', err);
      }
    }

    // You can handle other errors (404, 500, etc.) here if needed
    return Promise.reject(error);
  },
);

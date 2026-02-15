// devicePayload.ts
import { Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { getUserAgent } from 'react-native-user-agent';

let cachedPayload: any = null; // avoid refetching every request

export const getDeviceHeaders = async (tokenId: string) => {
  if (cachedPayload) return cachedPayload;

  let ip = '';
  let geo: any = {};

  try {
    const ipRes = await fetch('https://api.ipify.org?format=json');
    if (ipRes.ok) {
      const data = await ipRes.json();
      ip = data.ip;
    }
  } catch (e) {
    console.warn('IP fetch failed', e);
  }

  try {
    const geoRes = await fetch('https://ipapi.co/json/');
    if (geoRes.ok) {
      geo = await geoRes.json();
    }
  } catch (e) {
    console.warn('Geo fetch failed', e);
  }
  const userAgent = await DeviceInfo.getUserAgent();
  //   const userAgent = await getUserAgent();
  const deviceName = await DeviceInfo.getDeviceName();
  const deviceModel = DeviceInfo.getModel();
  const platform: string = Platform.OS;

  cachedPayload = {
    ip_address: ip,
    user_agent: userAgent,
    device: `${deviceName} (${deviceModel})`,
    location: geo.city ? `${geo.city} ${geo.region}, ${geo.country_name}` : '',
    platform: `${DeviceInfo.getSystemName()} ${DeviceInfo.getSystemVersion()}`,
    browser: 'Quote Request mobile App',
    token_id: tokenId,
    'User-Agent': 'Quote Request mobile',
    'User-Device': `${DeviceInfo.getSystemName()} ${DeviceInfo.getSystemVersion()}`,
    'User-Device-Platform': platform,
  };

  return cachedPayload;
};

import React from 'react';
import { Text } from 'react-native-paper';
import { ScaledSheet, scale } from 'react-native-size-matters';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { theme as themeColor } from '../theme';

import BtnBack from '../components/btnBack';
import BellIcon from '../../assets/icons/bell';
import { Pressable, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import MaterialDesign from 'react-native-vector-icons/Feather';
import { Menu, MenuItem } from 'react-native-material-menu';
import { useNotificationBeep } from '../helpers/usenotifySound';
import SettingsIcon from '../../assets/icons/settings';

interface Props {
  title: string;
  subTitle?: string;
  showNav: boolean;
  showIcon?: boolean;
  showAvata?: boolean;
  navigation: NavigationProp<ParamListBase>;
  ismodalHeader?: boolean;
  onPress?: () => void;
  notificationCount?: number; // 👈 add prop for dynamic count
}

const MenuRow = ({
  icon,
  label,
}: {
  icon?: React.ReactNode;
  label: string;
}) => (
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <View style={{ minWidth: 10, alignItems: 'center', marginRight: 12 }}>
      {icon}
    </View>
    <Text>{label}</Text>
  </View>
);

const CustomHeader: React.FC<Props> = ({
  title,
  subTitle = '',
  showNav,
  showIcon = false,
  showAvata = true,
  navigation,
  ismodalHeader = false,
  onPress = undefined,
  // notificationCount = 0,
}) => {
  const { data, handleLogout } = useCurrentUser();
  const notificationCount = useSelector(
    (state: RootState) =>
      state.notifications.allNotifications.filter(n => n.read_at == null)
        .length,
  );
  const notificationList = useSelector(
    (state: RootState) => state.notifications.allNotifications || [],
  );
  const menuRefs = React.useRef<{ [key: number]: any }>({});

  const setMenuRef = (id: number, ref: any) => {
    menuRefs.current[id] = ref;
  };

  const hideMenu = (id: number) => {
    menuRefs.current[id]?.hide();
  };

  const showMenu = (id: number) => {
    menuRefs.current[id]?.show();
  };
  useNotificationBeep(notificationList);

  return (
    <View style={[styles.container, { elevation: ismodalHeader ? 0 : 1 }]}>
      {showNav ? (
        <BtnBack navigation={navigation} backPress={onPress} />
      ) : subTitle ? (
        <View
          style={{
            alignItems: 'flex-start',
            maxWidth: scale(250),
          }}
        >
          <Text numberOfLines={1} ellipsizeMode="tail" style={styles.subTitle}>
            {subTitle}
          </Text>
        </View>
      ) : (
        <View style={{ width: 20 }} />
      )}

      <View style={styles.testWrapper}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {title}
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {showAvata ? (
          <Menu
            ref={ref => setMenuRef(1, ref)}
            onRequestClose={() => hideMenu(1)}
            anchor={
              <Pressable
                onPress={e => {
                  showMenu(1);
                }}
              >
                {/* onPress={() => navigation?.navigate('Profile')} */}
                {/* <Avatar.Image
                  size={30}
                  source={{ uri: data?.profile_picture }}
                  style={{ marginRight: 8 }}
                /> */}
                <MaterialDesign size={18} style={{marginRight:8}} name="menu" />
              </Pressable>
            }
          >
            <MenuItem
              onPress={() => {
                hideMenu(1);
                navigation?.navigate('Profile');
              }}
            >
              <MenuRow
                icon={<MaterialDesign size={18} name="user" />}
                label="Profile"
              />
            </MenuItem>
            <MenuItem
              onPress={() => {
                hideMenu(1);
                navigation?.navigate('Settings');
              }}
            >
              <MenuRow
                icon={<SettingsIcon isFocused={false} />}
                label="Settings"
              />
            </MenuItem>

            <MenuItem
              onPress={() => {
                hideMenu(1);
                handleLogout();
                // navigation.navigate('MyRequestDetails', { item });
              }}
            >
              <MenuRow
                icon={<MaterialDesign size={18} name="log-out" />}
                label="Logout"
              />
            </MenuItem>
          </Menu>
        ) : (
          <View></View>
        )}

        {showIcon ? (
          <Pressable onPress={() => navigation?.navigate('Notification')}>
            <View style={{ position: 'relative' }}>
              <BellIcon />

              {notificationCount > 0 && (
                <View style={styles.badgeContainer}>
                  <Text style={styles.badgeText}>
                    {notificationCount > 99 ? '99+' : notificationCount}
                  </Text>
                </View>
              )}
            </View>
          </Pressable>
        ) : (
          <View style={{ width: 20 }} />
        )}
        <MaterialDesign size={25} name="shopping-cart" />
      </View>
    </View>
  );
};

const styles = ScaledSheet.create({
  container: {
    height: '52@s',
    backgroundColor: themeColor.colors.background,
    paddingVertical: '10@vs',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: '10@s',
  },
  testWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: scale(20),
    fontWeight: '700',
    color: themeColor.colors.darkText,
    textAlign: 'center',
    flexShrink: 1,
  },
  subTitle: {
    fontSize: scale(23),
    fontWeight: '800',
    color: themeColor.colors.darkText,
  },

  // 🔔 Badge Styles
  badgeContainer: {
    position: 'absolute',
    right: -2,
    top: -8,
    backgroundColor: '#F04438',
    borderRadius: scale(10),
    minWidth: scale(16),
    height: scale(16),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#fff',
    fontSize: scale(10),
    fontWeight: '700',
  },
  left: {
    width: scale(80), // 👈 fixed column
    justifyContent: 'center',
  },

  right: {
    width: scale(80), // 👈 mirror left for symmetry
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});

export default CustomHeader;

// NavigationService.ts
import {
  createNavigationContainerRef,
  StackActions,
  CommonActions,
} from '@react-navigation/native';


export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Profile: { userId: string };
  Settings: undefined;
};

export const navigationRef = createNavigationContainerRef<RootStackParamList>();


export function navigate<RouteName extends keyof RootStackParamList>(
  ...args: undefined extends RootStackParamList[RouteName]
    ? [screen: RouteName] | [screen: RouteName, params: RootStackParamList[RouteName]]
    : [screen: RouteName, params: RootStackParamList[RouteName]]
) {
  if (navigationRef.isReady()) {
    // @ts-expect-error — safely ignore, React Navigation's types are a bit loose here
    navigationRef.navigate(...args);
  }
}


export function resetTo(routeName: keyof RootStackParamList) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: routeName as never }],
      }),
    );
  }
}

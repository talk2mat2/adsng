// import { ScrollView, StyleSheet } from 'react-native';

// const Layouts = ({ children }: { children: React.ReactNode }) => {
//   return (
//     <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
//       {children}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingTop: '8%',
//   },
// });

// export default Layouts;

import { ScrollView, StyleSheet } from 'react-native';

const Layouts = ({ children }: { children: React.ReactNode }) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: '8%',
    paddingBottom: 50, // add padding for scroll spacing
    flexGrow: 1, // makes scrollable content grow properly
  },
});

export default Layouts;

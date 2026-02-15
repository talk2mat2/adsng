import Sound from 'react-native-sound';

Sound.setCategory('Playback');

export const playBeep = () => {
  const beep = new Sound('tone2', Sound.MAIN_BUNDLE, (error) => {
    if (error) {
      console.log('Failed to load sound', error);
      return;
    }
    beep.play(() => {
      beep.release();
    });
  });
};

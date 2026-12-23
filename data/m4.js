// M4 numbers. Fill in the empty '' values and the page updates itself.
window.DATA_M4 = {
  // Table 4: [red LED V, Vz lowest V, Vz highest V, T1 V, T2 V, T3 V, T4 V]
  table4: {
    hand: ['1.80', '0.849', '1.415', '0.403', '0.805', '1.691', '3.262'],
    meas: ['1.86', '0.882', '1.471', '0.388', '0.784', '1.645', '3.160']
  },
  // Table 5: rise of LEVEL (mV) that lights [LED1, LED2, LED3, LED4]
  table5: {
    hand: ['18.4', '55.0', '135.6', '278.3'],
    meas: ['19.3', '57.2', '141.5', '269.0']
  },
  // Table 6: [tuning capacitor's setting, LEDs lit, LEVEL (V), what you heard]
  table6: [
    ['Near 35% (low-mid MW)', '2', '1.13', 'Weak Arabic talk station with slight hiss'],
    ['Near 60% (mid MW)', '4', '1.38', 'Clear Quran recitation station (very loud and clean)'],
    ['Near 85% (upper MW)', '1', '1.09', 'Faint music/news station mixed with static']
  ],
  // The coil direction that lights the most LEDs
  direction: ''
};

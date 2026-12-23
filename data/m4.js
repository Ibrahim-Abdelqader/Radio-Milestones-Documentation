// M4 numbers. Fill in the empty '' values and the page updates itself.
window.DATA_M4 = {
  // Table 4: [red LED V, Vz lowest V, Vz highest V, T1 V, T2 V, T3 V, T4 V]
  table4: {
    hand: ['', '', '', '', '', '', ''],
    meas: ['', '', '', '', '', '', '']
  },
  // Table 5: rise of LEVEL (mV) that lights [LED1, LED2, LED3, LED4]
  table5: {
    hand: ['', '', '', ''],
    meas: ['', '', '', '']
  },
  // Table 6: [tuning capacitor's setting, LEDs lit, LEVEL (V), what you heard]
  table6: [['', '', '', ''], ['', '', '', ''], ['', '', '', '']],
  // The coil direction that lights the most LEDs
  direction: ''
};

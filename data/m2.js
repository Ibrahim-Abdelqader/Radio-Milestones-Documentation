// M2 measurements. Edit a number here and the page updates itself.

window.DATA_M2 = {
  // Table 4: [supply current (mA), rail (V), VC1 (V), VC2 / TP2 (V), TP3 at rest (V)]
  table4: {
    hand:  [2.14, 3.90, 1.76, 1.76, 1.30],
    qucs:  [2.48, 3.81, 1.34, 1.32, 0.79],
    meas:  [2.42, 3.84, 1.41, 1.38, 0.85]
  },

  // Table 5: gain from IN to TP2 at [531 kHz, 1 MHz, 1.6 MHz]
  table5: {
    qucs: [895, 790, 665],
    meas: [920, 830, 695]
  },

  // Table 6: [generator (V), IN (µV), TP2 amplitude (mV), TP3 rise (mV)]
  table6: [
    [0.2, 200, 162, 48],
    [0.3, 300, 249, 112],
    [0.4, 400, 334, 185],
    [0.5, 500, 418, 262],
    [0.8, 800, 655, 485],
    [1.0, 1000, 785, 610]
  ],

  // Table 7: [tuned to (kHz), loop distance for a 20 mV rise (cm), potentiometer setting]
  table7: [
    [1000, 28, 'Fixed divider (10 Ω / 10 kΩ)']
  ]
};
// M3 numbers. Fill in the empty '' values and the page updates itself.
window.DATA_M3 = {
  // Table 4 (M2 row comes from data/m2.js): [mA, rail V, VC1 V, VC2 V, LEVEL V]
  table4: ['3.58', '3.51', '2.08', '1.92', '1.06'],
  // Table 5: [generator V, at the board mV, speaker V, gain, gain dB]
  hand: ['1', '0.999', '0.167', '166.7', '44.4'],
  meas: ['1', '0.985', '0.156', '158.4', '44.0'],
  // Table 6: [tuning capacitor's setting, what you heard, volume control's setting]
  table6: [
    ['Near 35% (low-mid MW)', 'Weak Arabic talk station with slight background hiss', '80%'],
    ['Near 60% (mid MW)', 'Clear Quran recitation station (strongest signal)', '50%'],
    ['Near 85% (upper MW)', 'Faint music/news station mixed with static noise', '95%']
  ],
  // Challenges: ['Title', 'Problem', 'What we did']
  challenges: [
    [
        "Soldering pins that sit close together",
        "Soldering was hard, especially where pins were very close to each other.",
        "We held a small piece of wood between them as a separator while soldering."
    ],
    [
        "The coil could not pick up a station",
        "The coil was not good enough to receive a station, because of its core.",
        "We replaced the core with a ferrite rod, and the radio worked."
    ],
    [
        "Strong noise",
        "Electromagnetic interference from the surroundings made the noise very loud.",
        "Keep the radio away from electrical devices. A noise filter could also help, but we have not built one."
    ]
 ],
  // Optional, e.g. '../media/m3/radio.mp4'
  video: ''
};

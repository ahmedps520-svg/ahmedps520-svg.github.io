/* Physics: Unit 13 Sound (13.1 to 13.4) */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: 'physics',
  name: 'Physics',
  emoji: '🔊',
  color: 'phys',
  units: 'Unit 13 Sound',
  lessons: [
  /* ───────────────────────── 13.1 ───────────────────────── */
  {
    id: 'p131', code: '13.1', unit: 'Unit 13 Sound',
    title: 'Loudness and amplitude',
    intro: 'Bigger vibrations make bigger waves, and bigger waves sound louder.',
    diagram: 'amplitude',
    notes: `
<h3>What is sound?</h3>
<ul>
<li>All sounds are made by something <b>vibrating</b> (a guitar string, a loudspeaker cone, your vocal cords).</li>
<li>The vibrations pass on to the particles around them. Sound travels as a <b>wave</b> of particles pushed together (<b>compressions</b>) and spread apart (<b>rarefactions</b>).</li>
<li>Sound is a <b>longitudinal</b> wave: the particles vibrate <b>backwards and forwards</b> in the same direction the wave travels.</li>
<li>Sound needs a <b>medium</b> (solid, liquid or gas). It <b>cannot travel through a vacuum</b> (empty space), because there are no particles to vibrate.</li>
<li><b>Bell jar experiment</b>: a ringing bell in a jar goes quiet as the air is pumped out, even though you can still see the bell moving.</li>
<li>Sound travels at about <b>340 m/s in air</b>. It travels <b>faster in liquids, and fastest in solids</b>, because the particles are closer together.</li>
</ul>

<h3>Why sound gets quieter as it travels</h3>
<p>As sound travels, its <b>energy spreads out</b> and is <b>transferred to the surroundings</b>. The vibrations get smaller, so the <b>amplitude decreases</b> and the sound is quieter. (The frequency and pitch don't change.)</p>
<h3>Seeing sound: the oscilloscope</h3>
<ul>
<li>A <b>microphone</b> turns sound into an electrical signal. An <b>oscilloscope</b> shows it as a wave trace on a screen.</li>
<li>The trace is a picture of the vibration. (The real sound wave is longitudinal, but the trace looks like a transverse wave.)</li>
</ul>

<h3>Amplitude and loudness</h3>
<ul>
<li><b>Amplitude</b> = the <b>maximum distance a particle moves from its rest position</b>. On a trace, it's the height from the <b>middle line to the top of a peak</b> (not peak to trough!).</li>
<li><b>Bigger amplitude → louder sound</b>. The wave carries <b>more energy</b>.</li>
<li>Hit a drum harder → bigger vibrations → bigger amplitude → louder.</li>
<li>Changing the loudness does <b>not</b> change the pitch: the number of waves on the screen stays the same, only the height changes.</li>
</ul>
`,
    terms: [
      ['Vibration', 'A rapid backwards-and-forwards movement. All sounds come from vibrations.'],
      ['Longitudinal wave', 'A wave where particles vibrate in the same direction the wave travels (like sound).'],
      ['Compression', 'Region where particles are squashed close together.'],
      ['Rarefaction', 'Region where particles are spread apart.'],
      ['Medium', 'The material a wave travels through (solid, liquid or gas).'],
      ['Vacuum', 'Empty space with no particles. Sound cannot travel through it.'],
      ['Amplitude', 'Maximum distance a particle moves from its rest position; bigger amplitude = louder.'],
      ['Oscilloscope', 'Device that shows a sound (from a microphone) as a wave trace.']
    ],
    mcq: [
      ['All sounds are produced by…', ['light', 'vibrations', 'electricity', 'heat'], 1, 'Something must vibrate to make a sound.'],
      ['Why can\'t sound travel through space?', ['It is too cold', 'There are no particles to vibrate', 'It is too dark', 'Sound is too slow'], 1, 'Space is a vacuum; sound needs a medium.'],
      ['Sound travels fastest through…', ['a vacuum', 'air', 'water', 'steel'], 3, 'Particles are closest together in solids.'],
      ['What does amplitude measure on an oscilloscope trace?', ['Number of waves per second', 'Height from the middle line to a peak', 'Distance between two peaks', 'Speed of the wave'], 1, 'Amplitude = centre line to top of a peak.'],
      ['A guitar string is plucked harder. What happens?', ['Higher pitch', 'Bigger amplitude, louder sound', 'Lower pitch', 'Smaller amplitude'], 1, 'More energy → bigger vibrations → louder.'],
      ['Sound is a ___ wave.', ['transverse', 'longitudinal', 'electromagnetic', 'light'], 1, 'Particles vibrate along the direction of travel.'],
      ['In a bell jar, as air is removed the sound…', ['gets louder', 'gets quieter', 'gets higher', 'stays the same'], 1, 'Fewer particles to carry the vibrations.'],
      ['Roughly how fast does sound travel in air?', ['3 m/s', '340 m/s', '3000 km/s', '300 000 km/s'], 1, 'About 340 m/s (300 000 km/s is the speed of light).']
    ],
    cards: [
      ['How is sound made?', 'By something vibrating.'],
      ['Sound is what type of wave?', 'Longitudinal: particles vibrate parallel to the direction the wave travels.'],
      ['Compressions and rarefactions', 'Compression = particles squashed together. Rarefaction = particles spread out.'],
      ['Can sound travel through a vacuum?', 'No: no particles to pass on vibrations. (Bell jar experiment.)'],
      ['Speed of sound: solid, liquid, gas', 'Fastest in solids, then liquids, slowest in gases (about 340 m/s in air).'],
      ['Amplitude', 'Max distance a particle moves from rest. On a trace: middle line to top of peak.'],
      ['Bigger amplitude means…', 'Louder sound, more energy.']
    ],
    exam: [
      { cmd: 'Explain', marks: 2, q: 'Astronauts on a spacewalk cannot hear each other shout. Explain why.', ms: ['space is a vacuum / there is no air', 'sound needs particles/a medium to travel through (vibrations cannot be passed on)'], tip: 'Use the word vacuum or medium.' },
      { cmd: 'Describe', marks: 2, q: 'Describe how the oscilloscope trace changes when a sound gets louder but the pitch stays the same.', ms: ['the waves get taller / amplitude increases', 'the number of waves (spacing) stays the same'], tip: 'Mention what changes AND what stays the same.' },
      { cmd: 'Describe', marks: 3, q: 'Describe how sound travels from a loudspeaker to your ear.', ms: ['loudspeaker cone vibrates', 'makes air particles vibrate / pass the vibration on', 'as compressions and rarefactions / longitudinal wave', 'vibrations reach the ear (eardrum vibrates)'], max: 3, tip: 'Start at the source, end at the ear.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why a sound travels faster through a steel rail than through air.', ms: ['particles in a solid are closer together', 'so vibrations are passed on more quickly'], tip: 'Particles idea + effect.' }
    ]
  },
  /* ───────────────────────── 13.2 ───────────────────────── */
  {
    id: 'p132', code: '13.2', unit: 'Unit 13 Sound',
    title: 'Pitch and frequency',
    intro: 'Faster vibrations make more waves per second and a higher note.',
    diagram: 'frequency',
    notes: `
<h3>Frequency</h3>
<ul>
<li><b>Frequency</b> = the <b>number of vibrations (complete waves) per second</b>.</li>
<li>Unit: <b>hertz (Hz)</b>. 1 Hz = 1 vibration per second. 1 kHz = 1000 Hz.</li>
<li><b>Higher frequency → higher pitch</b> (a squeak). Lower frequency → lower pitch (a rumble).</li>
</ul>

<h3>On an oscilloscope</h3>
<ul>
<li><b>More waves squeezed onto the screen</b> (waves closer together) = <b>higher frequency</b> = higher pitch.</li>
<li>Fewer, more spread-out waves = lower frequency = lower pitch.</li>
<li>Pitch and loudness are separate: a sound can be high and quiet, or low and loud.</li>
</ul>

<h3>Wavelength</h3>
<p><b>Wavelength</b> is the distance from one compression to the next (or one peak to the next). Sound travels at the same speed, so a <b>higher frequency means a shorter wavelength</b>.</p>

<h3>Labelling a wave</h3>
{{dg:waveLabels}}
<ul>
<li><b>A</b>: from one peak to the next = <b>one wavelength</b>.</li>
<li><b>B</b>: from the middle line to a peak = <b>amplitude</b>.</li>
<li><b>C</b>: from one place where the wave crosses the middle line to the next = <b>half a wavelength</b>.</li>
<li><b>D</b>: peak to trough = <b>2 × amplitude</b>. Don't pick this for amplitude!</li>
</ul>

<h3>Comparing two waves on a graph</h3>
<ul>
<li><b>Amplitude</b>: read the peak height off the scale, e.g. 4 cm vs 1 cm → 4 times bigger.</li>
<li><b>Frequency</b>: count how many squares one full wave takes. If wave A repeats every 4 squares and wave B every 8, A has <b>2 times</b> the frequency of B.</li>
<li>A <b>tuning fork</b> makes a smooth, regular wave (a pure note). A <b>hammer</b> hitting metal makes a jagged, irregular wave (a noise). Same height = same loudness.</li>
</ul>
<h3>Hearing range</h3>
<ul>
<li>Humans can hear from about <b>20 Hz to 20 000 Hz</b> (20 kHz).</li>
<li>Sound <b>above 20 000 Hz</b> is <b>ultrasound</b>. Bats, dolphins and dogs can hear some ultrasound. Uses: <b>scanning unborn babies</b>, cleaning delicate objects, echolocation/sonar.</li>
<li>Sound <b>below 20 Hz</b> is <b>infrasound</b>. Elephants and whales use it to communicate over long distances.</li>
<li>As people get older they <b>lose the ability to hear high frequencies</b>.</li>
</ul>

<h3>Reading animal hearing graphs</h3>
{{dg:hearing}}
<p>These graphs often use a scale where <b>each line is 10 times the one below</b> (1, 10, 100, 1000, 10 000…). Read the line, not the gap. Any animal whose bar goes <b>above 20 000 Hz</b> can hear <b>ultrasound</b>.</p>
<h3>Changing pitch on instruments</h3>
<table class="tbl">
<tr><th>To get a HIGHER pitch</th><th>Because</th></tr>
<tr><td><b>Shorter</b> string</td><td>Vibrates faster</td></tr>
<tr><td><b>Tighter</b> string</td><td>Vibrates faster</td></tr>
<tr><td><b>Thinner/lighter</b> string</td><td>Vibrates faster</td></tr>
<tr><td><b>Shorter</b> column of air (e.g. less water in a bottle you blow over)</td><td>Vibrates faster</td></tr>
</table>
`,
    terms: [
      ['Frequency', 'Number of vibrations (complete waves) per second.'],
      ['Hertz (Hz)', 'Unit of frequency: 1 Hz = 1 wave per second.'],
      ['Pitch', 'How high or low a sound is. Higher frequency = higher pitch.'],
      ['Wavelength', 'Distance from one compression (or peak) to the next.'],
      ['Audible range', 'Frequencies humans can hear: about 20 Hz to 20 000 Hz.'],
      ['Ultrasound', 'Sound above 20 000 Hz, too high for humans to hear.'],
      ['Infrasound', 'Sound below 20 Hz, too low for humans to hear.']
    ],
    mcq: [
      ['Frequency is measured in…', ['decibels', 'hertz', 'metres', 'newtons'], 1, 'Hertz (Hz) = waves per second.'],
      ['A higher frequency sound has a…', ['higher pitch', 'lower pitch', 'louder volume', 'bigger amplitude'], 0, 'Frequency decides pitch.'],
      ['On an oscilloscope, a higher-pitched note shows…', ['taller waves', 'more waves closer together', 'fewer waves', 'a flat line'], 1, 'More waves on the screen = higher frequency.'],
      ['What is the normal human hearing range?', ['2–2000 Hz', '20–20 000 Hz', '200–200 000 Hz', '0–100 Hz'], 1, 'About 20 Hz to 20 kHz.'],
      ['Sound with a frequency of 40 000 Hz is called…', ['infrasound', 'ultrasound', 'audible sound', 'a decibel'], 1, 'Above 20 000 Hz = ultrasound.'],
      ['How can you make a guitar string give a higher note?', ['Make it longer', 'Loosen it', 'Make it shorter or tighter', 'Pluck it harder'], 2, 'Shorter/tighter strings vibrate faster. Plucking harder only makes it louder.'],
      ['What does 500 Hz mean?', ['500 waves per second', '500 metres per second', '500 decibels', '500 waves per minute'], 0, 'Hz = per second.'],
      ['Elephants communicate using…', ['ultrasound', 'infrasound', 'light', 'radio waves'], 1, 'Very low frequency sound travels a long way.']
    ],
    cards: [
      ['Frequency', 'Number of vibrations (waves) per second. Unit: hertz (Hz).'],
      ['Frequency and pitch', 'Higher frequency = higher pitch.'],
      ['Oscilloscope: higher pitch looks like…', 'More waves on the screen, closer together.'],
      ['Human hearing range', '20 Hz to 20 000 Hz.'],
      ['Ultrasound', 'Above 20 000 Hz. Used for baby scans, cleaning, sonar. Bats, dolphins.'],
      ['Infrasound', 'Below 20 Hz. Elephants, whales.'],
      ['Higher note on a string', 'Shorter, tighter or thinner string.'],
      ['Frequency and wavelength', 'Higher frequency → shorter wavelength.']
    ],
    exam: [
      { cmd: 'State', marks: 1, q: 'State the unit of frequency.', ms: ['hertz / Hz'], tip: 'One word.' },
      { cmd: 'Describe', marks: 2, q: 'Two notes are shown on an oscilloscope with the same settings. Note A has more waves on the screen than note B. Describe how the two notes sound different.', ms: ['A has a higher pitch (than B)', 'because A has a higher frequency'], tip: 'Compare A with B directly.' },
      { cmd: 'Explain', marks: 2, q: 'A dog whistle makes a sound at 30 000 Hz. Explain why a dog can hear it but its owner cannot.', ms: ['30 000 Hz is above the human hearing range (20 000 Hz) / it is ultrasound', 'dogs can hear higher frequencies (than humans)'], tip: 'Quote the number 20 000 Hz.' },
      { cmd: 'Suggest', marks: 2, q: 'Suggest two ways a guitarist could make a string play a higher note.', ms: ['shorten the vibrating length (press on a fret)', 'tighten the string', 'use a thinner string'], max: 2, tip: '“Harder” only changes loudness, so it scores 0.' },
      { cmd: 'Predict', marks: 1, q: 'A grandfather and his grandson listen to a sound at 18 000 Hz. Predict who is more likely to hear it.', ms: ['the grandson (older people lose high-frequency hearing)'], tip: 'Prediction backed by a reason is safest.' }
    ]
  },
  /* ───────────────────────── 13.3 ───────────────────────── */
  {
    id: 'p133', code: '13.3', unit: 'Unit 13 Sound',
    title: 'Hearing, decibels and risk',
    intro: 'How your ear works, how loudness is measured, and how loud sound damages hearing.',
    diagram: 'ear',
    notes: `
<h3>How we hear</h3>
<ol>
<li>The <b>outer ear</b> (pinna) collects sound and funnels it down the <b>ear canal</b>.</li>
<li>Sound makes the <b>eardrum</b> vibrate.</li>
<li>Three tiny bones in the middle ear, the <b>ossicles</b> (hammer, anvil, stirrup), pass on and <b>amplify</b> (make bigger) the vibrations.</li>
<li>The vibrations pass into the <b>cochlea</b>, a fluid-filled coiled tube in the inner ear. Tiny <b>hair cells</b> in the cochlea turn the vibrations into <b>electrical signals (nerve impulses)</b>.</li>
<li>The <b>auditory nerve</b> carries the signals to the <b>brain</b>, which interprets them as sound.</li>
</ol>
<p class="tip">The <b>semicircular canals</b> near the cochlea help with <b>balance</b>, not hearing.</p>

<h3>Measuring loudness: decibels (dB)</h3>
<ul>
<li>Loudness (sound level) is measured in <b>decibels (dB)</b> using a <b>sound level meter</b>.</li>
<li>0 dB is the quietest sound a person with good hearing can hear.</li>
<li>The scale is <b>not like a normal ruler</b>: every increase of <b>10 dB</b> means the sound is <b>10 times more intense</b> (and sounds about twice as loud).</li>
</ul>
<table class="tbl">
<tr><th>Sound</th><th>Approx. level</th></tr>
<tr><td>Rustling leaves / whisper</td><td>20–30 dB</td></tr>
<tr><td>Normal conversation</td><td>60 dB</td></tr>
<tr><td>Busy traffic</td><td>80–90 dB</td></tr>
<tr><td>Headphones at full volume</td><td>about 100 dB</td></tr>
<tr><td>Rock concert / nightclub</td><td>110 dB</td></tr>
<tr><td>Pain threshold</td><td>about 120–130 dB</td></tr>
<tr><td>Jet engine close up</td><td>about 140 dB</td></tr>
</table>

<h3>The risks of loud sound</h3>
<ul>
<li>Listening to sounds above about <b>85 dB for a long time</b> can damage the <b>hair cells in the cochlea</b>. This damage is <b>permanent</b>: they do not grow back.</li>
<li>The louder the sound, the <b>shorter the time</b> it takes to cause damage.</li>
<li>Very loud, sudden sounds (e.g. an explosion) can <b>burst the eardrum</b>.</li>
<li><b>Tinnitus</b>: ringing in the ears after loud noise. A warning sign of damage.</li>
</ul>

<h3>Protecting your hearing</h3>
<ul>
<li>Wear <b>ear defenders or ear plugs</b> in noisy places (factories, airports, concerts).</li>
<li><b>Turn down</b> the volume on headphones and limit listening time.</li>
<li>Move <b>further away</b> from the source of the sound.</li>
<li>Use <b>sound-absorbing</b> materials (soft surfaces, curtains) to reduce noise.</li>
</ul>
`,
    terms: [
      ['Eardrum', 'Thin membrane that vibrates when sound reaches it.'],
      ['Ossicles', 'Three tiny bones (hammer, anvil, stirrup) that pass on and amplify vibrations.'],
      ['Cochlea', 'Coiled, fluid-filled tube; hair cells turn vibrations into electrical signals.'],
      ['Auditory nerve', 'Carries signals from the cochlea to the brain.'],
      ['Decibel (dB)', 'Unit for measuring how loud a sound is.'],
      ['Sound level meter', 'Instrument that measures sound level in decibels.'],
      ['Tinnitus', 'Ringing in the ears, often caused by loud noise.'],
      ['Ear defenders', 'Protection worn over the ears to reduce loud sound.']
    ],
    mcq: [
      ['Which part of the ear turns vibrations into electrical signals?', ['Eardrum', 'Ossicles', 'Cochlea', 'Ear canal'], 2, 'Hair cells in the cochlea make nerve impulses.'],
      ['What do the ossicles do?', ['Collect sound', 'Amplify vibrations', 'Help balance', 'Carry signals to the brain'], 1, 'The three small bones pass on and amplify vibrations.'],
      ['Loudness is measured in…', ['hertz', 'decibels', 'metres', 'newtons'], 1, 'dB = decibels.'],
      ['Roughly how loud is normal conversation?', ['10 dB', '60 dB', '120 dB', '200 dB'], 1, 'About 60 dB.'],
      ['Long exposure above about ___ can damage hearing.', ['30 dB', '50 dB', '85 dB', '200 dB'], 2, 'Above about 85 dB for long periods is risky.'],
      ['Which damage is permanent?', ['Damage to hair cells in the cochlea', 'Wax in the ear canal', 'A cold', 'Tired muscles'], 0, 'Hair cells do not grow back.'],
      ['An increase of 10 dB means the sound intensity is…', ['10 times bigger', '10% bigger', 'doubled exactly', 'the same'], 0, 'The decibel scale goes up in factors of 10.'],
      ['Which part of the ear helps with balance?', ['Cochlea', 'Semicircular canals', 'Eardrum', 'Pinna'], 1, 'Semicircular canals are for balance.']
    ],
    cards: [
      ['Path of sound in the ear', 'Pinna → ear canal → eardrum → ossicles → cochlea → auditory nerve → brain.'],
      ['Eardrum', 'Vibrates when sound hits it.'],
      ['Ossicles', 'Hammer, anvil, stirrup. Amplify vibrations.'],
      ['Cochlea', 'Fluid-filled; hair cells turn vibrations into electrical signals.'],
      ['Unit of loudness', 'Decibel (dB), measured with a sound level meter.'],
      ['Danger level', 'Above about 85 dB for a long time damages hair cells permanently.'],
      ['+10 dB means…', '10 times the sound intensity.'],
      ['4 ways to protect hearing', 'Ear defenders/plugs, lower volume, limit time, move further away.']
    ],
    exam: [
      { cmd: 'Describe', marks: 4, q: 'Describe how sound waves entering the ear result in the brain hearing a sound.', ms: ['eardrum vibrates', 'ossicles/small bones pass on (and amplify) the vibrations', 'cochlea / hair cells turn vibrations into electrical signals', 'auditory nerve carries signals to the brain'], tip: 'Four marks = four steps in order.' },
      { cmd: 'Explain', marks: 2, q: 'Explain why people who work at airports wear ear defenders.', ms: ['jet engines are very loud / above 85 dB', 'long exposure damages hair cells in the cochlea / causes permanent hearing loss', 'ear defenders reduce the sound reaching the ear'], max: 2, tip: 'Risk + how the protection helps.' },
      { cmd: 'Suggest', marks: 2, q: 'Suggest two ways a teenager can reduce the risk of damaging their hearing with headphones.', ms: ['turn the volume down', 'listen for shorter times / take breaks', 'use noise-cancelling headphones so volume can be lower'], max: 2, tip: 'Practical, specific ideas.' },
      { cmd: 'Calculate', marks: 1, q: 'A sound increases from 60 dB to 80 dB. How many times more intense is it?', ms: ['100 times (10 × 10)'], tip: 'Each +10 dB = ×10. Two steps of 10 = ×100.' }
    ]
  },
  /* ───────────────────────── 13.4 ───────────────────────── */
  {
    id: 'p134', code: '13.4', unit: 'Unit 13 Sound',
    title: 'Adding up and cancelling out',
    intro: 'When two sound waves meet they add together: louder, quieter, or silence.',
    diagram: 'interference',
    notes: `
<h3>When waves meet</h3>
<ul>
<li>When two sound waves meet, they <b>add together</b>. This is called <b>interference</b> (or superposition).</li>
<li>What you hear depends on how the waves <b>line up</b>.</li>
</ul>

<h3>Adding up: louder</h3>
<ul>
<li>If the waves are <b>in step (in phase)</b>, peaks meet peaks and troughs meet troughs.</li>
<li>They <b>add up</b> to make a wave with a <b>bigger amplitude</b> → <b>louder</b> sound.</li>
<li>Called <b>constructive interference</b>.</li>
</ul>

<h3>Cancelling out: quieter or silent</h3>
<ul>
<li>If the waves are <b>exactly out of step</b> (out of phase), a peak meets a trough.</li>
<li>They <b>cancel out</b> → the amplitude is smaller, or <b>zero</b> if both waves are the same size → <b>quieter</b> or <b>silence</b>.</li>
<li>Called <b>destructive interference</b>.</li>
</ul>

<h3>Words the exam uses</h3>
<ul>
<li>In step waves <b>reinforce</b> each other (constructive interference).</li>
<li>For waves to cancel, one must be shifted by <b>half a wavelength</b> (a peak lands on a trough). Shifted by a whole wavelength, they're back in step.</li>
<li>When two waves of the same frequency combine, the <b>frequency stays the same</b>. Only the <b>amplitude</b> (loudness) changes.</li>
<li>If the out-of-step waves are different sizes, they <b>partly</b> cancel: the amplitude and loudness <b>decrease</b> but don't reach zero.</li>
</ul>
<h3>Two loudspeakers</h3>
<p>Two loudspeakers play the same note. If you walk across the room in front of them, you hear the sound get <b>louder and quieter</b>: loud where the waves arrive in step, quiet where they arrive out of step.</p>

<h3>Noise-cancelling headphones</h3>
<ol>
<li>A <b>microphone</b> on the headphones picks up the outside noise.</li>
<li>Electronics make a sound wave that is the <b>exact opposite</b> (same amplitude and frequency, but <b>peaks where the noise has troughs</b>).</li>
<li>The speaker plays this wave, and it <b>cancels out</b> the noise (destructive interference).</li>
<li>You hear your music, but much less background noise. Useful on planes, and it means you can keep the volume lower.</li>
</ol>
`,
    terms: [
      ['Interference', 'What happens when two waves meet and add together.'],
      ['In phase (in step)', 'Peaks line up with peaks, troughs with troughs.'],
      ['Out of phase (out of step)', 'Peaks line up with troughs.'],
      ['Constructive interference', 'Waves in step add up → bigger amplitude → louder.'],
      ['Destructive interference', 'Waves out of step cancel → smaller amplitude → quieter or silent.'],
      ['Noise-cancelling headphones', 'Make an opposite wave to cancel out background noise.']
    ],
    mcq: [
      ['Two sound waves meet in step (peak with peak). The result is…', ['silence', 'a louder sound', 'a higher pitch', 'a lower pitch'], 1, 'Constructive interference: amplitudes add up.'],
      ['Two identical waves meet exactly out of step. The result is…', ['silence', 'twice as loud', 'higher pitch', 'an echo'], 0, 'Peak + trough cancel completely.'],
      ['Noise-cancelling headphones work by producing…', ['a louder copy of the noise', 'an opposite (out-of-step) wave', 'ultrasound', 'a higher-pitched wave'], 1, 'The opposite wave cancels the noise.'],
      ['What is destructive interference?', ['Waves adding to make louder sound', 'Waves cancelling to make quieter sound', 'Sound bouncing off a wall', 'Sound being absorbed'], 1, 'Destructive = cancelling.'],
      ['Walking in front of two speakers playing the same note, you hear…', ['the same loudness everywhere', 'loud and quiet spots', 'a pitch change only', 'nothing'], 1, 'In-step and out-of-step positions alternate.'],
      ['Wave A has amplitude 2 cm, wave B 2 cm, in step. Resulting amplitude?', ['0 cm', '2 cm', '4 cm', '1 cm'], 2, 'In step: 2 + 2 = 4 cm.']
    ],
    cards: [
      ['Interference', 'Two waves meeting and adding together.'],
      ['In step (in phase)', 'Peak meets peak → bigger amplitude → louder. Constructive.'],
      ['Out of step (out of phase)', 'Peak meets trough → cancel → quieter/silence. Destructive.'],
      ['How noise-cancelling headphones work', 'Microphone detects noise → make opposite wave → waves cancel out.'],
      ['Two speakers, same note', 'You hear loud and quiet spots as you move.']
    ],
    exam: [
      { cmd: 'Describe', marks: 2, q: 'Describe what happens when two identical sound waves meet exactly out of step.', ms: ['peaks meet troughs / they cancel out', 'resulting amplitude is zero / silence (destructive interference)'], tip: 'Use “peak” and “trough”.' },
      { cmd: 'Explain', marks: 3, q: 'Explain how noise-cancelling headphones reduce the noise of a plane engine.', ms: ['microphone detects the engine noise', 'headphones produce a wave that is out of step/opposite (peaks where noise has troughs)', 'the waves cancel out / destructive interference', '(so less noise reaches the ear)'], max: 3, tip: 'Three marks: detect → opposite wave → cancel.' },
      { cmd: 'Predict', marks: 2, q: 'Wave X has an amplitude of 3 mm. Wave Y has an amplitude of 3 mm. Predict the amplitude when they meet (a) in step and (b) exactly out of step.', ms: ['(a) 6 mm', '(b) 0 mm'], tip: 'In step: add. Out of step: subtract.' },
      { cmd: 'Suggest', marks: 2, q: 'A student stands in front of two loudspeakers playing the same note and moves slowly sideways. Suggest what she hears and why.', ms: ['the sound gets louder and quieter (alternately)', 'waves arrive in step in some places and out of step in others'], tip: 'Observation + reason.' }
    ]
  }
  ]
});

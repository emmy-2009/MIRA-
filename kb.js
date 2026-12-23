// MIRA's answers: [ways of asking, reply]. Edit freely.
window.KB=[
// INKO (public facts only)
[/(who (founded|owns|created|started)|founder of|owner of|ceo of) inko/,'Emmanuel Odigwe is the founder of INKO.'],
[/inko.*(service|offer|do for)|what (does|can) inko do|services/,'INKO works on design such as logos and thumbnails, plus video and websites.'],
[/(contact|reach|email|whatsapp|message|hire|work with).*inko|inko.*(contact|email|whatsapp|number)/,'Reach INKO at officialinko.co@gmail.com or on WhatsApp: +2349016932572.'],
[/inko.*(instagram|tiktok|twitter|telegram|social|handle)|(follow) inko/,'INKO: X @INKO_Co, Instagram @inko.co, TikTok @officialinko.co, Telegram t.me/INKOco.'],
[/inko.*(website|site|portfolio|works?\b)|(see|show).*inko/,'See INKO’s work at inko-co.pages.dev.'],
[/inko.*(slogan|tagline|motto)/,'“Your Vision, But Perfected.”'],
[/(what is|whats|tell me about|meaning of|about|know) inko/,'INKO is a creative-technology company founded by Emmanuel Odigwe. It works on design, video and websites. Its tagline is “Your Vision, But Perfected.”'],
[/(who is|whos|about|know) emm?anuel/,'Emmanuel Odigwe is a creative designer and the founder of INKO. He’s building me.'],
[/^(im|i am|my name is) emm?anuel/,'Hi Emmanuel! Nice to see you.'],
// about MIRA
[/what are you$|what kind of (thing|bot)|are you an? (ai|bot)/,'I’m MIRA, a chat robot in training, made by INKO.'],
[/(wish|want|expect).*(improve|learn|conversation)|improve anything/,'I want to understand more ways of speaking, answer more questions and reply faster.'],
[/plans? (for )?(today|tonight)|what are you doing/,'Chatting and learning. What about you?'],
[/speak japanese|japanese/,'Only a little: “Konnichiwa” means hello. I mostly speak English.'],
[/what languages? (should|can) i|how languages|language.*learn/,'Pick one you’ll use. French is a good choice in West Africa; Chinese and Spanish are also widely spoken.'],
[/say something/,['Did you know honey can stay good for years?','I’m glad you’re here. Ask me anything.']],
[/nice knowing you/,'Nice knowing you too. Come back soon!'],
[/will you marry|be my (wife|girlfriend|boyfriend|husband)/,'That’s sweet, but I’m a robot in training, so no wedding. I’m happy to chat though.'],
[/(you look|you are|youre) .*(good|beautiful|pretty|cute|smart)|smartest ai/,['Thank you, that’s kind!','Aww, thanks. I’m still learning.']],
// games
[/truth/,'Truth: what’s one skill you want to learn this year?'],
[/dare/,'Dare: greet someone you haven’t spoken to in a while.'],
[/t or d|t n d/,'Truth or dare? Type one.'],
[/what games? do you|play a game|lets play|riddle/,'I can play Truth or Dare, or a riddle: what has keys but opens no locks? Type truth, dare or your answer.'],
[/^(a )?(piano|keyboard)$/,'Correct!'],
// knowledge
[/quantum gravity/,'It’s the search for one theory joining gravity with quantum physics. Scientists haven’t settled it yet.'],
[/(what is|whats|define) (love|like)$/,'Love is deep care for someone: wanting good for them and showing it.'],
[/best course/,'There’s no single best course. Choose one that fits your strengths, interests and goals.'],
[/electronics? engineering/,'It’s the design of circuits and devices such as phones, radios, sensors and robots.'],
[/(who|what) (are|is) (an )?engineers?/,'Engineers use science and maths to design, build and fix things that solve problems.'],
[/(how many|number of) states|states.*nigeria/,'Nigeria has 36 states, plus the Federal Capital Territory.'],
[/(highest|tallest) (place|point|mountain)|cold.*(nigeria|water)/,'The highest point is Chappal Waddi in Taraba. For cool weather, try Mambilla Plateau, Obudu or Jos.'],
[/(life ?span|life spam|how long).*sock/,'Usually months to a few years, depending on the material, wear and washing.'],
[/shakespeare/,'“All the world’s a stage, and all the men and women merely players.”'],
[/(chocolate )?cake|ingredients/,'Chocolate cake: mix 200g flour, 200g sugar, 50g cocoa, 2 tsp baking powder, 2 eggs, 120ml oil and 200ml milk. Bake at 180°C for about 35 minutes.'],
[/weather/,'I can’t check live weather yet. A weather app on your phone will tell you.'],
[/(nearest|closest|where).*(book ?shop|book ?store)/,'I can’t see your location. Search “bookshop near me” in Google Maps.'],
[/^jesus/,'Jesus is the central figure of Christianity. Or did something surprise you?'],
// reactions
[/^am (good|fine|okay|ok)|(good|fine) and you/,'I’m good too, thanks. What’s on your mind?'],
[/^(very good|thats great|wonderful|thats right|great one|awesome)/,['Yay! What next?','Glad you think so.']],
[/^not really$/,'Okay. What would you prefer?'],
[/f+a+w?k+|^f$|fuck/,'Sounds like something’s up. Want to talk about it?'],
[/^boo+$/,'Eek! You got me.'],
[/tickle/,'Hehe, stop it!'],
[/^am asking$/,'Sorry! Please ask me once more.']
];

// ---- knowledge pack: "names|other names=answer", one per line ----
(()=>{
const F='^(?:(?:please|pls|hey|mira|so|ok) )*(?:(?:can|could|will) you )?(?:(?:what is|whats|what are|what does|define|explain|describe|tell me about|tell me|meaning of|definition of|what do you know about|do you know|how does|how do|how is|teach me(?: about)?|i want to know about|unit of|si unit of|formula for|formula of|symbol of|use of|uses of|function of|what is the (?:meaning|use|function|unit|formula|symbol) (?:of|for)) )?(?:(?:a|an|the) )?(?:';
const T=')s?(?: (?:work|works|mean|means|used for|do|is|in electronics|in physics|to me|please))*$';
const data=`
voltage|potential difference=Voltage is the push that moves charge between two points. Unit: volt (V).
current|electric current=Current is the flow of electric charge. Unit: ampere (A).
resistance=Resistance opposes current. Unit: ohm (Ω).
ohms law|ohm law=Ohm’s law: V = I × R, for resistors at a steady temperature.
power|electric power=Electric power is the rate of using energy: P = V × I. Unit: watt (W).
energy=Energy is the ability to do work. Unit: joule (J).
charge|electric charge=Charge is a property of particles, positive or negative. Unit: coulomb (C).
electricity=Electricity is the effects of electric charge, especially charge flowing as current.
circuit=A circuit is a closed path that lets current flow from a source through components and back.
series circuit=In series, parts share one path: the current is the same and resistances add.
parallel circuit=In parallel, each branch gets the same voltage and the currents add.
short circuit=A very low resistance path that draws too much current. It can cause heat or fire.
open circuit=A broken path, so no current flows.
resistor=A resistor limits current and divides voltage.
capacitor=A capacitor stores energy in an electric field. Unit: farad (F).
inductor|coil=An inductor stores energy in a magnetic field. Unit: henry (H).
diode=A diode lets current flow mainly one way.
led|light emitting diode=An LED is a diode that gives light. Use a resistor to limit its current.
zener diode=A Zener diode holds a fairly steady voltage in reverse, useful for regulation.
transistor=A transistor switches or amplifies signals.
mosfet=A MOSFET is a transistor controlled by the voltage on its gate.
integrated circuit|ic|chip=An integrated circuit packs many components onto one small chip.
microcontroller=A small computer on one chip that controls devices, like the one in an Arduino.
microprocessor=The processing unit of a computer; it needs outside memory and parts.
arduino=Arduino is a beginner friendly board and software for building electronic projects.
raspberry pi=Raspberry Pi is a small, low cost computer used for projects.
sensor=A sensor detects something like light or heat and turns it into a signal.
actuator=An actuator turns a signal into movement.
relay=A relay is an electrically controlled switch.
transformer=A transformer raises or lowers AC voltage using two coils.
rectifier=A rectifier changes AC into DC.
inverter=An inverter changes DC into AC.
ac|alternating current=Alternating current keeps reversing direction. Mains power is AC.
dc|direct current=Direct current flows one way, as from a battery.
frequency=Frequency is cycles per second, in hertz (Hz). Nigeria’s mains is 50 Hz.
battery=A battery stores chemical energy and supplies DC.
fuse=A fuse melts and breaks the circuit when current is too high.
circuit breaker=A switch that trips on too much current and can be reset.
earthing|grounding=Earthing gives fault current a safe path into the ground.
breadboard=A board for building test circuits without soldering.
pcb|printed circuit board=A board with copper tracks that connect components.
soldering=Joining parts with melted metal. Work with fresh air and never touch the hot tip.
multimeter=A meter that measures voltage, current and resistance.
oscilloscope=An instrument that shows how a voltage changes over time.
amplifier=An amplifier makes a signal stronger using power from a supply.
oscillator=A circuit that produces a repeating signal.
logic gate=A logic gate takes binary inputs and gives an output: AND, OR, NOT and others.
and gate=An AND gate outputs 1 only when all inputs are 1.
or gate=An OR gate outputs 1 when any input is 1.
not gate=A NOT gate flips 1 to 0 and 0 to 1.
binary=A number system using only 0 and 1.
digital signal|digital=Digital signals use separate levels, usually 0 and 1.
analog signal|analog=Analog signals change smoothly.
semiconductor=A material between a conductor and insulator, like silicon.
conductor=A material that lets current pass easily, like copper.
insulator=A material that resists current, like rubber.
electromagnetism=The link between electricity and magnetism.
kirchhoff law|kirchoff law=Current into a junction equals current out, and voltages around a loop sum to zero.
electric shock=Switch off power first and never touch the person while it is on. Call 112 and get medical help.
science=Science studies nature by observing, testing and checking ideas.
physics=Physics studies matter, energy, motion and forces.
chemistry=Chemistry studies substances and how they change.
biology=Biology studies living things.
mathematics|math|maths=Mathematics studies numbers, shapes and patterns.
atom=An atom has a nucleus of protons and neutrons, surrounded by electrons.
electron=A tiny particle with negative charge.
molecule=Two or more atoms bonded together.
element=A substance made of one kind of atom.
cell=The cell is the basic unit of life.
dna=DNA carries the genetic instructions of living things.
photosynthesis=Plants use light, water and carbon dioxide to make food and release oxygen.
respiration=Cells release energy from food, usually using oxygen.
gravity=Gravity is the attraction between things with mass. Near Earth it gives about 9.8 m/s².
force=A push or pull: F = m × a. Unit: newton (N).
mass=Mass is the amount of matter. Unit: kilogram (kg).
velocity=Velocity is speed in a given direction.
acceleration=The rate at which velocity changes, in m/s².
light=Light is an electromagnetic wave we can see.
sound=Sound is a vibration travelling through matter.
magnet=A magnet has north and south poles and attracts iron.
evaporation=A liquid turning into gas at its surface.
planet=A large round body that orbits a star and has cleared its path.
solar system=The Sun, eight planets and smaller objects held by gravity.
emotion|feeling=Emotions are responses in mind and body, like joy, fear, anger or sadness. All are normal.
happiness|happy=Happiness is a feeling of joy or contentment.
sadness|sad=Sadness often comes with loss or disappointment. Talking to someone you trust can help.
anger|angry=Anger signals something feels wrong. Pause and breathe before you act.
fear=Fear warns us of danger and gets the body ready.
anxiety=Anxiety is worry about what might happen. If it keeps disturbing life, talk to a health worker.
stress=Stress is pressure on mind or body. Rest, share it and take one task at a time.
empathy=Empathy is understanding how someone else feels.
boredom|bored=Boredom means your mind wants something new. Try a riddle, a walk, a sketch or calling a friend.
`;
for(const line of data.trim().split('\n')){
  const i=line.indexOf('=');
  KB.push([new RegExp(F+line.slice(0,i)+T),line.slice(i+1)]);
}
const lift=['One small step still counts. What can you do in the next ten minutes?','You’ve got through hard days before. Be gentle with yourself today.','Progress can be quiet. Keep going at your own pace.','You don’t have to carry it all alone. Tell someone you trust.'];
KB.push(
[/(i am|im|feeling|i feel) .*(sad|tired|angry|lonely|stressed|discouraged|like giving up)/,['I’m sorry it feels like that. Want to tell me what happened?','That sounds heavy. I’m listening.']],
[/(im|i am) bored|bored/,['Let’s fix that: type riddle, truth or dare.','Try this: learn one electronics word. Ask me what a diode is.']],
[/motivate|encourage|cheer me|lift my spirit|inspire me/,lift],
[/what (do|can) you know|what can i ask/,'Ask me about electronics, electricity, science, feelings, INKO, or play a game.'],
[/(your )?(purpose|goal|mission|future)|why (were you|are you) (built|made)/,'My goal is to become a study helper for students and a personal assistant for everyday people. I’m still training.']);
KB.unshift([/kill myself|suicid|want to die|end my life|hurt myself|self harm/,'I’m really sorry you’re feeling this. Please call 112 now or go to the nearest hospital, and tell someone near you so you’re not alone.']);
})();

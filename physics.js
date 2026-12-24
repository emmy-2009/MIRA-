// PHY 101: kinematics. [ways of asking, answer + optional [fig:name]]
(()=>{
const svg=b=>'<svg viewBox="0 0 240 130" width="240" fill="none" stroke="currentColor" stroke-width="2" font-size="11" style="max-width:100%">'+b+'</svg>';
const t=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" stroke="none">'+s+'</text>';
window.FIG={
path:svg('<path d="M15 35H220"/>'+t(15,25,'straight line: rectilinear')+'<path d="M15 110Q80 45 130 95T225 75" stroke="#f26a21"/>'+t(15,128,'curved path')),
line:svg('<path d="M15 70H225M215 64l10 6-10 6"/><circle cx="40" cy="70" r="4"/><circle cx="160" cy="70" r="6" fill="#f26a21"/><path d="M40 45H160" stroke="#f26a21"/>'+t(36,90,'O')+t(90,38,'x')+t(145,90,'particle')),
comp:svg('<path d="M30 105H190M30 105V20"/><path d="M30 105L150 35" stroke="#f26a21" stroke-width="3"/><path d="M150 35V105M30 35H150" stroke-dasharray="4"/>'+t(155,32,'V')+t(65,122,'Vx = V cos θ')+t(155,75,'Vy = V sin θ')+t(58,100,'θ')),
graph:svg('<path d="M30 110H220M30 110V15"/><path d="M30 90L200 30" stroke="#f26a21"/>'+t(5,20,'v')+t(222,125,'t')+t(18,93,'u')+t(75,45,'slope = a')+t(85,100,'area = s'))
};
const P=[
// worked examples
[/10t ?3|example 1 ?1/,'x = 10t³−7t²+6t+2. v = 30t²−14t+6, a = 60t−14. At t = 4 s: x = 554 m, v = 430 m/s, a = 226 m/s².'],
[/3 4t|example 1 ?2/,'v = 3t−2t²+65, so at the start a = 3 m/s², v = 65 m/s and it is 33.3 m from O. It stops at t = 6.5 s, about 269.5 m from O.'],
[/t ?4 3t ?3|play with it/,'s = t⁴−3t³+2t²−8. v = 4t³−9t²+4t and a = 12t²−18t+4. At t = 2 s: v = 4 m/s, a = 16 m/s².'],
[/50 ?(degree|m|ms)|ball .*thrown/,'Vx = 50 cos 50° = 32.1 m/s. Vy = 50 sin 50° = 38.3 m/s. [fig:comp]'],
[/t ?2 1 ?i|t2 3|position vector .*3 seconds/,'r = (t²+1)i+(t²+3)j. At t = 3: v = 6i+6j (8.49 m/s), a = 2i+2j (2.83 m/s²).'],
[/84 ?m|3i 2j/,'Taking 5 m/s along x: 84 = 5t+1.5t², so t = 6 s. y = t² = 36 m, speed = √(23²+12²) = 25.9 m/s.'],
// concepts
[/instantaneous velocity/,'Velocity at one instant: the limit of Δx/Δt as Δt → 0, written v = dx/dt. It is the slope of the x–t graph.'],
[/average velocity/,'Average velocity = change in displacement ÷ time taken = Δx/Δt.'],
[/instantaneous acceleration/,'a = dv/dt = d²x/dt²: the limit of Δv/Δt as Δt → 0.'],
[/average acceleration/,'Average acceleration = change in velocity ÷ time taken = Δv/Δt.'],
[/rectilinear|straight line motion|linear motion/,'Rectilinear motion is motion along a straight line. [fig:path]'],
[/\bpath\b/,'The path is the curve a moving particle traces. [fig:path]'],
[/particle .*(mean|is)|(what|define).* particle$/,'A particle is a point with no size that still has a definite amount of matter.'],
[/kinematics/,'Kinematics describes how position changes with time, without asking what forces cause it.'],
[/(difference|compare).*(distance|displacement)/,'Distance is the total length travelled (scalar). Displacement is the change in position with direction (vector).'],
[/displacement/,'Displacement is change of position in a given direction. It is a vector, in metres. [fig:line]'],
[/(difference|compare).*(speed|velocity)/,'Speed has size only. Velocity has size and direction.'],
[/(velocity|acceleration).*from (displacement|position)|differentiat/,'Differentiate x(t) once to get velocity, and twice to get acceleration.'],
[/(displacement|velocity|position).*from (acceleration|velocity)|integrat/,'Integrate a(t) to get v(t), then integrate v(t) to get x(t). Use given values to find each constant C.'],
[/(velocity|speed).*time graph|graph/,'On a velocity–time graph, slope is acceleration and area is displacement. [fig:graph]'],
[/equations? of motion|suvat/,'For constant acceleration: v = u+at, s = ut+½at², v² = u²+2as. [fig:graph]'],
[/v ?u ?at|final velocity/,'v = u + at gives final velocity when acceleration is constant.'],
[/(s ut|distance travelled|find distance)/,'s = ut + ½at², for constant acceleration.'],
[/v ?2 u ?2|without time/,'v² = u² + 2as links velocity and displacement without time.'],
[/component|resolv/,'Vx = V cos θ and Vy = V sin θ, with θ measured from the horizontal. [fig:comp]'],
[/(resultant|magnitude).*velocity|vx.*vy/,'V = √(Vx²+Vy²), and θ = tan⁻¹(Vy/Vx). [fig:comp]'],
[/vector (representation|form)|position vector|unit vector/,'r = x i + y j + z k. Differentiate each part for v, then again for a.'],
[/\bspeed\b/,'Speed is the size of velocity, a scalar, in m/s.'],
[/\bacceleration\b/,'Acceleration is the rate of change of velocity, in m/s².'],
[/\bvelocity\b/,'Velocity is the rate of change of displacement with time, in m/s. It has direction.']];
window.KB=window.KB||[];
KB.splice(1,0,...P);
})();

// ---- Chapters 1–8: original study answers, "ways of naming it=answer" ----
(()=>{
const F='^(?:(?:please|pls|mira|so|ok) )*(?:(?:can|could) you )?(?:(?:what is|whats|what are|define|state|explain|describe|tell me about|tell me|meaning of|give me|how do (?:i|you) (?:find|calculate)|how to (?:find|calculate)|calculate|formula (?:for|of)|unit of|si unit of|equation (?:for|of)|teach me) )?(?:(?:a|an|the) )?(?:';
const T=')s?(?: (?:formula|equation|mean|means|in physics|please))*$';
const data=`
chapter 1|measurement=Chapter 1: SI units, unit conversion, prefixes, significant figures and dimensions.
si unit|si system=The SI base units are metre, kilogram, second, ampere, kelvin, mole and candela.
base quantity|fundamental quantity=Base quantities are defined on their own: length, mass, time, current, temperature, amount and luminous intensity.
derived quantity|derived unit=A derived quantity is built from base ones, like speed in m/s or force in kg·m/s².
length|metre|meter=Length is measured in metres. The metre is defined using the speed of light.
second|time=Time is measured in seconds, defined by a radiation frequency of the caesium atom.
kilogram=The kilogram is the SI unit of mass, now defined using the Planck constant.
unit conversion|convert units|chain link conversion=Multiply by a fraction equal to 1. Example: 72 km/h × 1000 m/km × 1 h/3600 s = 20 m/s.
prefix|si prefix=nano 10⁻⁹, micro 10⁻⁶, milli 10⁻³, centi 10⁻², kilo 10³, mega 10⁶, giga 10⁹.
significant figure|sig fig=Significant figures show precision. In multiplying or dividing, keep as many as the least precise value has.
scientific notation|standard form=Write a number as a × 10ⁿ with a from 1 up to 10. Example: 4500 = 4.5 × 10³.
dimension|dimensional analysis=Check that both sides have the same dimensions M, L, T. Velocity is LT⁻¹, force is MLT⁻².
density=Density = mass ÷ volume, in kg/m³. Water is about 1000 kg/m³.
free fall=Falling under gravity only, ignoring air. Acceleration is g = 9.8 m/s² downward.
acceleration due to gravity|g=g is about 9.8 m/s² near Earth’s surface, directed downward.
maximum height|max height=For a vertical throw with speed u: H = u²/2g. For a projectile: H = u² sin²θ / 2g.
chapter 2|motion along a straight line=Chapter 2: position, displacement, velocity, acceleration, constant acceleration and free fall.
chapter 3|vectors and scalars=Chapter 3: scalars, vectors, components, unit vectors, and dot and cross products.
vector|vector quantity=A vector has size and direction, like force or velocity.
scalar|scalar quantity=A scalar has size only, like mass, time or speed.
vector addition|add vectors=Add head to tail, or add components: Rx = Ax+Bx, Ry = Ay+By.
resultant|resultant vector=The resultant is the single vector with the same effect as all of them. R = √(Rx²+Ry²).
unit vector=A vector of length 1 showing direction. i, j and k point along x, y and z.
dot product|scalar product=A·B = AB cos θ = AxBx+AyBy+AzBz. The result is a scalar.
cross product|vector product=|A×B| = AB sin θ, at right angles to both, found with the right hand rule.
chapter 4|motion in two dimensions|two dimensional motion=Chapter 4: position and velocity vectors, projectiles, circular motion and relative motion.
projectile|projectile motion=Motion under gravity after launch: horizontal velocity stays constant while vertical velocity changes by g. [fig:comp]
time of flight=For level ground: T = 2u sin θ / g.
range|horizontal range=For level ground: R = u² sin 2θ / g. It is greatest at 45°.
trajectory=Ignoring air, the path is a parabola: y = x tan θ − gx²/(2u² cos²θ).
uniform circular motion|circular motion=Constant speed in a circle. The velocity keeps changing direction, so there is acceleration toward the centre.
centripetal acceleration=a = v²/r, pointing to the centre of the circle.
period=Time for one full cycle. For a circle, T = 2πr/v.
relative motion|relative velocity=Velocity of A relative to C = velocity of A relative to B + velocity of B relative to C.
chapter 5|force and motion=Chapter 5: Newton’s three laws, mass, weight, normal force and tension.
force=A force is a push or pull that can change motion. Unit: newton (N). It is a vector.
newton first law|newtons first law|first law of motion|law of inertia=With zero net force, a body stays at rest or moves with constant velocity.
newton second law|newtons second law|second law of motion=The net force equals mass × acceleration: F = ma.
newton third law|newtons third law|third law of motion=When two bodies interact, they exert equal and opposite forces on each other.
inertia=Inertia is a body’s resistance to a change in motion. More mass means more inertia.
weight=Weight is the gravitational force on a body: W = mg, in newtons.
difference between mass and weight|mass and weight=Mass is the amount of matter in kg and does not change with place. Weight is the pull of gravity in N.
normal force|normal reaction=The force a surface pushes with, at right angles to it. On level ground with no other vertical force, N = mg.
tension=The pulling force along a stretched string or rope.
free body diagram=A sketch of one body with every force on it drawn as an arrow. Draw it before using F = ma.
inclined plane|incline=On a smooth slope: a = g sin θ and N = mg cos θ.
chapter 6|friction and drag=Chapter 6: friction, drag, terminal speed and forces in circular motion.
friction|frictional force=Friction opposes sliding or the tendency to slide between surfaces.
static friction=Friction on a body not sliding. It can be at most μs N.
kinetic friction=Friction on a sliding body: f = μk N.
coefficient of friction=μ = friction force ÷ normal force, at the limit or while sliding. It has no unit.
drag|air resistance=A force from a fluid that opposes motion through it, growing with speed.
terminal velocity|terminal speed=The steady speed reached when drag balances weight, so acceleration is zero.
centripetal force=F = mv²/r toward the centre. It is supplied by a real force such as tension or friction.
chapter 7|work and kinetic energy=Chapter 7: kinetic energy, work, the work–energy theorem and power.
kinetic energy=Energy of motion: K = ½mv², in joules.
work|work done=Work W = Fd cos θ for a constant force. Unit: joule.
work energy theorem=The net work done on a body equals its change in kinetic energy.
power=Power is the rate of doing work: P = W/t, or P = Fv cos θ. Unit: watt.
hooke law|hookes law|spring force=F = −kx: a spring pulls back in proportion to its stretch, within the elastic limit.
chapter 8|potential energy and conservation=Chapter 8: potential energy, conservative forces and conservation of energy.
potential energy=Stored energy due to position or shape, such as height or a stretched spring.
gravitational potential energy=U = mgh near Earth’s surface.
elastic potential energy|spring energy=U = ½kx².
conservation of energy|law of conservation of energy=Energy is not created or destroyed, only changed or transferred. Total energy of an isolated system is constant.
conservation of mechanical energy|mechanical energy=Mechanical energy is K + U. It stays constant when only conservative forces do work.
conservative force=Its work does not depend on the path, like gravity or a spring force.
non conservative force|nonconservative force=Its work depends on the path, like friction.
`;
const make=(k,a)=>[new RegExp(F+k+T),a];
const list=data.trim().split('\n').map(l=>{const i=l.indexOf('=');return make(l.slice(0,i),l.slice(i+1))});
KB.splice(1,0,...list);
})();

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

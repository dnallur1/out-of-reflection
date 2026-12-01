// Props are specific to their room; Boolean puzzle variants change silhouettes or details.
export const themedNames={
 study:['wall compass','rolled wall map','shelf books','desk globe','ink bottle','adjustable task lamp','study carpet pattern','window blinds','sealed envelope','office chair throw','filing basket','college pennant','desk drawer handles'],
 greenhouse:['wall thermometer','garden tool board','seedling pots','potted leaves','watering can','garden trowel','left floor plant pot','glass roof vent','seed packet','gardening gloves','bag of compost','hanging basket','potting bench hooks'],
 attic:['round wall vent','vintage camera','vinyl records','vintage gramophone','binoculars','candle holder','wooden toy train','arched window sky','old postcard','leather travel bag','old football','rocking chair buttons','steamer trunk latches']
};
const line=body=>`<g fill="none" stroke-width="1.5">${body}</g>`;
export function themeProps(f,s){
 if(s.scene==='study'){
  f[0]=`<circle r="31" fill="#e7bd78"/><circle r="25" fill="#fff9e9"/><path d="M0 -23L7 -7L23 0L7 7L0 23L-7 7L-23 0L-7 -7Z" fill="#83b9c8"/>${s.extraClock?'<path d="M-16 -16L16 16M16 -16L-16 16" fill="none"/>':''}<circle r="3" fill="#956e54"/>`;
  f[1]=`<path d="M-39 -42H39V43H-39Z" fill="#f3e3b6"/><path d="M-44 -46H44V-39H-44ZM-44 40H44V47H-44Z" fill="#956e54"/><path d="M-27 -23L-8 -31L7 -11L28 -15L24 12L3 27L-13 12L-30 15Z" fill="#a2ccb3" stroke-width="2"/><path d="M-25 24Q-5 -20 23 22" fill="none" stroke-dasharray="3 5" stroke-width="1.5"/>${s.extraPicture?'<path d="M-7 -18l10 10M3 -18L-7 -8"/>':'<path d="M12 14l10 10M22 14L12 24"/>'}`;
  const bookCount=s.extraBooks?4:3;
  f[2]=`<path d="M-66 34H66V46H-66Z" fill="#bc9972" stroke-width="2.5"/><path d="M-52 25H52V34H-52Z" fill="#bc9972" stroke-width="2.5"/>
  ${Array.from({length:bookCount},(_,i)=>{const x=(i-(bookCount-1)/2)*22-8.5,top=-22+(i%2)*8;return `<rect x="${x}" y="${top}" width="17" height="${25-top}" rx="2" fill="${i%2?'#df94b9':'#f7d772'}" stroke-width="2"/><path d="M${x+4} ${top+7}h9M${x+4} 15h9" fill="none" stroke-width="1.2"/>`;}).join('')}<path d="M-59 40H59" fill="none" stroke-width="1"/>`;
  f[3]=`<circle cy="-5" r="31" fill="#8ed9e3"/><path d="M-27 -19L-14 -29L-3 -17L-7 -4L-21 1L-27 -7ZM11 2L24 -1L26 14L12 23L6 11Z" fill="#84b49b" stroke-width="1.8"/>${s.extraPlant?'<path d="M0 -7l12 -12 7 9 -10 10Z" fill="#84b49b"/>':''}<path d="M-17 -35Q-48 -4 -16 26M-17 -35L-12 -42M-16 26L-10 31M0 27V41M-21 46Q0 36 21 46Z" fill="none" stroke="#956e54" stroke-width="4"/>`;
  f[4]=`<path d="M-17 -7H17V26Q0 32 -17 26Z" fill="#83b9c8"/><path d="M-10 -16H10V-7H-10Z" fill="#956e54"/><path d="M4 -15L17 -39L21 -37L10 -13Z" fill="#e7bd78"/><path d="M-12 1H12V18H-12Z" fill="#fff9e9"/>${s.extraCup?'<path d="M-6 5l12 10M6 5L-6 15" stroke-width="2"/>':'<path d="M-6 6H6M-6 12H3" stroke-width="1.5"/>'}`;
  f[5]=`<path d="M-22 44Q0 37 22 44Z" fill="#956e54"/><path d="M0 40L-19 1L11 -24" fill="none" stroke="#7fa6aa" stroke-width="6"/><circle cx="-19" cy="1" r="5" fill="#e7bd78"/><path d="M6 -32Q23 -44 37 -23L17 -9Z" fill="#7fa6aa"/><path d="M16 -11L35 -24" stroke="#fff9e9" stroke-width="2"/>${s.extraLamp?'<circle cx="-19" cy="1" r="2" fill="#fff9e9"/>':''}`;
  f[6]=`<g data-flat-mat="true" stroke-width="1.4"><path d="M-252 47H252V51H-252Z" fill="#91849f"/><path d="M-231 -37H231L252 47H-252Z" fill="#b0a1c3"/>
  <path d="M-222 -30H222L240 39H-240Z" fill="none" stroke="#fff9e9" stroke-width="2"/>
  <g fill="none" stroke="#756a84" stroke-width="1.1">${[-190,-142,-94,-46,2,50,98,146,194].map(x=>`<path d="M${x-16} -20l16 -5 16 5 -16 5ZM${x-13} -10l13 -4 13 4 -13 4Z"/>`).join('')}</g>
  ${s.extraRug?`<g fill="none" stroke="#756a84" stroke-width="1.6" stroke-linejoin="round">${[-144,-48,48,144].map(x=>`<path d="M${x-24} 29l24 -7 24 7 -24 7Z"/><path d="M${x-12} 29h24" stroke-width=".8" stroke-dasharray="2 2"/>`).join('')}</g>`:'<path d="M-165 27H165M-159 34H159" fill="none" stroke-width="1.5"/>'}</g>`;
  f[7]=`<path d="M-78 -78H78V78H-78Z" fill="#8ed9e3"/><path d="M-85 -85H85V-74H-85ZM-85 77H85V85H-85Z" fill="#956e54"/>${Array.from({length:s.extraWindow?8:4},(_,i)=>`<path d="M-76 ${-66+i*16}H76v8H-76Z" fill="#dfbf94" stroke-width="1.8"/>`).join('')}<path d="M85 -66V63" fill="none" stroke-width="1.5"/><circle cx="85" cy="66" r="3" fill="#956e54"/>`;
  f[8]=`<path d="M-26 -17H25V22H-26Z" fill="#fff9e9"/><path d="M-26 -17L0 5L25 -17M-26 22L-8 4M25 22L8 4" fill="none" stroke-width="1.5"/><circle cx="${s.extraNote?11:0}" cy="5" r="6" fill="#c78b89"/>`;
  // A loose throw folds over the top of the chair and hangs down its front.
  f[9]=`<path d="M-36 -36Q-22 -44 -5 -39Q17 -44 37 -36L34 -26Q18 -30 2 -25Q-18 -29 -37 -25Z" fill="#fff9e9" stroke-width="2"/>
  <path d="M-34 -35Q-18 -40 -2 -35Q17 -40 35 -34Q33 -13 36 4L30 33Q18 40 5 34Q-8 41 -21 34Q-31 38 -39 32Q-32 13 -34 -5Z" fill="#d8bd8d" stroke-width="2.5"/>
  <path d="M-22 -31Q-27 -8 -22 10M-6 -31Q-2 -14 -6 1M19 -31Q13 -10 20 15M-30 20Q-24 13 -22 10M25 29Q20 23 20 15" fill="none" stroke-width="1.3" opacity=".65"/>
  <path d="M-31 -18Q-17 -22 -3 -17Q14 -22 32 -17M-32 -2Q-18 -6 -3 -1Q14 -6 33 -1M-34 15Q-19 10 -5 15Q11 10 32 15M-35 29Q-20 24 -6 29Q9 24 29 28" fill="none" stroke-width="1.7"/>
  ${s.extraCushion?'<path d="M-13 -33Q-18 -4 -13 15L-17 34M9 -34Q4 -9 10 12L7 35" fill="none" stroke-width="2"/>':''}
  <path d="M-34 35q-3 4 -2 8M-23 37q-2 4 -1 7M-11 38q-1 4 1 7M2 37q-1 4 1 7M15 37q0 4 2 7M27 36q0 4 2 7" fill="none" stroke-width="1.2"/>`;

  f[10]=`<ellipse cy="30" rx="43" ry="4" fill="#365650" opacity=".12" stroke="none"/><path d="M-45 -18L45 -18L38 28H-38Z" fill="#bc9972"/><path d="M-39 -26H-9V-14H-39ZM-5 -29H23V-14H-5Z" fill="#fff9e9"/>${s.extraBox?'<path d="M24 -23H39V-13H24Z" fill="#df94b9"/>':''}${line('<path d="M-34 -10L-29 22M-17 -10L-14 23M0 -10V23M17 -10L14 23M34 -10L29 22M-41 0H41M-39 13H39"/>')}`;
  f[11]=`<path d="M-30 -37H31L0 29L-30 -37Z" fill="#9b8bbc"/><path d="M-36 -40H37" stroke="#956e54" stroke-width="5"/><path d="M-15 -23L0 6L15 -23M-8 -11H8" fill="none" stroke="#fff9e9" stroke-width="2"/>${(s.extraMobile?[-6,0,6]:[-6,6]).map(x=>`<path d="M${x} 29v12" stroke-width="1.5"/>`).join('')}`;
 }
 if(s.scene==='greenhouse'){
  f[0]=`<rect x="-15" y="-35" width="30" height="70" rx="12" fill="#fff9e9"/><path d="M0 -24V18" stroke="#c78b89" stroke-width="5"/><circle cy="22" r="${s.extraClock?10:6}" fill="#c78b89"/><path d="M4 -20H10M4 -8H10M4 4H10" stroke-width="1.5"/>`;
  f[1]=`<path d="M-42 -46H42V47H-42Z" fill="#bc9972"/>${line('<path d="M-30 -34h2M-10 -34h2M10 -34h2M30 -34h2M-30 -14h2M-10 -14h2M10 -14h2M30 -14h2M-30 6h2M-10 6h2M10 6h2M30 6h2"/>')}<path d="M-23 -24V25M-30 25H-16M18 -24V14" fill="none" stroke-width="3"/><path d="M6 11H29L18 33Z" fill="#9ebdc0"/>${s.extraPicture?'<path d="M-7 -24V17M-12 17H-2V31H-12Z" fill="#84b49b" stroke-width="2"/>':''}`;
  f[7]=`<path d="M-78 -73H78V74H-78Z" fill="#bfe4df"/><path d="M-68 -61H67V63H-68Z" fill="none" stroke-width="1.5"/><path d="M-61 40Q-41 -14 -23 40Q-9 -10 11 40Q29 -18 50 40" fill="#a2ccb3" stroke-width="1.5"/>${s.extraWindow?'<path d="M-68 -61L57 -41L67 63L-68 63Z" fill="#8ed9e3" opacity=".55"/><path d="M57 -41V62M57 -41L67 -61" fill="none"/>':'<path d="M-68 -61H67V63H-68Z" fill="#8ed9e3" opacity=".3"/>'}<path d="M-48 -42l39 -9M29 18l25 -9" stroke="#fff9e9" stroke-width="2"/>`;
  f[9]=`<path d="M-48 -49H48V-40H-48Z" fill="#bc9972" stroke-width="2.5"/>
  <path d="M-35 -40V-32M35 -40V-32M-22 -40V-28Q-22 -24 -17 -24M21 -40V-28Q21 -24 26 -24" fill="none" stroke-width="2"/>
  <g transform="rotate(180)" stroke-width="2.5"><path d="M-34 20V-3Q-38 -14 -32 -17Q-26 -19 -21 -7V-23Q-14 -31 -12 -19V-7Q-4 -20 0 -14L-7 4L-9 23Z" fill="#e7bd78"/><path d="M7 22L4 2L9 -15Q16 -23 17 -7L22 -23Q29 -28 28 -17L25 0Q34 -9 37 -2L31 20Z" fill="#e7bd78"/>
  <path d="M-33 14H-10M9 15H31" fill="none" stroke-width="2"/>
  ${s.extraCushion?'<path d="M-33 -3H-10M-33 4H-10M7 -3H30M8 4H31" fill="none" stroke="#365650" stroke-width="3.5"/>':'<circle cx="-22" cy="0" r="6" fill="none" stroke-width="2.5"/><circle cx="19" cy="0" r="6" fill="none" stroke-width="2.5"/>'}</g>`;
  f[10]=`<path d="M-32 -27Q-41 -10 -42 22Q0 36 42 22Q41 -10 32 -27L11 -21H-10Z" fill="#d8bd8d"/><path d="M-29 -22Q0 -13 29 -22" fill="none" stroke-width="2"/><path d="M-21 -4H22V19H-21Z" fill="#fff9e9"/><path d="M0 14V0M0 7Q-14 -1 -11 -7Q0 -7 0 7M0 6Q13 -6 14 0Q12 10 0 8" fill="#84b49b" stroke-width="1.5"/>${s.extraBox?'<path d="M-33 10l-3 11M32 9l4 11" stroke-width="3"/>':''}`;
 }
 if(s.scene==='attic'){
  f[0]=`<circle r="31" fill="#bc9972"/><circle r="25" fill="#fff9e9"/>${Array.from({length:s.extraClock?4:3},(_,i)=>`<path d="M-19 ${-12+i*8}H19" stroke-width="4"/>`).join('')}`;
  f[1]=`<path d="M-42 32H42V42H-42Z" fill="#bc9972"/><path d="M-34 -17H34V27H-34Z" fill="#8b9290"/><path d="M-20 -27H-1V-17H-20Z" fill="#956e54"/><circle cy="5" r="${s.extraPicture?19:13}" fill="#365650"/><circle cy="5" r="${s.extraPicture?11:7}" fill="#8ed9e3"/><path d="M20 -10H28V-2H20Z" fill="#fff9e9"/>`;
  f[2]=`<path d="M-52 25H52V34H-52Z" fill="#bc9972"/>${(s.extraBooks?[-31,0,31]:[-22,22]).map(x=>`<g transform="translate(${x} 0)"><path d="M-13 -25H13V25H-13Z" fill="#c78b89" stroke-width="2"/><circle r="11" fill="#365650" stroke-width="1.5"/><circle r="4" fill="#e7bd78" stroke-width="1"/></g>`).join('')}`;
  f[4]=`<ellipse cy="25" rx="32" ry="4" fill="#365650" opacity=".16" stroke="none"/><path d="M-23 -15L-28 18Q-18 28 -7 18L-5 -9ZM23 -15L28 18Q18 28 7 18L5 -9Z" fill="#956e54"/><path d="M-8 -9H8V8H-8Z" fill="#bc9972"/><ellipse cx="-18" cy="18" rx="10" ry="6" fill="#8ed9e3"/><ellipse cx="18" cy="18" rx="10" ry="6" fill="#8ed9e3"/>${s.extraCup?'<path d="M-27 -10Q-40 -31 -12 -29Q12 -35 27 -10" fill="none" stroke-width="2"/>':''}`;
  f[5]=`<ellipse cy="46" rx="25" ry="3" fill="#365650" opacity=".14" stroke="none"/><path d="M-24 45Q0 34 24 45Z" fill="#e7bd78"/><path d="M0 39V12M-12 11Q0 19 12 11" fill="none" stroke="#956e54" stroke-width="4"/><path d="M-10 -29H10V11H-10Z" fill="#fff9e9"/><path d="M0 -30V-36" fill="none" stroke-width="2"/>${s.extraLamp?'<path d="M0 -49Q17 -32 0 -34Q-11 -35 0 -49Z" fill="#f7d772" stroke-width="1.5"/>':''}`;
  f[6]=`<g fill="#365650" opacity=".14" stroke="none"><ellipse cx="-193" cy="29" rx="61" ry="4"/><ellipse cx="-38" cy="29" rx="68" ry="4"/><ellipse cx="143" cy="29" rx="69" ry="4"/></g><path d="M-252 29H252" fill="none" stroke="#956e54" stroke-width="3"/><path d="M-235 -15H-150V15H-235ZM-214 -40H-163V-15H-214Z" fill="#84b49b"/><path d="M-204 -33H-173V-19H-204Z" fill="#8ed9e3"/><path d="M-154 -3H-127V15H-154Z" fill="#c78b89"/><path d="M-133 -29H-121V-3H-133Z" fill="#956e54"/><path d="M-107 -25H40V14H-107ZM69 -25H216V14H69Z" fill="#e7bd78"/>${(s.extraRug?[-83,-43,-3,92,132,172]:[-78,-21,105,167]).map(x=>`<rect x="${x}" y="-17" width="20" height="17" rx="2" fill="#8ed9e3" stroke-width="1.5"/>`).join('')}<path d="M40 7H69" stroke-width="3"/>${[-215,-170,-130,-85,15,92,194].map(x=>`<circle cx="${x}" cy="19" r="9" fill="#956e54"/><circle cx="${x}" cy="19" r="3" fill="#e7bd78"/>`).join('')}`;
  f[8]=`<g transform="translate(365 -20) rotate(-5)" stroke-width="1.4"><path d="M-24 -17H24V18H-24Z" fill="#fff9e9"/><path d="M-18 12V-2H-9V12M-4 12V-9H7V12M12 12V-4H20V12M-19 12H20" fill="#88a3b5"/><path d="M-1 -4H4M-1 1H4M-1 6H4" fill="none"/><circle cy="-14" r="2" fill="#956e54"/></g>
  <g transform="translate(430 -3) rotate(7)" stroke-width="1.4"><path d="M-24 -17H24V18H-24Z" fill="#f3e3b6"/><path d="M-17 8H18L10 14H-10ZM0 6V-12L13 5Z" fill="#88a3b5"/><path d="M-19 15H20" fill="none"/><circle cy="-14" r="2" fill="#956e54"/></g>
  <g transform="translate(350 40) rotate(-4)" stroke-width="1.4"><path d="M-20 -20H20V21H-20Z" fill="#fff9e9"/><path d="M0 15V-10M0 1Q-17 -1 -13 -10Q-2 -13 0 1ZM0 7Q17 4 12 -6Q2 -8 0 7Z" fill="#84b49b"/><circle cy="-17" r="2" fill="#956e54"/></g>
  <g transform="translate(-60 35) rotate(-7)" stroke-width="1.5"><path d="M-23 -16H23V17H-23Z" fill="#fff9e9"/><path d="M-18 10L-6 -5L3 6L12 -2L19 10Z" fill="#84b49b"/><circle cx="11" cy="-8" r="4" fill="#f1cd75"/><circle cy="-13" r="2" fill="#956e54"/></g>
  <g transform="translate(10 -60) rotate(6)" stroke-width="1.5"><path d="M-25 -16H25V17H-25Z" fill="#f3e3b6"/><path d="M-19 7Q-9 -3 0 7T19 7M-19 12H19" fill="none"/><path d="M-11 -9H3M-11 -5H10" fill="none"/><circle cy="-13" r="2" fill="#956e54"/></g>
  <path d="M-27 -18H26V23H-27Z" fill="#f3e3b6"/><path d="M3 -13V18M7 6H20M7 12H19" fill="none" stroke-width="1.3"/><path d="M-22 -11H-2V15H-22Z" fill="#8ed9e3"/><path d="M-21 11L-13 -1L-3 11" fill="#84b49b"/>${s.extraNote?'<path d="M16 -11H23V-3H16ZM7 -11H14V-3H7Z" fill="#c78b89" stroke-width="1"/>':'<path d="M16 -11H23V-3H16Z" fill="#c78b89" stroke-width="1"/>'}<circle cx="-2" cy="-15" r="2.5" fill="#956e54" stroke-width="1"/>`;
  f[9]=`<ellipse cx="3" cy="18" rx="43" ry="4" fill="#365650" opacity=".16" stroke="none"/>
  <path d="M-37 -11L-30 -20Q4 -29 44 -19L37 -11Z" fill="#dfbf94" stroke-width="2"/>
  <path d="M37 -11L44 -19V10L37 16Z" fill="#956e54" stroke-width="2"/>
  <path d="M-37 -11Q0 -24 37 -11V16H-37Z" fill="#b78363"/>
  <path d="M-13 -18V-27Q0 -38 13 -27V-18" fill="none" stroke-width="4"/>
  <path d="M-10 -22V-27Q0 -34 10 -27V-22" fill="none" stroke="#dfbf94" stroke-width="1.2"/>
  <path d="M-24 -15V16M24 -15V16M-35 -5H35" fill="none" stroke-width="2"/>
  <path d="M-32 -8V11M-30 12H30M-28 -16Q0 -24 30 -15" fill="none" stroke="#fff9e9" stroke-width="1.2"/>
  <path d="M-35 11H35V16H-35Z" fill="#365650" opacity=".12" stroke="none"/>
  ${s.extraCushion?'<path d="M-12 -2H12V12H-12Z" fill="#dfbf94"/>':''}`;
  f[10]=`<ellipse cy="29" rx="37" ry="4" fill="#365650" opacity=".16" stroke="none"/><ellipse rx="43" ry="27" fill="#b78363"/><path d="M-36 0Q0 -20 36 0Q0 20 -36 0Z" fill="#dfbf94"/><path d="M-18 0H18" stroke-width="2"/>${(s.extraBox?[-12,-6,0,6,12]:[-12,0,12]).map(x=>`<path d="M${x} -5V5" stroke-width="2"/>`).join('')}`;
  f[12]=`${[-23,23].map(x=>`<g transform="translate(${x} 0)"><path d="M-10 -16H10V17H-10Z" fill="#e7bd78"/>${s.extraHandles?'<circle cy="4" r="5" fill="#956e54"/>':'<path d="M-4 0H4V9H-4Z" fill="#956e54"/>'}<path d="M-7 -11H7" stroke-width="1.3"/></g>`).join('')}`;
 }
}

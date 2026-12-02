import {shadeRoom,lineArtDepth,castObjectShadows} from './room-depth.js?v=artwork-depth-20261201';
import {finalRoom,finalRoomObjects} from './final-rooms.js?v=car-design-20261202';
import {extraRoom,extraRoomObjects} from './extra-rooms.js?v=artwork-depth-20261201';
import {polishRoom} from './art-details.js?v=artwork-depth-20261201';
import {otherRoom,otherObjects} from './other-rooms.js?v=artwork-depth-20261201';
export const objects={
 lowerPicture:{name:'lower right picture',x:568,y:196,w:98,h:55},
 curtains:{name:'window curtains',x:218,y:154,w:40,h:268},
 shelfBooks:{name:'books on the top shelf',x:717,y:33,w:100,h:44},
 upholstery:{name:'sofa upholstery',x:477,y:284,w:35,h:40},
 carpet:{name:'carpet pattern',x:411,y:478,w:430,h:42},
 flower:{name:'vase and flower',x:417,y:355,w:90,h:170},
 lamp:{name:'floor lamp',x:700,y:302,w:120,h:305},
 plant:{name:'potted plant',x:125,y:298,w:108,h:160},
 clock:{name:'clock',x:400,y:100,w:100,h:100},
 picture:{name:'upper right picture',x:567,y:105,w:112,h:115},
 cushion:{name:'sofa cushion',x:330,y:300,w:82,h:95},
 mug:{name:'mug',x:186,y:351,w:55,h:55}
};
const targetOffsets = {
 living:{flower:[-25,0],cushion:[-25,0]},
 kitchen:{utensil:[20,12],cupHandles:[20,12],shelfJar:[20,12]},
 bedroom:{pillow:[-25,0],blanket:[-25,0],headboard:[-25,0],rugSpots:[-25,0]}
};
export function roomObjects(scene){
 const areas=['garage','music','workshop','observatory'].includes(scene)?finalRoomObjects(scene):['study','greenhouse','attic'].includes(scene)?extraRoomObjects(scene):otherObjects[scene] || Object.fromEntries(['flower','lamp','plant','clock','picture','cushion'].map(key=>[key,objects[key]]));
 return Object.fromEntries(Object.entries(areas).map(([key,area])=>{
  const [dx,dy]=targetOffsets[scene]?.[key]||[0,0];
  return [key,{...area,x:area.x+dx,y:area.y+dy}];
 }));
}
function shiftSection(svg,start,end,dx,dy=0){
 const first=svg.indexOf(start),last=svg.indexOf(end,first+start.length);
 if(first<0||last<0)return svg;
 return svg.slice(0,first)+`<g transform="translate(${dx} ${dy})">`+svg.slice(first,last)+'</g>'+svg.slice(last);
}
function composeRoom(svg,scene){
 if(scene==='living'){
  svg=shiftSection(svg,'<!-- Four aligned wall shelves','<!-- Oval rug behind',0,-12);
  svg=shiftSection(svg,'<!-- Oval rug behind','<!-- Left side table',-25);
  svg=shiftSection(svg,'<!-- Oval coffee table','<!-- Pink floor lamp',-25);
  svg=shiftSection(svg,'<!-- Soft upholstery','<!-- Subtle glazing',-25);
 }
 if(scene==='kitchen'){
  svg=shiftSection(svg,'<!-- Open wall shelving','<!-- Oven, tile',20,12);
  svg=shiftSection(svg,'<!-- Shelf brackets','<!-- Window recess',20,12);
 }
 if(scene==='bedroom'){
  svg=shiftSection(svg,'<!-- The rug is painted','<!-- Bedroom wardrobe',-25);
  svg=shiftSection(svg,'<!-- Bed, pillows','<!-- Bedside table',-25);
  svg=shiftSection(svg,'<!-- Deep upholstered','<!-- Bedside table joinery',-25);
 }
 return svg;
}

export function drawRoom(s, colourProgress = 0, colourStep = 1/15){let svg = ['garage','music','workshop','observatory'].includes(s.scene)?finalRoom(s):['study','greenhouse','attic'].includes(s.scene)?extraRoom(s):s.scene && s.scene!=='living' ? otherRoom(s) : `<svg class="room-art" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Illustrated sitting room: left window and plant table, central cartoon sofa, clock and four pictures, four right shelves, oval rug and coffee table, floor lamp"><defs><pattern id="woven" width="48" height="18" patternUnits="userSpaceOnUse"><path d="M-12 3L0 11L12 3L24 11L36 3L48 11L60 3" stroke="#89775f" stroke-width="1.2" fill="none"/><path d="M0 15H8M24 15H32" stroke="#89775f" stroke-width=".6" fill="none"/></pattern><pattern id="diamonds" width="40" height="24" patternUnits="userSpaceOnUse"><path d="M20 1L38 12L20 23L2 12Z" fill="none" stroke="#365650" stroke-width="1.5"/></pattern></defs>
<rect width="800" height="520" fill="#fff1cf"/><path d="M0 360Q400 350 800 359V520H0Z" fill="#e2bc86"/>
<g fill="none" stroke="#c79569" stroke-width="2"><path d="M0 414H800M0 474H800M113 360L68 520M271 357L256 520M539 358L559 520M691 359L758 520"/></g>
<!-- Small wall marks and baseboard add ink-drawn room texture. -->
<g fill="none" stroke="#365650" stroke-width="1" stroke-linecap="round"><path d="M0 353Q120 349 230 351M633 351H800"/><path d="M440 32l3 -2M447 30l3 2"/></g>
<!-- Four-pane window and curtains. -->
<g stroke="#365650" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M30 43Q118 32 215 44V280Q118 289 30 280Z" fill="#365650" opacity=".12" stroke="none"/><path d="M28 42Q118 31 212 42V278Q118 287 28 278Z" fill="#bc9972" stroke-width="2.5"/><path d="M34 47Q118 38 205 47V271Q116 277 34 270Z" fill="#8ed9e3"/>
<g stroke="none"><circle cx="157" cy="85" r="24" fill="#ffe27b"/><path d="M48 127Q43 111 59 109Q68 84 85 107Q105 100 112 120V133H48Z" fill="#fffef0"/><path d="M87 230Q72 223 82 212Q85 198 104 205Q119 184 133 203Q156 202 159 223L154 232Z" fill="#fffef0"/></g>
<path d="M35 48Q118 39 204 48V56Q118 47 42 55V269H35Z" fill="#365650" opacity=".14" stroke="none"/><path d="M42 266Q118 272 198 267M200 56V263" fill="none" stroke="#fff9e9" stroke-width="1.5"/><path d="M120 43V274M34 158H205" fill="none"/><path d="M117 49V151M40 155H198" fill="none" stroke="#fff9e9" stroke-width="1.3"/><path d="M28 273Q117 281 211 273L219 280Q118 290 21 280Z" fill="#dfbf94" stroke-width="2"/><path d="M21 280Q118 290 219 280V286Q118 297 21 286Z" fill="#bc9972" stroke-width="2"/>${s.curtains==='tied'?'<path d="M20 37H58Q69 120 33 182Q54 235 43 285H20Z" fill="#df9b80"/><path d="M221 37H183Q172 120 208 182Q187 235 198 285H221Z" fill="#df9b80"/><path d="M22 180L42 186M199 186L219 180" stroke="#365650" stroke-width="5"/>':'<path d="M22 37V285M219 37V285" stroke="#df9b80" stroke-width="13"/>'}
</g>
<g fill="none" stroke="#365650" stroke-width="1.5" stroke-linecap="round"><path d="M16 44V278M26 43V278M214 43V279M224 43V279M38 280Q115 286 201 280M42 55L65 51M42 62L54 60"/><path d="M45 63L97 53M45 73L77 66M137 183L192 165M151 187L192 174"/></g>
<!-- A small decorative key rack sits below the clock in both views. -->
<g transform="translate(405 174)" stroke="#365650" stroke-linecap="round" stroke-linejoin="round"><path d="M-36 -22Q0 -29 36 -22V-2Q0 3 -36 -2Z" fill="#bc9972" stroke-width="3"/><path d="M-30 -17Q0 -23 30 -17M-30 -7H30" fill="none" stroke-width="1.3"/><g fill="#e7bd78" stroke-width="2">${[-23,23].map(x=>`<g transform="translate(${x} 0)"><path d="M0 -6V7" fill="none"/><circle cy="13" r="6"/><path d="M0 19V36H7M0 29H6" fill="none"/></g>`).join('')}</g></g>
<!-- Clock and four staggered picture frames. -->
<g stroke="#365650" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(34 0)"><circle cx="366" cy="100" r="36" fill="#fffdf1"/><path d="M366 100L368 77M366 100L${s.clock===8?'346 115':'386 108'}" fill="none"/></g>
<rect x="254" y="45" width="47" height="64" rx="2" fill="#fff9e9" stroke="#956e54"/><path d="M261 99L276 69L294 99Z" fill="#84b49b" stroke="none"/>
<rect x="274" y="151" width="49" height="64" rx="2" fill="#fff9e9" stroke="#956e54"/><path d="M282 203Q299 170 315 203" fill="#e8b6a6" stroke="none"/>
<path d="M514 50L619 48L620 159L515 162Z" fill="#fff9e9" stroke="#956e54"/>
${s.picture==='sun'?'<path d="M530 147V114Q529 78 564 79Q602 79 603 114V147Z" fill="#83b59a" stroke="none"/><circle cx="568" cy="86" r="21" fill="#ffd16a" stroke="none"/>':'<path d="M530 147V114Q529 78 564 79Q602 79 603 114V147Z" fill="#88a3b5" stroke="none"/><path d="M573 65A24 24 0 1 0 588 105A24 24 0 0 1 573 65" fill="#ffe3a1" stroke="none"/>'}
<g transform="translate(0 -27)"><rect x="522" y="185" width="93" height="55" rx="2" fill="#fff9e9" stroke="#956e54"/>${s.lowerPicture==='swirl'?'<path d="M538 218Q543 195 570 199Q597 200 598 216Q594 231 570 227Q551 222 560 211Q570 203 581 212Q584 218 574 218" fill="none" stroke="#9dbbaa" stroke-width="4"/>':'<path d="M531 230L548 210L567 226L585 204L607 230" fill="#9dbbaa" stroke="none"/>'}</g>
</g>
<!-- Tick marks, hanging wires and inner frame borders. -->
<g fill="none" stroke="#365650" stroke-linecap="round"><g transform="translate(34 0)"><path d="M366 68V73M366 127V132M335 100H340M392 100H397M344 78L348 82M386 121L389 124M344 122L348 118M385 80L389 76" stroke-width="2"/><circle cx="366" cy="100" r="3" fill="#365650"/></g><path d="M260 44L276 30L294 44M520 49L566 26L612 48M280 150L296 137L317 150" stroke-width="1.5"/><path d="M258 50H296V104H259ZM279 156H318V210H279M520 55L613 54V154L520 155ZM527 163H610V207H527Z" stroke-width="1"/></g>
<!-- Four aligned wall shelves, above the lamp. -->
<g stroke="#365650" stroke-width="1.7" stroke-linejoin="round">${[47,84,121,158].map(y=>`<path d="M667 ${y+12}H777V${y+17}H667Z" fill="#365650" opacity=".12" stroke="none"/><path d="M664 ${y}L670 ${y-5}H776L770 ${y}Z" fill="#dfbf94"/><path d="M770 ${y}L776 ${y-5}V${y+5}L770 ${y+10}Z" fill="#956e54"/><path d="M664 ${y}H770V${y+10}H664Z" fill="#bc9972"/><path d="M668 ${y+2}H766" fill="none" stroke="#fff9e9" stroke-width="1"/><path d="M669 ${y+8}H766" fill="none" stroke-width=".8"/>`).join('')}</g>
<g stroke="#365650" stroke-width="1.8" stroke-linejoin="round">
<rect x="680" y="21" width="13" height="26" rx="1" fill="#9bc7b1"/><rect x="695" y="27" width="14" height="20" rx="1" fill="#e7bd78"/><rect x="712" y="18" width="12" height="29" rx="1" fill="#d7a0b2"/>
<path d="M683 27H690M698 33H706M715 24H721" fill="none"/>
${s.shelfBooks===4?'<rect x="736" y="17" width="17" height="30" rx="2" fill="#88a3b5"/><path d="M740 23H749M741 39H749" fill="none"/>':''}
<!-- Coloured ceramic house, framed postcard, vase and bowl. -->
<path d="M679 84V68L690 59L701 68V84Z" fill="#df9b80"/><path d="M675 69L690 57L705 69" fill="none" stroke-width="2.5"/><path d="M687 84V75H693V84" fill="#fff9e9"/>
<path d="M735 83L729 64L750 60L756 83Z" fill="#f1cd75"/><path d="M733 67L748 64M738 72L749 69" fill="none"/>
<path d="M684 121V108Q677 99 687 98H697Q707 99 700 108V121Z" fill="#b2d2d7"/><path d="M686 102Q692 105 699 102M687 116H697" fill="none" stroke-width="1"/>
<path d="M716 158L711 140H748L745 158Z" fill="#9bc7b1"/><path d="M710 140H750M718 153H741" fill="none"/>
<path d="M680 58V64H687M752 58V64H759M680 95V101H687M752 95V101H759M680 132V138H687M752 132V138H759M680 169V175H687M752 169V175H759" fill="none"/>
</g>
<!-- Oval rug behind sofa and table. -->
<g data-flat-mat="true" stroke="#365650" stroke-width="1.3">
<path d="M134 505H688V509H134Z" fill="#baa57d"/>
<path d="M170 389H652L688 505H134Z" fill="#ddd0ae"/>
<path d="M180 397H642L676 498H146Z" fill="none" stroke-width=".8"/>
<path d="M170 389H652L688 505H134Z" fill="url(#${s.carpet==='diamond'?'diamonds':'woven'})" stroke="none"/>
</g>
<!-- Wide sofa with two cushions. -->
<g stroke="#365650" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M257 388L250 420M597 388L605 420" fill="none" stroke-width="8"/>
<path d="M240 335V270Q240 231 284 231H567Q612 231 612 270V337Z" fill="#79b99b"/>
<path d="M261 330V277Q261 255 285 255H421Q437 255 437 274V331M437 277Q437 255 455 255H565Q590 255 590 277V331" fill="#96d0ad"/>
<path d="M256 331H597V393H256Z" fill="#80c5a2"/><path d="M233 319Q234 302 251 304Q270 303 271 321V384Q272 402 253 400Q234 401 233 384Z" fill="#5da98c"/><path d="M589 320Q588 302 608 304Q628 303 628 321V383Q628 403 608 400Q589 402 589 384Z" fill="#5da98c"/>
<path d="M294 285Q325 266 350 275Q367 302 369 327Q343 343 310 338Q292 316 294 285Z" fill="#365650" stroke="none" opacity=".12"/>
<path d="M291 278Q317 261 345 269Q360 289 366 321Q342 339 310 334Q292 309 291 278Z" fill="#eaa2ba" stroke-width="3.5"/>
<path d="M310 334Q342 339 366 321L360 314Q340 329 313 327Z" fill="#a96280" stroke="none" opacity=".24"/>
${s.cushion==='stitched'?'<g fill="#fff5df" stroke-width="1.8"><path d="M316 286l6 7-5 8-6-7ZM338 283l6 7-5 8-6-7ZM328 303l6 7-5 8-6-7ZM348 300l6 7-5 8-6-7Z"/></g>':''}
<path d="M501 279Q533 267 559 289Q561 315 545 338Q515 341 489 325Q488 301 501 279Z" fill="#365650" stroke="none" opacity=".12"/>
<path d="M500 273Q529 263 555 284Q558 309 543 333Q514 337 490 321Q487 295 500 273Z" fill="#ffe18b" stroke-width="3.5"/>
<path d="M490 321Q514 337 543 333L541 326Q516 330 496 315Z" fill="#bc9972" stroke="none" opacity=".25"/>
</g>
${s.upholstery==='tufted'?'<g stroke="#365650" stroke-width="2" fill="#5da98c"><circle cx="390" cy="284" r="5"/><circle cx="477" cy="284" r="5"/><path d="M381 275L386 280M394 288L399 293M381 293L386 288M394 280L399 275M468 275L473 280M481 288L486 293M468 293L473 288M481 280L486 275" fill="none"/></g>':''}
<!-- Rounded upholstery faces and recessed seat edges. -->
<g stroke="none">
<path d="M243 291V270Q243 235 284 235H567Q605 235 608 270L599 268Q596 245 565 245H285Q252 245 252 272V291Z" fill="#fff9e9" opacity=".3"/>
<path d="M272 332H588V345Q430 353 272 345Z" fill="#365650" opacity=".16"/>
<path d="M272 374Q430 386 588 374V392H272Z" fill="#365650" opacity=".15"/>
<path d="M237 322Q237 311 249 310L250 381Q250 391 257 395Q240 397 239 382Z" fill="#fff9e9" opacity=".25"/>
<path d="M615 310Q626 312 624 325V383Q625 398 609 397L609 388Q617 385 616 374Z" fill="#365650" opacity=".2"/>
</g>
<!-- Upholstery piping, stitched corners and fabric folds. -->
<g fill="none" stroke="#365650" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M249 294V270Q249 242 283 242H568Q600 242 601 270V292M280 338H580M282 385H578M280 380H580"/><path d="M286 259l10 6M418 261l-8 8M448 263l8 6M580 260l-9 6M278 322l10 -5M577 322l-9 -5M243 319V381M617 319V382M247 320v12M613 321v12"/><path d="M298 282Q320 269 341 276Q352 291 357 317Q338 331 314 326Q299 307 298 282ZM506 279Q529 271 548 288Q551 307 539 325Q517 328 497 318Q495 298 506 279Z" stroke-dasharray="3 4"/><path d="M306 286l8 3M340 309l9 4M511 284l4 8M533 315l6 -4"/></g>
<!-- Left side table, potted plant and mug. -->
<g stroke="#365650" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M70 374L64 424M190 374L201 424" fill="none" stroke="#90684c" stroke-width="6"/>
<path d="M53 351Q123 345 204 353V375H53Z" fill="#b9966d"/>
<path d="M53 351L61 344Q131 339 211 347L204 353Q123 345 53 351Z" fill="#dfbf94" stroke-width="2"/>
<path d="M204 353L211 347V369L204 375Z" fill="#956e54" stroke-width="2"/>
<path d="M57 371H201V375H57Z" fill="#365650" stroke="none" opacity=".16"/>
<path d="M63 348Q129 342 202 349" fill="none" stroke="#fff9e9" stroke-width="1.4"/>
<path d="M98 316H151L143 352H108Z" fill="#e7b580"/>
${s.plant?'<path d="M124 316Q120 280 126 246M126 259Q101 250 107 225Q130 224 126 259ZM126 279Q143 246 166 251Q171 274 126 279ZM124 299Q94 296 91 277Q114 270 124 299Z" fill="#8dc67f"/>':''}
<path d="M115 337Q123 347 133 337" fill="none" stroke-width="2"/><circle cx="114" cy="330" r="2" fill="#365650" stroke="none"/><circle cx="136" cy="330" r="2" fill="#365650" stroke="none"/>
<path d="M163 333H187V357Q173 364 163 357Z" fill="${s.mug==='blue'?'#83b9c8':'#fff3d6'}" stroke-width="3"/><path d="M187 337Q204 335 200 348Q198 354 187 353" fill="none" stroke-width="3"/></g>
<!-- Hand-drawn grain and pot decoration. -->
<g stroke="#365650" stroke-width="1.3" fill="none" stroke-linecap="round"><path d="M60 358Q94 352 109 357Q136 363 158 358M61 366Q80 361 101 365M127 369Q150 365 177 368M109 320H145M112 347H140"/>
${s.plant?'<path d="M124 310L126 247M126 273L155 257M123 294L101 282M124 253L115 234"/>':''}
<path d="M168 337V352M169 354l4 2" stroke="#fff9e9" stroke-width="2"/></g>
<!-- Oval coffee table and blue vase. -->
<g stroke="#365650" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M337 445L331 472M497 445L504 472" fill="none" stroke="#90684c" stroke-width="8"/><path d="M299 420V428Q304 458 414 459Q523 457 529 428V420Z" fill="#956e54" stroke-width="3"/>
<path d="M303 430Q330 455 414 455Q498 454 525 430" fill="none" stroke="#dfbf94" stroke-width="1.4"/>
<ellipse cx="414" cy="420" rx="115" ry="31" fill="#cc9969"/><ellipse cx="414" cy="418" rx="105" ry="23" fill="none" stroke="#e9bf8d" stroke-width="2"/>
<path d="M401 380H423L423 389Q443 418 413 428Q383 422 399 392Z" fill="#b2d2d7" stroke-width="4"/><ellipse cx="412" cy="380" rx="11" ry="4" fill="#7fa6aa" stroke-width="3"/>
${s.flower?'<path d="M412 376Q411 342 420 317" fill="none" stroke="#668e61" stroke-width="4"/><path d="M412 353Q383 349 391 335Q404 335 413 348M414 342Q443 335 440 326Q420 328 414 342" fill="#91bd7b" stroke="#668e61" stroke-width="2"/><g fill="#e792b0" stroke="#a96280" stroke-width="2"><ellipse cx="419" cy="297" rx="12" ry="16"/><ellipse cx="435" cy="314" rx="16" ry="11"/><ellipse cx="421" cy="329" rx="12" ry="16"/><ellipse cx="404" cy="315" rx="16" ry="11"/><circle cx="419" cy="314" r="10" fill="#ffe080"/></g>':''}</g>
<g stroke="#365650" stroke-width="1.2" fill="none" stroke-linecap="round"><path d="M321 417Q344 403 373 406M326 422Q345 414 360 416M444 405Q479 407 501 419M456 428Q477 426 491 423M345 441Q410 454 481 438"/><path d="M402 398Q395 415 408 419M422 397l3 9M407 385H418" stroke-width="2"/>
<path d="M79 400Q94 397 106 400Q99 403 87 402M584 482Q600 478 618 480M591 487l19 -3M33 461l44 -2M38 466l24 -1M703 389l39 3M717 397l28 1M275 492l28 -2"/></g>
<!-- Pink floor lamp, to the right. -->
${s.lamp?'<g stroke="#365650" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M700 230V440M674 443Q701 430 728 443" fill="none"/><path d="M666 176Q696 164 734 176L754 231Q705 244 648 231Z" fill="#df94b9"/><path d="M711 173Q723 173 734 176L754 231L736 235L724 179Z" fill="#a96280" stroke="none" opacity=".3"/><path d="M671 178L657 223Q666 227 675 227L685 175Z" fill="#fff9e9" stroke="none" opacity=".24"/><path d="M648 231Q705 244 754 231L752 237Q705 250 650 237Z" fill="#c978a3" stroke-width="2"/><path d="M660 225Q704 233 742 225" fill="none" stroke="#fff9e9" stroke-width="1.5"/><ellipse cx="701" cy="445" rx="29" ry="5" fill="#365650" stroke="none" opacity=".12"/><path d="M674 443Q701 433 728 443L728 447Q701 439 674 447Z" fill="#8b9290" stroke-width="2"/><path d="M698 250V428" fill="none" stroke="#fff9e9" stroke-width="1.4"/></g>':''}
${s.lamp?'<g stroke="#365650" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M672 181L660 224M684 178L677 227M699 176V228M714 177L720 227M728 181L739 223M705 245V427M688 440L700 438M714 441l6 1"/><path d="M736 239V270"/><circle cx="736" cy="273" r="3" fill="#365650"/></g>':''}
</svg>`;
if(!['study','greenhouse','attic','garage','music','workshop','observatory'].includes(s.scene))svg=polishRoom(svg,s);
svg=composeRoom(svg,s.scene);
// Original ink-and-paper line art before colour returns.
const darkInks = ['#171717','#365650','#90684c','#956e54','#d887a3','#7fa6aa','#ffd16a','#ffe3a1','#83b9c8'];
const atticFills = {'#365650':'#525252', '#90684c':'#a4a4a4', '#956e54':'#a4a4a4', '#bc9972':'#dedede', '#8b9290':'#c4c4c4'};
const studyFills = {'#365650':'#c9c9c9', '#90684c':'#eeeeee', '#956e54':'#f2f2f2', '#7fa6aa':'#eeeeee', '#83b9c8':'#e6e6e6', '#617f82':'#e0e0e0'};
const attic = s.scene === 'attic';
const lightPalette = attic || s.scene === 'study' || s.scene === 'garage';
const fills = attic ? atticFills : studyFills;
const outline = lightPalette ? '#363636' : '#171717';
const monochrome = castObjectShadows(lineArtDepth(svg
 .replace(/#[0-9a-fA-F]{6}/g, colour => lightPalette ? (fills[colour] ?? '#ffffff') : (darkInks.includes(colour) ? outline : '#ffffff'))
 .replace(/stroke="#[0-9a-fA-F]{6}"/g, `stroke="${outline}"`)
 .replace(/stroke="none"/g, match => lightPalette ? match : `stroke="${outline}" stroke-width="1.5"`),s.scene||'living',s));
const colourSvg=castObjectShadows(shadeRoom(svg,s.scene||'living'));
const amount = Math.min(1, Math.max(0, colourProgress));
const colouredContent = colourSvg.slice(colourSvg.indexOf('>') + 1, colourSvg.lastIndexOf('</svg>'))
 .replace(/id="([^"]+)"/g, 'id="colour-$1"').replace(/url\(#/g, 'url(#colour-');
const layer = `<g class="colour-layer" opacity="${amount}" style="--previous-colour:${Math.max(0, amount - colourStep)};--current-colour:${amount}" aria-hidden="true">${colouredContent}</g>`;
return monochrome.replace('</svg>', layer + '</svg>');
}

// Room-specific illustration and hit areas use the same 800 × 520 coordinate system.
export const otherObjects={
 kitchen:{
  kitchenFan:{name:'exhaust fan grille',x:386,y:196,w:94,h:44},
  utensil:{name:'left hanging utensil',x:75,y:201,w:34,h:52},
  cupHandles:{name:'cup on the lower wall shelf',x:87,y:123,w:64,h:38},
  stoveDial:{name:'right oven dial',x:443,y:325,w:34,h:30},
  kettle:{name:'kettle',x:164,y:262,w:96,h:82},
  fruit:{name:'fruit bowl',x:527,y:268,w:105,h:70},
  towel:{name:'oven towel',x:374,y:395,w:80,h:80},
  shelfJar:{name:'jar on the wall shelf',x:236,y:119,w:44,h:44},
  cabinet:{name:'upper cabinet door',x:690,y:136,w:88,h:156}
 },
 bedroom:{
  rightBotanical:{name:'right botanical picture',x:469,y:102,w:84,h:104},
  windowStars:{name:'bedroom window sky',x:691,y:94,w:58,h:70},
  drapeDots:{name:'bedroom curtain pattern',x:583,y:98,w:38,h:96},
  headboard:{name:'bed headboard',x:400,y:213,w:156,h:32},
  rugSpots:{name:'bedroom rug pattern',x:401,y:491,w:410,h:42},
  wardrobeBadge:{name:'wardrobe decoration',x:85,y:365,w:48,h:48},
  pillow:{name:'bed pillow',x:453,y:270,w:120,h:70},
  blanket:{name:'bedspread pattern',x:404,y:365,w:220,h:85},
  nightBook:{name:'bedside books',x:640,y:333,w:70,h:40},
  botanical:{name:'left botanical picture',x:327,y:106,w:94,h:154},
  bedLamp:{name:'bedside lamp',x:703,y:294,w:56,h:116},
  wardrobe:{name:'wardrobe handles',x:130,y:312,w:65,h:40},
  stars:{name:'hanging moon mobile',x:178,y:130,w:116,h:138}
 }
};
export function otherRoom(s){
const kitchen=s.scene==='kitchen';
return `<svg class="room-art" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Illustrated ${kitchen?'kitchen with cabinets, oven, sink and breakfast table':'bedroom with bed, moon mobile, wardrobe and bedside table'}">
<rect width="800" height="520" fill="${kitchen?'#fff1cf':'#ece3f3'}"/>
<path d="M0 389H800V520H0Z" fill="#e2bc86"/>
<g stroke="#956e54" stroke-width="1.5" fill="none"><path d="M0 440H800M0 494H800M120 389L80 520M300 389L285 520M500 389L518 520M670 389L730 520"/></g>
<path d="M25 382H231M571 382H779" fill="none" stroke="#365650" stroke-width="1"/>
<g stroke="#365650" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
${kitchen?`
<!-- Open wall shelving and hanging utensils. -->
<g fill="#365650" opacity=".12" stroke="none"><path d="M39 86Q150 93 268 86V97Q150 104 39 97ZM52 151Q150 158 261 151V161Q150 168 52 161Z"/></g>
<path d="M38 74Q148 69 264 74Q275 80 265 87Q150 92 38 87Q28 81 38 74ZM51 139Q150 135 257 139Q269 145 258 151Q154 156 51 151Q40 145 51 139Z" fill="#c69c78"/>
<!-- Shading stays within the original rounded shelf outline. -->
<path d="M39 83Q150 88 264 83V86Q150 91 39 86ZM52 148Q154 153 257 148V150Q154 155 52 150Z" fill="#365650" opacity=".16" stroke="none"/>
<g fill="#365650" opacity=".13" stroke="none"><ellipse cx="71" cy="73" rx="13" ry="2"/><ellipse cx="108" cy="73" rx="12" ry="2"/><ellipse cx="149" cy="73" rx="13" ry="2"/><ellipse cx="89" cy="138" rx="17" ry="2"/><ellipse cx="157" cy="138" rx="17" ry="2"/></g>
<g fill="#f7f2df"><path data-depth-material="cup-cream" d="M58 51Q70 47 82 51L80 70Q70 74 60 70Z"/><path data-depth-material="cup-cream" d="M96 43Q107 39 119 43L117 70Q108 73 98 70Z"/><path data-depth-material="cup-cream" d="M136 51Q148 47 160 51L158 70Q148 73 138 70Z"/><path d="M188 52Q206 45 224 52V72H188Z"/>
<path data-depth-material="cup-cream" d="M72 115Q87 111 102 115L100 132Q88 141 74 132Z"/><path data-depth-material="cup-cream" d="M141 109Q157 105 172 109L169 132Q155 140 144 132Z"/>
<path d="M104 118Q124 113 114 131H104M172 111Q191 108 182 127H172" fill="none"/></g>
<!-- Hollow rims, glazed highlights and rounded bases on the shelf cups. -->
<g fill="#d8cfba" stroke-width="1.2"><ellipse cx="70" cy="51" rx="10" ry="2.5"/><ellipse cx="107.5" cy="43" rx="9.5" ry="2.4"/><ellipse cx="148" cy="51" rx="10" ry="2.5"/><ellipse cx="87" cy="115" rx="12.5" ry="2.8"/><ellipse cx="156.5" cy="109" rx="13" ry="2.8"/></g>
<g fill="none" stroke="#fff9e9" stroke-width="1.4" stroke-linecap="round"><path d="M63 56L65 66M101 48L103 65M141 56L143 66M78 120L80 130M147 115L149 129M106 119Q117 116 116 121M174 112Q185 110 184 115"/></g>
<g fill="none" stroke="#365650" stroke-width="1" opacity=".26"><path d="M62 69Q70 72 78 69M100 69Q108 72 115 69M140 69Q148 72 156 69M77 132Q88 137 98 132M147 132Q157 136 167 132"/></g>
<path d="M38 74Q148 69 264 74M51 139Q150 135 257 139" fill="none" stroke="#fff9e9" stroke-width="1.5"/>
<path d="M38 84Q150 89 264 84M51 148Q150 153 257 148" fill="none" stroke="#956e54" stroke-width="2"/>
<path d="M53 176H247" fill="none"/>
<g transform="translate(0 -16)"><path d="M75 192V203M126 192V202M177 192V203M225 192V211" fill="none"/>
${s.utensil==='fork'?'<path d="M65 201V215Q75 231 85 215V201M75 201V232" fill="none"/>':'<ellipse cx="75" cy="218" rx="10" ry="16" fill="#c5d9d5"/>'}<path d="M116 204H136V229H116ZM166 204H187L182 232H170Z" fill="#c5d9d5"/><circle cx="225" cy="224" r="12" fill="#c5d9d5"/></g>
${s.shelfJar?'<rect x="220" y="106" width="31" height="31" rx="5" fill="#e39a7d"/><path d="M220 103H251M225 113H246M225 128H246" fill="none" stroke-width="2"/>':''}
${s.cupHandles===2?'<path d="M72 118Q55 113 58 125Q61 133 74 130" fill="none"/>':''}
<!-- Oven, tile backsplash and countertop. -->
<path d="M25 241H763V301H25Z" fill="#d3e6df"/>
<!-- Small glazed faces sit proud of the grout; the wall surface stays flat. -->
<g data-flat-mat="true">
${[241,261,282].map((top,row)=>[25,57,108,159,210,261,312,363,414,465,516,567,618,669,720].map((left,col)=>{const right=col===14?763:[57,108,159,210,261,312,363,414,465,516,567,618,669,720][col];const bottom=[261,282,301][row];return `<path data-depth-material="tile-glaze" style="stroke:none" d="M${left+1.4} ${top+1.4}H${right-1.4}V${bottom-1.4}H${left+1.4}Z" fill="#d3e6df" stroke="none"/><path d="M${left+2.5} ${bottom-3}V${top+2.5}H${right-2.5}" fill="none" stroke="#fff9e9" stroke-width="1" opacity=".75"/><path d="M${right-2} ${top+3}V${bottom-2}H${left+3}" fill="none" stroke="#365650" stroke-width="1" opacity=".16"/>`;}).join('')).join('')}
</g>
<path d="M26 289Q397 284 762 289V298H26Z" fill="#365650" opacity=".08" stroke="none"/>

<g stroke-width="1"><path d="M25 261H763M25 282H763M57 241V301M108 241V301M159 241V301M210 241V301M261 241V301M312 241V301M363 241V301M414 241V301M465 241V301M516 241V301M567 241V301M618 241V301M669 241V301M720 241V301"/></g>
<path d="M40 440H742V454Q400 463 40 454Z" fill="#365650" stroke="none" opacity=".14"/>
<path d="M32 297Q397 291 757 297Q771 298 765 311Q398 321 30 313Q18 306 32 297Z" fill="#b99070"/>
<path d="M38 316Q158 310 284 316Q293 361 289 426Q286 445 271 445H53Q35 445 34 427Q29 369 38 316ZM485 316Q616 310 748 316Q759 370 752 428Q749 445 732 445H502Q485 445 481 427Q475 369 485 316Z" fill="#9bc7b1"/>
<g stroke="none"><path d="M38 318Q158 312 284 318L282 329Q158 323 38 329ZM485 318Q616 312 748 318L749 329Q616 323 485 329Z" fill="#365650" opacity=".15"/>
<path d="M40 421Q160 433 288 421V430Q286 443 271 443H53Q40 443 40 430ZM485 421Q616 433 752 421V430Q748 443 732 443H502Q487 443 485 430Z" fill="#365650" opacity=".16"/>
<path d="M42 323V422Q42 435 53 436L57 332ZM489 323V423Q489 435 502 436L505 332Z" fill="#fff9e9" opacity=".3"/></g>
<path d="M163 319Q158 376 163 437M617 319Q612 377 617 437M42 365Q157 372 283 365M489 365Q613 372 746 365" fill="none" stroke-width="2"/>
<!-- Recessed lower doors: darker inner top/left bevel, light lower edge. -->
${[[49,146,48,145,422],[180,276,178,274,423],[495,599,494,599,424],[634,738,633,737,422]].map(([left,right,baseLeft,baseRight,bottom])=>`<g><path data-depth-material="cabinet-inset" d="M${left} 381Q${(left+right)/2} 376 ${right} 381L${baseRight} ${bottom}Q${(baseLeft+baseRight)/2} ${bottom+7} ${baseLeft} ${bottom}Z" fill="#9bc7b1" stroke="none"/><path d="M${left+2} 384Q${(left+right)/2} 379 ${right-2} 384M${left+2} 384L${baseLeft+2} ${bottom-2}" fill="none" stroke="#365650" stroke-width="2.5" opacity=".2"/><path d="M${baseLeft+4} ${bottom-1}Q${(baseLeft+baseRight)/2} ${bottom+4} ${baseRight-3} ${bottom-1}L${right-3} 386" fill="none" stroke="#fff9e9" stroke-width="1.5" opacity=".7"/></g>`).join('')}
<g fill="none" stroke="#365650" stroke-width="2" opacity=".14"><path d="M43 368Q157 375 282 368M490 368Q613 375 745 368M165 325V434M619 325V434"/></g>
<path d="M50 437Q160 446 278 437M495 437Q617 447 738 437" fill="none" stroke="#fff9e9" stroke-width="1.6" opacity=".65"/>
<path d="M130 338Q138 346 146 338M178 338Q186 346 194 338M583 338Q591 346 599 338M633 338Q641 346 649 338" fill="none"/>
<path d="M318 298Q385 292 451 298Q469 299 470 319L466 428Q466 448 448 450H321Q302 447 302 429L299 320Q299 301 318 298Z" fill="#f9f2df"/>
<path d="M452 302Q467 304 467 321L463 428Q462 445 448 447V437Q456 431 455 417Z" fill="#365650" stroke="none" opacity=".17"/>
<path d="M307 319V426Q306 436 316 440" fill="none" stroke="#fff9e9" stroke-width="2"/>
<rect x="317" y="352" width="136" height="74" rx="20" fill="#88a3b5"/><path d="M328 363L343 359M328 371L367 359" stroke="#fff9e9" stroke-width="2"/>
<path d="M324 417H445Q451 414 451 403V414Q450 424 440 424H330Z" fill="#365650" opacity=".18" stroke="none"/>
<path d="M321 342H451V347H321Z" fill="#8b9290" stroke-width="2"/>
<path d="M327 343H446" fill="none" stroke="#fff9e9" stroke-width="1.2"/>
<path d="M320 342H451" fill="none"/><circle cx="327" cy="325" r="5" fill="#365650"/><circle cx="356" cy="325" r="5" fill="#365650"/><circle cx="414" cy="325" r="5" fill="#365650"/>${s.stoveDial==='square'?'<rect x="436" y="318" width="14" height="14" rx="2" fill="#365650"/>':'<circle cx="443" cy="325" r="5" fill="#365650"/>'}
<ellipse cx="340" cy="296" rx="23" ry="5" fill="#365650"/><ellipse cx="429" cy="296" rx="23" ry="5" fill="#365650"/>
<!-- Upper cupboards and an extractor hood over the oven. -->
<rect x="305" y="49" width="188" height="108" rx="17" fill="#365650" opacity=".15" stroke="none"/>
<rect x="300" y="43" width="188" height="108" rx="17" fill="#9bc7b1"/>
<rect x="310" y="53" width="80" height="87" rx="10" fill="#b7d2bf"/><rect x="398" y="53" width="80" height="87" rx="10" fill="#b7d2bf"/>
<path d="M306 49H482M306 49V135" fill="none" stroke="#fff9e9" stroke-width="1.7"/>
<path d="M313 136H387M401 136H475M484 59V141" fill="none" stroke="#365650" opacity=".22" stroke-width="3"/>
<path d="M378 111v15M410 111v15" fill="none" stroke-width="3"/>
<path d="M338 154H435L466 191V215Q387 223 307 215V191Z" fill="#9ebdc0"/>
<path d="M435 154L466 191V215L453 217V192L425 154Z" fill="#365650" stroke="none" opacity=".18"/>
<path d="M342 158L316 189H340L356 158Z" fill="#fff9e9" stroke="none" opacity=".3"/>
<path d="M308 211Q387 220 465 211V215Q387 224 308 215Z" fill="#687a78" stroke="none"/>
<path d="M307 191H466M318 209H455" fill="none" stroke-width="2"/>
<rect x="345" y="183" width="82" height="22" rx="5" fill="#f7f2df"/>
${s.kitchenFan==='vertical'?'<path d="M360 188v12M373 188v12M386 188v12M399 188v12M412 188v12" fill="none" stroke-width="2"/>':'<path d="M355 190h62M355 198h62" fill="none" stroke-width="2"/>'}
<circle cx="443" cy="199" r="3" fill="#f1cd75" stroke-width="1.5"/>
<path d="M572 57Q645 44 720 57Q742 61 743 83L740 207Q740 228 719 231Q646 237 573 231Q551 228 550 207L548 84Q548 62 572 57Z" fill="#365650" opacity=".15" stroke="none"/>
<path d="M567 51Q640 38 715 51Q737 55 738 77L735 201Q735 222 714 225Q641 231 568 225Q546 222 545 201L543 78Q543 56 567 51Z" fill="#9bc7b1"/>
<path d="M553 78Q553 55 575 54Q640 44 712 55" fill="none" stroke="#fff9e9" stroke-width="2"/>
<path d="M729 78L731 198Q731 218 712 220Q641 226 570 220" fill="none" stroke="#365650" stroke-width="4" opacity=".2"/>
<path d="M642 53V220" fill="none"/><rect x="559" y="63" width="71" height="146" rx="17" fill="#f7f2df"/>
${s.cabinet==='glass'?'<rect x="654" y="63" width="71" height="146" rx="17" fill="#c5d9d5"/><path d="M662 119H717M662 166H717M674 88H691V115H674M682 143H705V162H682" fill="#fff9e9" stroke-width="2"/>':'<rect x="654" y="63" width="71" height="146" rx="17" fill="#9bc7b1"/>'}
<g fill="none" stroke-width="2"><path d="M564 82Q564 69 577 69H614M659 82Q659 69 672 69H710" stroke="#fff9e9"/>
<path d="M625 82V190Q625 204 611 204H577M720 82V190Q720 204 706 204H672" stroke="#365650" opacity=".14"/></g>
<path d="M620 124V145M663 124V145" fill="none"/>
<path d="M36 300Q397 295 757 300" fill="none" stroke="#fff9e9" stroke-width="1.6"/>
<path d="M33 309Q398 318 761 307" fill="none" stroke="#956e54" stroke-width="2"/>
<ellipse cx="655" cy="304" rx="60" ry="7" fill="#88a3b5"/><path d="M688 295V263Q688 242 667 246Q654 248 654 263" fill="none"/>
${s.kettle?'<g transform="translate(0 9)"><path d="M141 284Q121 276 131 251Q136 233 159 234Q184 232 192 251Q203 276 184 284Q163 291 141 284Z" fill="#f1cd75"/><path d="M141 235H182M155 226H171M191 247Q220 233 213 270L192 275M134 251L113 244L131 272" fill="none"/></g>':''}
<g transform="translate(-53 -19)"><path d="M539 287Q579 298 623 287Q620 317 581 318Q546 317 539 287Z" fill="#d7a0b2"/>
${s.fruit==='pears'?'<path d="M559 279Q557 265 569 264Q571 244 580 251L585 268Q599 285 579 290Q559 294 559 279Z" fill="#a7c778"/><path d="M595 277Q594 264 605 263L611 252L618 270Q630 289 609 290Z" fill="#a7c778"/>':'<circle cx="562" cy="282" r="12" fill="#e39a7d"/><circle cx="588" cy="279" r="14" fill="#e39a7d"/><circle cx="610" cy="283" r="11" fill="#f1cd75"/>'}</g>
<!-- The towel folds over the handle and casts a narrow shadow on the oven. -->
<path d="M342 356Q376 351 411 356Q407 386 415 422Q407 434 394 428Q381 434 371 428Q354 433 341 428Q347 389 342 356Z" fill="#365650" opacity=".15" stroke="none"/>
<path data-depth-material="oven-cloth" d="M339 352Q372 347 408 352Q403 383 411 419Q404 430 391 424Q379 430 368 424Q353 429 338 424Q344 388 339 352Z" fill="#fff9e9"/>
${s.towel==='striped'?'<path d="M346 356Q351 385 343 420M360 353Q356 383 360 422M375 353Q380 385 374 422M390 354Q385 386 391 422M404 356Q400 387 406 419" fill="none" stroke="#d887a3" stroke-width="5"/>':'<path d="M341 408Q354 412 368 409Q383 414 407 408M340 415Q354 419 368 416Q385 421 408 415" fill="none" stroke="#88a3b5" stroke-width="2"/>'}
<path d="M339 352Q372 347 408 352L407 358Q372 353 340 359Z" fill="#fff9e9" stroke-width="1.4"/>
<path d="M341 359Q374 353 406 359" fill="none" stroke="#365650" stroke-width="2" opacity=".18"/>
<g fill="none" stroke-linecap="round"><path d="M352 365Q355 386 349 402M383 363Q378 385 384 405M401 374Q401 394 405 407" stroke="#365650" stroke-width="1.5" opacity=".19"/>
<path d="M357 365Q360 387 354 401M389 365Q385 386 389 402" stroke="#fff9e9" stroke-width="2" opacity=".8"/>
<path d="M344 422Q354 426 365 422M373 423Q382 426 389 423M397 422L404 420" stroke="#365650" stroke-width="1" opacity=".4"/></g>
<path d="M338 424l3 7M348 424l2 7M358 424v7M368 424v7M378 424v7M388 424v7M398 424l-2 7M408 424l-2 7" stroke-width="1"/>
<g data-flat-mat="true"><path d="M222 499H578V502H222Z" fill="#baa57d" stroke-width=".8"/><path d="M240 465H560L578 499H222Z" fill="#ddd0ae" stroke-width="1.4"/>
<path d="M242 470H558M236 492H564" fill="none" stroke-width=".8"/>
<g fill="#b8a38b" stroke="none" opacity=".5">${[0,1,2].map(row=>Array.from({length:15},(_,col)=>(row+col)%2===0?`<path d="M${246+col*20-row*3} ${472+row*6}h18v5h-18Z"/>`:'').join('')).join('')}</g>
</g>
`: `
<!-- The rug is painted before the bed so the furniture sits on it. -->
<g data-flat-mat="true" stroke-width="1.3">
<path d="M133 508H669V512H133Z" fill="#baa57d"/>
<path d="M175 418H627L669 508H133Z" fill="#ddd0ae"/>
<path d="M184 425H618L656 501H146Z" fill="none" stroke-width=".8"/>
<g fill="none" stroke="#827968" stroke-width="1.2">${[203,598].map(x=>[442,464,486].map(y=>`<path d="M${x} ${y}q-12 -10 -12 -2q0 7 12 2q12 -10 12 -2q0 7 -12 2q-8 9 0 9q8 0 0 -9Z"/><circle cx="${x}" cy="${y}" r="2"/>`).join('')).join('')}<path d="M180 494Q194 481 207 494T234 494M568 494Q582 481 595 494T622 494"/></g>
${s.rugSpots?'<g fill="#365650" stroke-width="1"><circle cx="281" cy="488" r="7"/><circle cx="341" cy="492" r="7"/><circle cx="401" cy="494" r="7"/><circle cx="461" cy="492" r="7"/><circle cx="521" cy="488" r="7"/></g>':''}
</g>
<!-- Bedroom wardrobe and framed botanical prints. -->
<path data-depth-material="bed-wardrobe" d="M38 221Q35 177 78 174Q130 160 184 174Q225 179 223 221L219 419Q218 444 194 448Q130 457 66 448Q40 444 40 419Z" fill="#b1c8d9"/><path d="M130 180Q125 310 130 443M51 214Q50 190 76 188L112 186Q119 187 119 205V422Q119 433 104 433L66 430Q51 430 51 415ZM141 205Q140 187 150 186L185 189Q209 192 209 216V415Q209 431 194 431L157 433Q142 433 142 420Z" fill="none" stroke-width="2"/>
${s.wardrobe==='round'?'<circle cx="111" cy="312" r="6" fill="#f1cd75"/><circle cx="149" cy="312" r="6" fill="#f1cd75"/>':'<path d="M111 300V325M149 300V325" fill="none"/>'}<path d="M52 445V457M208 445V457" fill="none"/>
<path d="M43 188Q130 145 217 188" fill="none"/>
<g stroke="none"><path d="M44 219Q41 182 79 180Q130 167 183 180Q210 184 216 205Q200 186 180 187Q130 175 80 187Q54 190 54 220V416L45 423Z" fill="#fff9e9" opacity=".32"/>
<path d="M210 209Q219 228 216 264L213 417Q213 437 194 441Q132 450 67 442L64 432Q132 440 191 431Q203 428 202 414Z" fill="#365650" opacity=".17"/></g>
<path d="M115 205V416M205 217V413M68 428L105 431M156 430L192 428" fill="none" stroke="#365650" stroke-width="2" opacity=".17"/>
<g transform="translate(0 ${s.botanical==='lowered'?28:0})">
 <rect x="285" y="50" width="84" height="104" rx="10" fill="#fff9e9"/>
 <path d="M327 137V73M327 108Q300 109 303 91Q324 89 327 108M327 92Q350 96 352 77Q332 77 327 92" fill="#9bc7b1" stroke-width="2"/>
 <path d="M299 56H355Q363 56 363 65V139Q363 148 354 148H300Q291 148 291 139V65Q291 56 299 56ZM294 49L327 30L359 49M307 96l18 9M348 82l-18 8" fill="none" stroke-width="1.5"/>
</g>
<rect x="427" y="50" width="84" height="104" rx="10" fill="#fff9e9"/>
${s.rightBotanical==='cactus'?'<path d="M465 136V88Q465 78 473 78Q481 78 481 88V136M465 114Q448 114 448 99V91Q448 84 455 84Q462 84 462 91V100H465M481 103Q492 103 492 92V86" fill="#9bc7b1" stroke-width="3"/>':'<path d="M469 137V73M469 115Q444 115 445 97Q467 97 469 115M469 92Q493 94 493 78Q474 76 469 92" fill="#9bc7b1" stroke-width="2"/>'}
${s.wardrobeBadge?'<path d="M85 345L102 365L85 385L68 365Z" fill="#f1cd75" stroke-width="3"/>':''}
<!-- Hanging moon mobile. -->
<path d="M178 25V62M129 64H227M135 65V100M178 64V119M220 64V96" fill="none" stroke-width="2"/>
<path d="M143 100A22 22 0 1 0 150 138A22 22 0 0 1 143 100" fill="#f1cd75"/>
<path d="M178 120L183 132L197 133L186 142L190 155L178 148L167 155L170 142L160 133L174 132Z" fill="#f1cd75"/>
${s.stars==='extra'?'<path d="M220 96L225 108L239 109L228 118L232 131L220 124L208 131L212 118L201 109L215 108Z" fill="#f1cd75"/>':'<circle cx="220" cy="112" r="12" fill="#d7a0b2"/>'}
<!-- Bed, pillows, quilt and curved headboard. -->
<path data-depth-material="back" d="M260 308Q254 267 261 235Q267 199 306 197Q400 177 499 197Q538 199 546 235Q553 269 544 309Z" fill="#9bc7b1"/><path d="M277 284V244Q277 208 311 208H494Q528 208 528 244V284" fill="none" stroke-width="2"/>
<g stroke="none"><path d="M265 274V239Q270 204 307 202Q402 183 498 202Q530 205 539 237Q520 214 495 212Q399 194 309 213Q280 216 277 244V280Z" fill="#fff9e9" opacity=".29"/>
<path d="M529 238Q544 263 537 299H280V291H524Z" fill="#365650" opacity=".15"/></g>
${s.headboard==='tufted'?'<g fill="#365650" stroke-width="2"><circle cx="350" cy="215" r="5"/><circle cx="400" cy="211" r="5"/><circle cx="450" cy="215" r="5"/><path d="M345 210L355 220M395 206L405 216M445 210L455 220"/></g>':''}
<path d="M272 292H531L563 431H241Z" fill="#fff9e9"/>
<path data-depth-material="pillow-linen" d="M293 250Q284 240 307 237Q339 230 372 239Q388 243 382 258L377 287Q377 301 361 295Q331 287 300 298Q282 302 287 286Z" fill="#fff9e9"/>
<path data-depth-material="pillow-rose" d="M404 250Q392 240 414 237Q454 229 487 239Q503 240 502 256L508 285Q515 301 495 297Q450 287 419 298Q400 303 405 286Z" fill="#d7a0b2"/>
<g stroke="none"><path d="M289 282Q331 276 378 283L377 287Q377 301 361 295Q331 287 300 298Q282 302 287 286Z" fill="#365650" opacity=".12"/>
<path d="M407 282Q451 277 508 284Q515 301 495 297Q450 287 419 298Q400 303 405 286Z" fill="#365650" opacity=".12"/></g>
<path d="M300 245Q334 235 370 245M415 245Q453 235 487 246" fill="none" stroke="#fff9e9" stroke-width="2"/>
<path d="M297 250Q332 239 374 248L370 283Q331 278 296 288Z" fill="none" stroke="#365650" stroke-width="1.1" stroke-dasharray="3 4" opacity=".48"/>
${s.pillow==='striped'?'<path d="M411 249L416 290M430 245L434 288M449 245L452 289M468 245L471 290M487 250L490 292" stroke="#956e54" stroke-width="5"/>':'<path d="M415 253Q449 247 485 253M415 283Q452 279 491 284" fill="none" stroke-width="1"/>'}
<path data-depth-material="bed-quilt" d="M266 308Q400 293 539 308Q541 350 557 388Q568 411 558 424Q549 436 531 428Q515 441 498 433Q482 445 464 437Q444 447 424 440Q401 450 380 441Q357 449 338 439Q316 446 298 436Q277 443 265 430Q235 442 244 413Q257 366 266 308Z" fill="#b1a5cf"/>
${s.blanket==='diamonds'?'<path d="M295 341L318 323L341 341L318 359ZM372 341L395 323L418 341L395 359ZM449 341L472 323L495 341L472 359ZM330 390L353 372L376 390L353 408ZM410 390L433 372L456 390L433 408ZM490 390L513 372L536 390L513 408Z" fill="#f1cd75" stroke-width="2"/>':'<path d="M273 335Q401 323 532 335M264 366Q403 353 544 366M257 398Q400 384 551 398" fill="none" stroke="#fff9e9" stroke-width="3"/>'}
<g stroke="none"><path d="M269 309Q400 297 536 309L537 320Q401 307 267 320Z" fill="#fff9e9" opacity=".25"/>
<path d="M528 322Q537 358 549 390Q560 415 549 425L531 428Q540 416 534 392Q526 358 521 331Z" fill="#365650" opacity=".13"/>
<path d="M248 415Q262 426 280 425Q404 442 543 423L531 428Q515 441 498 433Q482 445 464 437Q444 447 424 440Q401 450 380 441Q357 449 338 439Q316 446 298 436Q277 443 265 430Q242 440 244 425Z" fill="#365650" opacity=".12"/></g>
<path d="M276 321L271 342M526 327L532 349M260 398L255 414M541 400L547 415" fill="none" stroke="#365650" stroke-width="1.3" opacity=".35"/>
<path d="M241 428Q398 452 561 428Q574 445 557 452Q400 474 247 452Q232 447 241 428ZM257 454Q249 464 257 472M547 454Q555 464 547 472" fill="#b99070"/>
<path d="M244 443Q400 464 560 442L557 452Q400 474 247 452Z" fill="#365650" stroke="none" opacity=".15"/>
<path d="M251 437Q400 458 552 437" fill="none" stroke="#fff9e9" stroke-width="1.7"/>
<!-- Bedside table, books and table lamp. -->
<path d="M613 350Q667 343 723 350Q737 353 728 365Q667 372 610 365Q600 357 613 350ZM619 368Q610 405 617 439M716 368Q725 405 718 439M617 406Q667 415 718 406" fill="#b99070"/>
<path d="M611 359Q668 368 730 358L728 365Q667 373 610 365Z" fill="#365650" stroke="none" opacity=".18"/>
<path d="M618 352Q667 347 717 352M621 374L617 400" fill="none" stroke="#fff9e9" stroke-width="1.6"/>
<g transform="translate(-13 13)"><rect x="621" y="324" width="70" height="13" rx="2" fill="#88a3b5"/><path d="M627 328H686" fill="none" stroke="#fff9e9" stroke-width="2"/>
${s.nightBook===2?'<rect x="628" y="308" width="70" height="13" rx="2" fill="#f1cd75"/><path d="M634 313H692" fill="none" stroke-width="1"/>':''}</g>
${s.bedLamp?`<g transform="translate(703 350)">
<path d="M0 -58V-8M-17 -2Q0 -13 17 -2Z" fill="#b99070"/>
<path d="M-15 -103Q0 -109 15 -103L25 -65Q0 -56 -25 -65Z" fill="#d7a0b2"/>
<path d="M9 -104L15 -103L25 -65L14 -62L6 -103Z" fill="#365650" stroke="none" opacity=".18"/>
<path d="M-11 -101L-19 -68" fill="none" stroke="#fff9e9" stroke-width="2"/>
<path d="M-9 -100L-14 -68M0 -101V-66M9 -100L14 -68M-21 -68Q0 -62 21 -68" fill="none" stroke-width="1.5"/>
</g>`:''}
<!-- Bedroom window with draped curtains. -->
<rect x="590" y="53" width="150" height="139" rx="18" fill="#365650" opacity=".13" stroke="none"/>
<rect x="586" y="48" width="150" height="139" rx="18" fill="#88a3b5"/><path d="M661 49V186M587 118H735" fill="none"/>
<path d="M600 51A20 20 0 1 0 620 82A21 21 0 0 1 600 51" fill="#fff9e9" stroke-width="1"/>
<path d="M574 40H609Q618 103 581 145V199H570ZM745 40H710Q700 103 739 145V199H750Z" fill="#d7a0b2"/>
${s.windowStars?'<path d="M684 69L688 80L699 84L688 88L684 99L680 88L669 84L680 80ZM703 102L706 109L713 112L706 115L703 122L700 115L693 112L700 109Z" fill="#f1cd75" stroke-width="1.5"/>':''}
${s.drapeDots?'<g fill="#365650" stroke="none"><circle cx="583" cy="59" r="3"/><circle cx="591" cy="77" r="3"/><circle cx="584" cy="94" r="3"/><circle cx="590" cy="112" r="3"/><circle cx="580" cy="130" r="3"/></g>':''}
<path d="M577 49Q589 104 576 135M744 49Q733 104 746 136" fill="none" stroke="#fff9e9" stroke-width="2" opacity=".6"/>
<path d="M603 52Q608 101 582 142M715 52Q710 101 738 142" fill="none" stroke="#365650" opacity=".18" stroke-width="3"/>
<path d="M577 145H591M731 145H745" fill="none" stroke-width="2"/>
`}
<!-- Ink texture and small floorboard marks. -->
<g stroke-width="1" fill="none"><path d="M60 463l24 -2M69 468l12 -1M700 481l25 2M712 486l13 1M263 29l3 -2M269 29l2 1M774 219l-3 2M770 224l-2 1"/></g>
</g></svg>`;
}

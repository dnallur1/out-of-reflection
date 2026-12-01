// Contact points belong only to the pots drawn on the greenhouse floor.
const greenhousePlantContacts=[[76,500,20],[137,509,17],[231,508,23],[311,503,19],[398,510,23],[665,509,20],[730,501,23],[737,447,25]];
// All depth is drawn in SVG. Geometry and puzzle hit areas remain unchanged.
export function shadeRoom(svg,scene){
 const roomLight={
  living:{wall:['#f5f0e6','#ddd6c7'],floor:['#c9ab85','#a98761']},
  kitchen:{wall:['#f3efe3','#dcd9c8'],floor:['#cbb28e','#a88b68']},
  bedroom:{wall:['#e9e4e5','#d0c7ca'],floor:['#c8ad8d','#a88b6a']},
  study:{wall:['#e7e5df','#cbcfc5'],floor:['#b69a79','#8f7357']},
  greenhouse:{wall:['#e3eee5','#b9cfc1'],floor:['#c7b18c','#a69270']},
  attic:{wall:['#ece0d0','#d3c0a7'],floor:['#bca17d','#98764f']},
  garage:{wall:['#e2e6e1','#bdc6c0'],floor:['#bfc3bf','#939c98']}
 };
 const gradients={
  wall:['#f5f0e6','#ddd6c7'],floor:['#c9ab85','#a98761'],
  sofa:['#94a592','#627760'],back:['#b5c1a9','#8fA28a'],
  seat:['#a3b49a','#7f9478'],arm:['#91a184','#607657'],
  wood:['#c9a77c','#926743'],table:['#dcc19b','#b68d60'],
  ceramic:['#e2e8df','#7f9692'],pot:['#dfb28a','#b87e58'],
  rose:['#cfa998','#ac7e72'],linen:['#e6d6af','#c3aa7d'],
  shade:['#e1c7b6','#b58e7c'],leaf:['#91a574','#536c42'],sky:['#bad6dc','#e3ece5'],
  metal:['#d3dcd8','#84938d'],steel:['#aab5b3','#687a78'],
  blue:['#aebec2','#778e99'],mauve:['#bbb0bb','#8d808e'],
  panel:['#c6d1bc','#8eaa8c'],rosewood:['#c6a49b','#986e68'],
  ...roomLight[scene]

 };
 const pillowDefs='<radialGradient id="depth-pillow-rose" cx=".36" cy=".3" r=".8"><stop stop-color="#ead3c9"/><stop offset=".5" stop-color="#cba396"/><stop offset="1" stop-color="#92665f"/></radialGradient><radialGradient id="depth-pillow-linen" cx=".36" cy=".3" r=".8"><stop stop-color="#fff5da"/><stop offset=".5" stop-color="#e1cba0"/><stop offset="1" stop-color="#b09569"/></radialGradient>';
 const bedroomDefs='<radialGradient id="depth-bed-quilt" cx=".38" cy=".22" r=".95"><stop stop-color="#d6ced9"/><stop offset=".5" stop-color="#b8acbd"/><stop offset="1" stop-color="#8d808e"/></radialGradient><radialGradient id="depth-bed-wardrobe" cx=".28" cy=".2" r="1"><stop stop-color="#c8d5d5"/><stop offset=".55" stop-color="#a1b3b9"/><stop offset="1" stop-color="#778e99"/></radialGradient>';
 // Use the living room's upper-left light and soft rounded material treatment
 // throughout the other rooms, without changing any object silhouettes.
 const roundedMaterials=new Set(['ceramic','pot','rose','linen','shade','leaf','blue','mauve','panel','rosewood','back','sofa','seat','arm']);
 const midpoint=(a,b)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*.62+parseInt(b.slice(i,i+2),16)*.38).toString(16).padStart(2,'0')).join('');
 const materialDefs=Object.entries(gradients).map(([name,[light,dark]])=>{
  if(scene==='greenhouse'&&name==='leaf')return `<linearGradient id="depth-leaf" x1="0" y1="0" x2="1" y2=".65"><stop stop-color="#b7c69a"/><stop offset=".43" stop-color="#91a574"/><stop offset=".5" stop-color="#7f9564"/><stop offset=".56" stop-color="#a2b583"/><stop offset="1" stop-color="#536c42"/></linearGradient>`;
  if(scene==='greenhouse'&&['pot','rosewood'].includes(name))return `<linearGradient id="depth-${name}" x1="0" y1="0" x2="1" y2="0"><stop stop-color="${midpoint(light,dark)}"/><stop offset=".3" stop-color="${light}"/><stop offset=".52" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`;

  if(scene!=='living'&&roundedMaterials.has(name))return `<radialGradient id="depth-${name}" cx=".32" cy=".24" r=".92"><stop stop-color="${light}"/><stop offset=".52" stop-color="${midpoint(light,dark)}"/><stop offset="1" stop-color="${dark}"/></radialGradient>`;
  const edge=(scene!=='living'&&!['wall','floor','sky'].includes(name))?`<stop offset=".38" stop-color="${light}"/><stop offset=".72" stop-color="${midpoint(light,dark)}"/>`:'';
  return `<linearGradient id="depth-${name}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/>${edge}<stop offset="1" stop-color="${dark}"/></linearGradient>`;
 }).join('');
 const carDefs='<linearGradient id="depth-car-paint" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="#c8d9dc"/><stop offset=".37" stop-color="#a8c1c8"/><stop offset=".55" stop-color="#8daab5"/><stop offset=".72" stop-color="#a2bbc2"/><stop offset="1" stop-color="#617e8c"/></linearGradient><linearGradient id="depth-car-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eef3ec"/><stop offset=".45" stop-color="#c6d8d6"/><stop offset="1" stop-color="#839eaa"/></linearGradient><radialGradient id="depth-car-rubber" cx=".32" cy=".25" r=".85"><stop stop-color="#b0b6b2"/><stop offset=".55" stop-color="#828e8a"/><stop offset="1" stop-color="#4e5f5c"/></radialGradient><radialGradient id="depth-car-rim" cx=".35" cy=".28" r=".8"><stop stop-color="#fffdf2"/><stop offset=".55" stop-color="#e6e9df"/><stop offset="1" stop-color="#a3b0aa"/></radialGradient>';
 const clothDefs='<linearGradient id="depth-oven-cloth" x1="0" y1="0" x2="1" y2=".08"><stop stop-color="#e1dbc9"/><stop offset=".18" stop-color="#fffaf0"/><stop offset=".33" stop-color="#e8e1d0"/><stop offset=".48" stop-color="#fffdf3"/><stop offset=".65" stop-color="#ded6c4"/><stop offset=".81" stop-color="#f8f3e6"/><stop offset="1" stop-color="#c9bfab"/></linearGradient>';
 const cupDefs='<linearGradient id="depth-cup-cream" x1="0" y1="0" x2="1" y2=".1"><stop stop-color="#ddd4bf"/><stop offset=".32" stop-color="#fffdf0"/><stop offset=".6" stop-color="#f5efdc"/><stop offset="1" stop-color="#b9ac93"/></linearGradient>';
 const cabinetDefs='<linearGradient id="depth-cabinet-inset" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#91a98e"/><stop offset=".2" stop-color="#aabb9f"/><stop offset=".8" stop-color="#b9c8aa"/><stop offset="1" stop-color="#a5b69b"/></linearGradient>';
 const tileDefs='<linearGradient id="depth-tile-glaze" x1="0" y1="0" x2=".65" y2="1"><stop stop-color="#e7efe4"/><stop offset=".45" stop-color="#d3e2d7"/><stop offset="1" stop-color="#b5cabe"/></linearGradient>';
 const defs=pillowDefs+bedroomDefs+materialDefs+carDefs+clothDefs+cupDefs+cabinetDefs+tileDefs;

 const fills={'#eaa2ba':'pillow-rose','#ffe18b':'pillow-linen',
  '#fff1cf':'wall','#e2bc86':'floor','#79b99b':'sofa','#96d0ad':'back',
  '#80c5a2':'seat','#5da98c':'arm','#b9966d':'wood','#bc9972':'wood',
  '#cc9969':'table','#b2d2d7':'ceramic','#e7b580':'pot',
  '#9bc7b1':'panel','#b7d2bf':'back','#c5d9d5':'metal','#9ebdc0':'steel',
  '#7fa6aa':'steel','#8b9290':'steel','#b1c8d9':'blue','#88a3b5':'blue','#88b7c2':'blue',
  '#d7a0b2':'rose','#c78b89':'rosewood','#b1a5cf':'mauve','#9b8bbc':'mauve',
  '#c69c78':'wood','#b99070':'wood','#dfbf94':'table','#d8bd8d':'linen',
  '#e7bd78':'linen','#f1cd75':'linen','#f7d772':'linen',
  '#84b49b':'leaf','#a7c778':'leaf','#9eb780':'leaf','#7cab90':'leaf',
  '#df9b80':'pot','#e39a7d':'pot','#b78363':'wood',
  '#b5d7c7':'panel','#cbe9e5':'metal','#8ebb9c':'back','#73a788':'arm',
  '#a2ccb3':'seat','#83b59a':'sofa','#f3d78f':'linen','#e6cb80':'linen',
  '#eaa1b9':'rose','#ffe08a':'linen','#df94b9':'shade','#8dc67f':'leaf','#8ed9e3':'sky'
 };
 svg=svg.replace(/(<rect width="800" height="520" fill=")[^"]+("\/?>)/, '$1url(#depth-wall)$2');
 svg=svg.replace(/(<path d="M0 (?:389|396|412)[^"]*" fill=")[^"]+(")/, '$1url(#depth-floor)$2');
 svg=svg.replace(/<(path|circle) data-depth-material="([a-z-]+)"([^>]*?)fill="#[0-9a-fA-F]{6}"/g,(_,tag,material,attributes)=>`<${tag} data-depth-material="${material}"${attributes}fill="url(#depth-${material})"`);
 svg=svg.replace(/fill="(#[0-9a-fA-F]{6})"/g,(attribute,colour)=>fills[colour]?`fill="url(#depth-${fills[colour]})"`:attribute);
 const palette={'#cbe9e5':'#d2e0da','#8ebb9c':'#a5b49d','#73a788':'#7d967d','#a2ccb3':'#9cb198','#365650':'#4e5148','#90684c':'#795b43','#956e54':'#80654c','#c79569':'#aa8968','#f8e29d':'#ddd0ae','#ddc47c':'#b6a586','#e6cb80':'#c6b698','#df9b80':'#b99077','#83b59a':'#8c9d80','#ffd16a':'#d8b96a','#ffe27b':'#ebd698','#e792b0':'#cda09c','#a96280':'#9e7472','#91bd7b':'#80976c','#668e61':'#627854'};
 svg=svg.replace(/#[0-9a-fA-F]{6}/g,colour=>palette[colour]??colour);
 if(scene==='greenhouse'){
  const plantShadows=`<g data-floor-plant-shadows="true" fill="#353c31" opacity=".16" stroke="none" aria-hidden="true">${greenhousePlantContacts.map(([x,y,rx])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="3.5"/>`).join('')}</g>`;
  svg=svg.replace('</svg>',plantShadows+'</svg>');
 }
 const end=svg.indexOf('>');
 return svg.slice(0,end+1)+`<defs>${defs}</defs>`+svg.slice(end+1);
}

// Keep the original white line-art faces; shade only their outer edges.
export function castObjectShadows(svg){
 let definitions=0;
 const groups=[];
 svg=svg.replace(/<\/?(?:defs|pattern|g|path|rect|circle|ellipse|polygon|text)\b[^>]*>/g,tag=>{
  if(/^<\/(?:defs|pattern)\b/.test(tag)){definitions--;return tag;}
  if(/^<(?:defs|pattern)\b/.test(tag)){definitions++;return tag;}
  if(definitions)return tag;
  if(/^<\/g\b/.test(tag)){groups.pop();return tag;}
  const inherited=groups.at(-1)||false;
  const isGroup=/^<g\b/.test(tag);
  const filled=/\bfill="(?!none|transparent)[^"]+"/.test(tag);
  const backdrop=/width="800"/.test(tag)||/\bd="M0 (?:31|41|175|205|252|309|353|360|389|396|412)/.test(tag);
  const decorative=/\bopacity=/.test(tag)||/aria-hidden="true"/.test(tag);
  const shade=filled&&!inherited&&!backdrop&&!decorative;
  if(isGroup)groups.push(inherited||shade||/data-flat-mat="true"/.test(tag));
  return shade?tag.replace(/\s*\/?>$/,ending=>` filter="url(#object-shadow)"${ending}`):tag;
 });
 const defs='<defs><filter id="object-shadow" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feDropShadow dx="1.6" dy="2.4" stdDeviation="1" flood-color="#242424" flood-opacity=".18"/></filter></defs>';
 const end=svg.indexOf('>');
 return svg.slice(0,end+1)+defs+svg.slice(end+1);
}

export function lineArtDepth(svg,scene,s){
 const defs='<defs><linearGradient id="mono-edge" x1="0" y1="0" x2="1" y2=".35"><stop stop-color="#ffffff"/><stop offset=".7" stop-color="#ffffff"/><stop offset="1" stop-color="#e5e5e5"/></linearGradient></defs>';
 svg=svg.replace(/fill="#ffffff"/g,'fill="url(#mono-edge)"');
 // Walls and the floor stay plain white, preserving the earlier overall appearance.
 svg=svg.replace(/(<rect width="800" height="520" fill=")[^"]+(")/,'$1#ffffff$2');
 svg=svg.replace(/(<path d="M0 (?:360|389|396|412)[^"]*" fill=")[^"]+(")/,'$1#ffffff$2');
 svg=svg.replace(/(<g data-flat-mat="true"[\s\S]*?<\/g>)/g,group=>group.replace(/fill="url\(#mono-edge\)"/g,'fill="#ffffff"'));
 const contacts={
  living:[[225,422,17],[580,422,17],[306,474,17],[480,474,17],[64,426,13],[201,426,13],...(s.lamp?[[700,446,30]]:[])],
  kitchen:[[160,447,115],[620,447,116]],
  bedroom:[[267,448,24],[530,448,24],[668,438,52]],
  study:[[216,452,21],[547,452,21],[626,452,22],[735,452,22]],
  greenhouse:[[44,452,17],[187,452,17],[258,453,16],[524,453,16],...greenhousePlantContacts],
  attic:[[61,458,19],[214,458,19],[290,452,19],[548,452,19]],
  garage:[[319,413,27],[531,413,27],[95,403,38],[410,516,55]]
 };
 const shadows=`<g fill="#000000" opacity=".09" stroke="none" aria-hidden="true">${(contacts[scene]||[]).map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="3"/>`).join('')}</g>`;
 const end=svg.indexOf('>');
 return (svg.slice(0,end+1)+defs+svg.slice(end+1)).replace('</svg>',shadows+'</svg>');
}

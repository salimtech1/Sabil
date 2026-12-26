// Original vector illustrations specifically made for Sabil.
// Generic, faceless adult figures in modest clothing. Not depictions of religious figures.
// The diagram accompanies a cited beginner guide; it does not prescribe legal-school details.
const palette={ink:'#25394c',shadow:'#49677d',cloth:'#91a8b8',clothLight:'#c1d0d7',trouser:'#6c879b',skin:'#d6b29a',skinShade:'#b79179',water:'#4f91c6',waterPale:'#c6e8f2',mat:'#d9e7e5',matBorder:'#91ada9',accent:'#294cbe'};
const P=palette;
const path=(d,fill,stroke=P.ink,w=2.4)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const line=(d,stroke=P.shadow,w=1.8,extra='')=>'<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+extra+'/>';
const ellipse=(cx,cy,rx,ry,fill,stroke='none',w=2)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';

const drop=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+path('M0 -13C-4 -6 -8 -1 -8 4a8 8 0 0 0 16 0C8 -1 4 -6 0 -13Z',P.waterPale,P.water,1.7)+line('M-3 3q-1 4 3 6','#fff',1.7)+'</g>';
const annotation=(label,x,y,d)=>line(d,'#8ea4b5',1.5,'stroke-dasharray="4 4"')+'<text x="'+x+'" y="'+y+'" font-size="12" font-family="DM,Arial,sans-serif" fill="#536779">'+label+'</text>';
const mat=()=>path('M42 228H338L360 256H20Z',P.mat,P.matBorder,1.5)+path('M51 233H329L345 250H35Z','none','#a8c0bb',1.4)+line('M66 237h248M56 246h268','#b5cac6',1)+ellipse(188,244,110,7,'#a0bcb5');
const svg=(label,content)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 282" role="img" aria-label="'+label+'" focusable="false"><title>'+label+'</title>'+content+'</svg>';
const prayer={
 prepare:()=>svg('Prayer mat in a clean space',path('M78 46H302L318 240H62Z','#dbe8e5','#486d72',2.7)+path('M92 62H288L300 224H80Z','none','#779f9d',2.4)+path('M128 189V112Q128 85 190 72Q252 85 252 112V189Z','none','#779f9d',2)+path('M153 182V130Q153 111 190 101Q227 111 227 130V182Z','none','#9eb8b3',1.6)+line('M78 38V46m37-8v8m37-8v8m38-8v8m38-8v8m37-8v8m37-8v8M72 240v9m35-9v9m40-9v9m43-9v9m43-9v9m40-9v9m35-9v9','#779f9d',2)),
 stand:(relaxed=false)=>svg(relaxed?'Side view of a person standing upright after bowing':'Side view of a person standing upright in prayer with hands held in front',mat()+
   // Feet and legs, layered from rear to near.
   path('M179 150Q173 167 176 188L178 229Q174 238 181 243H207Q213 242 212 237L200 232L201 184L208 150Z','#617e93')+
   path('M190 152Q188 171 192 193L194 230Q191 237 198 242H225Q232 242 230 237L216 231L215 195Q221 179 218 150Z',P.trouser)+
   line('M194 187l8 43M213 190l-2 39','#4c687e',1.8)+
   path('M180 62Q167 73 166 90L167 133 168 165Q189 175 220 165L219 131 219 102Q222 83 209 68L201 64Z',P.cloth)+
   path('M170 74Q162 85 165 114L171 126 180 120 183 87Z','#718da1')+
   path('M181 61L181 53L202 53L203 66Q193 72 181 61Z',P.skin)+
   path('M180 22Q194 9 209 20Q222 32 218 43L223 48Q221 52 214 52L215 60Q206 69 193 64L185 58Q175 53 175 40 177 28 180 22Z',P.skin)+
   path('M175 41Q167 25 181 16Q194 8 210 16L217 26Q196 23 178 34Z','#364a5d')+
   line('M184 34q9-3 12 3','#b79179',1.4)+
   (relaxed?path('M208 72Q221 75 222 91L221 128 224 154Q224 166 216 169L207 164 205 133 205 105Z',P.clothLight)+path('M211 161Q217 159 221 165L220 178Q218 182 212 178L209 169Z',P.skin):
    path('M210 71Q222 79 225 95L232 122Q233 133 222 136L202 129 203 117 218 120 210 97Z',P.clothLight)+
   path('M201 117Q195 116 190 123L194 129 204 132 211 126Z',P.skin)+
   path('M210 122q-5-6-12-4l-9 5 1 6 11 2 14-5Z',P.skin,P.ink,1.8))+
   line('M177 138q13 6 35 3M178 156q18 6 32 3','#688399',1.4)+
   annotation('Stand upright',238,83,'M233 88 219 86')),
 bow:()=>svg('Side view of the bowing position with a nearly horizontal back and hands on the knees', mat()+
   path('M151 126L160 184 157 229Q153 236 159 241H182Q190 242 188 236L176 229 180 182 184 133Z','#617e93')+
   path('M173 127Q179 157 184 181L180 230Q176 237 184 241H211Q219 241 216 236L202 230 207 181 202 132Z',P.trouser)+
   line('M183 161l10 19-2 42M165 172l5 52','#4c687e',1.6)+
   // Tunic drapes around the hip, back level.
   path('M150 119Q156 102 176 100L258 102Q276 104 281 122L268 140 222 137 201 142Q183 154 165 149L149 145Z',P.cloth)+
   path('M151 119Q167 109 191 111L250 112 268 125 261 136 211 134 185 144 156 143Z','#aabfc9','none')+
   line('M169 102Q201 101 248 103M168 143q22-7 32-5','#648298',1.7)+
   // Near and far arms hinge toward knees.
   path('M264 120Q271 131 261 142L224 170 199 185 191 176 216 153 241 122Z','#718da1')+
   path('M251 119Q254 133 244 145L218 164 195 185 183 177 205 156 229 123Z',P.clothLight)+
   path('M189 172q-7 1-11 7l1 7 7 2 11-5 4-6Z',P.skin)+
   path('M198 177l-8 1-6 7 4 5 10-3 7-6Z',P.skin,P.ink,1.8)+
   path('M269 104l12-2 8 13-12 13-11-8Z',P.skin)+
   // Head aligned with spine.
   path('M283 95Q299 87 312 99Q320 109 317 120L323 125 318 129 315 139Q307 149 293 145 280 141 277 127L277 112Z',P.skin)+
   path('M280 111Q274 104 285 95Q301 88 313 100L319 111Q300 104 282 120Z','#364a5d')+
   line('M202 94h58','#65869b',1.3,'stroke-dasharray="4 4"')+
   annotation('Back near level',198,79,'M243 86 243 101')+
   annotation('Hands at knees',223,198,'M218 194 204 182')),
 prostrate:()=>svg('Side view of prostration: head and hands on the mat with knees and toes supported',mat()+
   // Feet bent at toes, lower legs folded against the ground.
   path('M90 214Q96 207 103 210L125 226 152 218 165 231Q163 238 149 239L109 238 99 244H84Q77 243 80 237L91 230Z','#617e93')+
   path('M102 211Q109 209 118 218L146 227Q154 218 163 215L183 230Q185 240 170 241H119Q113 242 108 245H94Q88 244 91 238L103 231Z',P.trouser)+
   path('M159 151Q145 164 145 189L147 225Q157 242 177 238Q190 236 191 224L184 204 192 180 181 155Z',P.trouser)+
   line('M156 166q-5 20-2 42M170 223q7 7 17 7','#4d6a80',1.6)+
   // Upper body descends from hips with loose garment and flexible shoulder.
   path('M157 150Q176 142 194 152L241 183Q259 194 258 212L241 223Q221 218 205 201L177 181Q164 180 152 174Z',P.cloth)+
   path('M164 151Q188 145 208 159L241 188Q253 196 250 206L237 213 203 191 174 174Z','#aabfc9','none')+
   line('M170 153Q202 157 236 184M173 178q19 16 32 18','#648298',1.6)+
   // Neck and head, face-down with forehead/nose against the floor.
   path('M250 197l16 1 9 12-7 14-17-6Z',P.skin)+
   path('M264 193Q280 188 295 200Q308 210 306 221L306 232 299 238H285Q269 234 260 224Q254 215 257 206Z',P.skin)+
   path('M259 203Q269 189 284 194Q297 199 305 212L306 222Q291 211 263 215Z','#364a5d')+
   // Arms: elbow lifted, palms resting on mat beside head.
   path('M242 193Q248 191 254 201L237 219 278 231 278 240 236 235Q222 231 223 218L229 201Z','#718da1')+
   path('M249 198Q255 196 261 205L246 216 283 231 280 240 238 231Q230 228 234 219L242 204Z',P.clothLight)+
   path('M279 230Q288 229 296 235L300 240H280Z',P.skin)+
   line('M286 235h10','#b79179',1.3)+
   annotation('Forehead & hands',258,161,'M297 169 299 226')+
   annotation('Knees',118,187,'M146 192 158 228')+
   annotation('Toes',59,207,'M84 209 94 235')),
 sit:()=>svg('Side view of a person sitting upright on folded legs in prayer, with hands resting on the thighs',mat()+
   // Rear folded leg and foot.
   path('M157 172Q169 160 189 178L215 207Q229 220 210 230L193 237H139Q127 238 125 232L136 221 163 219 172 207 155 191Z','#607d92')+
   path('M174 169Q188 167 200 182L231 209Q243 223 228 234L207 241H155Q144 241 145 232L157 225 186 225 197 219 177 204Q167 191 174 169Z',P.trouser)+
   path('M137 222Q131 218 125 224L117 233Q116 239 124 240H151L154 231 147 225Z','#536d83')+
   path('M157 225l-9-1-11 9q-3 8 6 8h23l5-9Z','#71899b')+
   line('M193 215q9 8 25 9M158 234l27-1M182 185q14 15 19 25','#48667b',1.6)+
   // Tunic follows the natural torso/hips and garment folds.
   path('M172 75Q164 84 163 99L165 151Q164 167 171 184Q194 193 214 182L215 151 213 112Q217 88 201 77L194 73Z',P.cloth)+
   path('M169 95q5 18 6 48l-2 26q17 7 32 2l4-38-3-37Z','#acc0c9','none')+
   line('M175 148q12 6 30 3M174 177q15 4 29 1','#648298',1.6)+
   path('M176 69V59h20l5 16q-14 7-25-6Z',P.skin)+
   path('M175 26Q187 15 199 24Q211 33 208 45L214 50Q213 55 207 55L208 62Q200 73 186 69L175 61Q170 52 170 41Z',P.skin)+
   path('M170 45Q162 28 176 20Q190 12 204 24L211 35Q194 27 172 39Z','#364a5d')+
   // Arms relaxed and hands resting on upper thighs.
   path('M201 82Q212 84 216 98L213 142 233 196 226 205 198 159Q194 150 196 136L193 104Z','#718da1')+
   path('M197 85Q206 86 211 100L207 146 228 194 217 201 192 156Q188 146 190 126L187 101Z',P.clothLight)+
   path('M218 193q7-4 12 1l10 7-4 8-12-2-8-7Z',P.skin)+
   line('M228 201l8 5','#b79179',1.3)+
   annotation('Upright torso',226,106,'M228 111 209 125')+
   annotation('Hands on thighs',244,184,'M240 188 232 199'))
};
// Wudu drawings: intentionally focus on the area being washed or wiped.
const faucet=()=>path('M110 40h69q18 0 18 18v12h-25V60h-62Z','#d1dce4','#526b80',2.3)+path('M134 36V24h24v15M125 24h42v-8h-42Z','#c1d0d8','#526b80',2)+line('M183 75v34m-9-34v25m18-22v28',P.water,2.5)+drop(176,115,.65)+drop(192,125,.55);
const wudu={
 hands:()=>svg('Two hands being washed beneath flowing water',faucet()+
   // Left arm extends into the washing area, palm upward with articulated digits.
   path('M15 163L119 151 142 142 160 140 183 147 202 142Q213 137 217 144Q220 151 211 157L191 169 207 174Q216 177 214 184L208 188 177 181 194 192Q200 197 194 202L186 202 158 187 170 199Q176 206 169 211L161 209 139 190 117 190 15 203Z',P.skin)+
   path('M15 159l78-9 9 44-87 13Z',P.cloth)+line('M92 152l9 41','#526b80',1.8)+line('M124 165q14 10 32 8M157 150l19 11',P.skinShade,1.8)+
   // The other hand passes over the fingers.
   path('M365 125L279 117 248 120 219 130 202 131 186 140Q179 145 184 151L207 158 193 164Q187 169 192 174L206 175 226 166 247 162 276 158 365 168Z',P.skin)+
   path('M365 119l-76-7-9 50 85 10Z',P.clothLight)+line('M287 116l-6 43','#526b80',1.8)+line('M211 156q18 1 29-12M250 130q3 10 13 16',P.skinShade,1.5)+drop(157,125,.70)+drop(221,110,.58)+drop(237,186,.55)+drop(171,224,.6)+line('M70 231h240','#a2bcc9',2.5)),
 mouth:()=>svg('A cupped hand bringing water to the mouth and nose', 
   path('M142 232Q98 206 113 152L114 86Q113 49 139 32 172 9 207 33 237 53 234 88L248 108Q251 114 237 117L240 130 233 141 230 156Q216 169 190 157L190 180Q222 192 233 228Z',P.skin)+
   path('M114 123Q99 87 113 57Q129 21 169 17Q208 17 226 43L234 62Q193 43 140 69L121 110Z','#536879')+
   path('M95 238Q105 200 142 183Q165 195 190 174L212 187Q242 200 252 240Z',P.cloth)+
   // Hand with a little water is raised near lips.
   path('M330 247L288 198 257 157Q250 151 242 150L221 149 211 140Q208 135 211 132L217 133 231 141 255 139 273 147 292 174 356 231Z',P.skin)+
   path('M330 247l-38-40 22-22 52 49Z',P.clothLight)+
   line('M224 139q16-8 32 3',P.water,2.8)+drop(240,128,.46)+drop(260,125,.6)+drop(274,141,.45)+
   line('M227 106l9 11M229 136l6-1',P.skinShade,1.8)+annotation('Rinse gently',268,82,'M279 88 263 130')),
 face:()=>svg('Wet hands washing the face', 
   path('M106 250Q109 210 156 193L158 174 221 174 222 193Q267 204 274 250Z',P.cloth)+
   path('M158 171v26q34 19 64 0v-27Z',P.skin)+
   path('M132 84Q133 38 190 35Q247 38 249 85L244 135Q233 176 190 184Q148 176 136 135Z',P.skin)+
   path('M132 78Q130 40 162 28Q196 13 228 35 251 51 249 84L240 88Q230 55 190 56Q150 56 140 88Z','#536879')+
   path('M58 246L90 180 124 152 121 123Q119 116 126 113L134 114 145 139 150 115Q151 107 159 107L165 114 164 143 170 123Q172 115 179 119L182 127 176 162 150 184 126 250Z',P.skin)+
   path('M58 246 88 185 128 201 116 250Z',P.clothLight)+
   path('M322 246L291 180 255 151 259 123Q261 116 254 113L246 114 235 139 230 115Q229 107 221 107L215 114 216 143 210 123Q208 115 201 119L198 127 204 162 230 184 254 250Z',P.skin)+
   path('M322 246 292 185 252 201 264 250Z',P.clothLight)+
   line('M163 91q25-9 53 0','#c4967c',1.5)+drop(141,77,.5)+drop(239,78,.48)+drop(188,145,.65)+drop(168,176,.41)+drop(218,170,.48)+drop(130,196,.55)+drop(249,195,.56)),
 arms:()=>svg('A person at a washbasin washing one forearm, including the elbow',
   // A complete head-and-shoulders view gives both arms a clear origin.
   path('M107 218Q101 190 105 143L109 111Q114 88 148 79L162 69H210L226 80Q255 89 262 115L264 218Z',P.cloth)+
   path('M162 66V80Q186 96 210 80V66Z',P.skin)+
   path('M155 42Q156 17 186 16Q215 16 218 43L215 61Q209 77 186 78Q164 77 158 61Z',P.skin)+
   path('M155 45Q148 25 164 15Q184 5 206 16Q220 25 218 45L210 39Q187 28 161 43Z','#364a5d')+
   path('M152 81Q167 91 185 94Q205 93 221 81','none','#526b80',1.8)+
   line('M185 97V126M137 104q-8 36-5 73M231 119q8 30 3 63','#658197',1.5)+
   // Washed arm: rolled sleeve on the upper arm, visible rounded elbow,
   // extended forearm and a relaxed hand. No detached sleeve ends.
   path('M117 94Q100 101 94 124L84 147Q78 159 86 167 94 175 105 172L130 163 164 153 181 146 192 150 205 147 220 144Q226 141 223 137L217 136 204 139 221 131Q226 127 221 124L215 125 201 131 216 120Q220 115 215 112L210 114 193 126 200 117Q202 111 197 109L192 112 181 126 168 131 164 131 113 137 125 113Z',P.skin)+
   path('M117 94Q99 96 92 116L86 133Q96 142 111 141L125 117Q134 103 117 94Z',P.clothLight)+
   path('M87 127Q96 136 114 135L111 142Q98 146 85 136Z','#718da1')+
   line('M104 145q-9 10-6 18M177 131q10 7 17 7M199 135l9-4',P.skinShade,1.4)+
   // Other shoulder, elbow and forearm bend naturally across the body.
   path('M247 93Q263 100 268 122L278 170Q281 185 272 191 264 198 253 192L210 176 168 158 153 155 139 160 125 163Q119 164 116 160Q114 156 120 153L137 146 119 147Q113 146 113 141Q115 137 121 137L142 136 134 131Q129 128 131 124Q133 120 139 123L154 129 166 137 211 151 251 163 239 124Z',P.skin)+
   path('M246 93Q264 97 270 120L278 161Q269 167 249 166L235 127Q231 107 246 93Z',P.clothLight)+
   path('M247 158Q262 162 276 155L278 165Q266 172 250 169Z','#718da1')+
   line('M263 176q-3 7-10 9M148 135q10 5 17 13M151 145l-12 6',P.skinShade,1.4)+
   // Water drops and a restrained visual cue identify the exposed elbow.
   line('M105 141Q88 146 88 158 90 168 106 171',P.water,2.1,'stroke-dasharray="4 4"')+
   drop(105,181,.63)+drop(148,174,.50)+drop(181,183,.55)+drop(217,156,.45)+
   annotation('Include the elbow',20,72,'M89 79 95 137')+
   // The basin closes the scene at the bottom instead of abruptly cutting
   // floating limbs at the left and right edges.
   path('M65 209H316L326 224H54Z','#d6e0e6','#8ca3b3',1.7)+
   ellipse(190,222,96,10,'#b4cedc','#8ca3b3',1.5)+
   path('M54 224H326L301 247Q294 252 278 252H102Q86 252 79 246Z','#beced7','#8ca3b3',1.7)+
   line('M81 239Q190 249 299 239','#e7eff4',1.6)),
 head:()=>svg('Wet hands wiping the head', 
   path('M112 251Q112 207 151 188L156 164 210 164 216 189Q263 205 273 251Z',P.cloth)+
   path('M155 157v32q27 16 58-1v-29Z',P.skin)+
   path('M137 79Q142 42 178 33Q218 23 237 55L240 89 252 105Q252 111 241 113L240 141Q228 167 194 169L166 161Q142 145 138 116Z',P.skin)+
   path('M137 91Q121 66 142 42 165 22 193 27 229 28 241 62L243 83Q207 55 165 70L142 104Z','#536879')+
   // hands placed over the head, wiping, with raised forearms.
   path('M53 211L90 129 125 74 145 53 170 44 193 43Q203 43 201 50L191 56 176 60 164 70 148 86 143 112 117 169 93 236Z',P.skin)+
   path('M53 209l40-77 35 17-36 88Z',P.clothLight)+
   path('M320 192L280 114 252 61 236 43 210 38 189 40Q181 41 184 47L196 51 208 53 225 66 234 91 250 148 281 219Z',P.skin)+
   path('M320 190l-34-66-36 16 31 82Z',P.clothLight)+
   line('M151 32Q190 13 231 31',P.water,2,'stroke-dasharray="5 5"')+line('m224 24 9 8-12 2',P.water,2)+drop(152,22,.48)+drop(230,21,.51)),
 feet:()=>svg('A foot is washed up to and including the ankle', 
   path('M127 33l-6 96-9 49q-5 20 12 29l34 17 97 9q15 0 17-9 1-6-10-10l-55-16-26-20-10-51 1-94Z',P.skin)+
   // Folded trouser cuff above the ankle.
   path('M121 23h56l-1 103q-24 5-55-1Z',P.cloth)+line('M121 114q26 6 53 0','#526b80',2)+
   path('M36 222q12-17 35-18 22 2 40 15l23 16 23 2 42 6H42Z','#8fabba','none')+
   // Washing hand reaches the instep; shapes are illustrative, not digit-by-digit instruction.
   path('M338 143l-68-15-37 5-28 12-19 9q-8 5-2 12l10 2 24-8-15 12q-6 6 1 11l8-1 25-14 20-4 24 1 57 25Z',P.skin)+
   path('M338 138l-62-13-8 47 70 25Z',P.clothLight)+line('M276 127l-8 46','#526b80',1.8)+
   line('M128 169q24 11 47-1',P.water,2.1,'stroke-dasharray="4 4"')+
   drop(116,145,.55)+drop(176,153,.75)+drop(199,189,.5)+drop(227,210,.5)+drop(260,199,.46)+drop(177,234,.45)+
   annotation('Include the ankle',194,104,'M212 111 169 164')),
 check:()=>svg('Review the areas of wudu before prayer',path('M99 38h182v205H99Z','#fff','#526b80',2.4)+path('M151 27h78v24h-78Z',P.clothLight,'#526b80',2.4)+
   [72,111,150,189].map((y,i)=>path('M120 '+y+'l8 9 16-18','none','#477d71',3)+line('M154 '+(y+1)+'h102','#8ba0ae',2)+line('M154 '+(y+10)+'h'+(72-7*i),'#c3d0d7',1.6)).join('')
 )
};

const labels={salah:['Prayer mat','Standing upright','Bowing (ruku)','Standing upright','Prostration (sujud)','Seated pause','Standing upright','Final sitting'],wudu:['Washing hands','Mouth and nose','Washing face','Washing arms to elbows','Wiping the head','Washing feet to ankles','Review the steps']};
export function guideIllustration(guide,index){
 if(guide==='salah'){const pict=['prepare','stand','bow','stand','prostrate','sit','stand','sit'][index];return {svg:prayer[pict](index===3),caption:labels.salah[index]}}
 if(guide==='wudu'){const pict=['hands','mouth','face','arms','head','feet','check'][index];return {svg:wudu[pict](),caption:labels.wudu[index]}}
 return null;
}

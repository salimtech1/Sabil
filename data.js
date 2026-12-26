// Original concise educational summaries. All religious references are linked.
// Sabil v1 is not a fatwa service or a substitute for a qualified teacher.
export const sources={
  intention:["Sahih al-Bukhari 1","https://sunnah.com/bukhari:1"],
  pillars:["Sahih al-Bukhari 8","https://sunnah.com/bukhari:8"],
  faith:["Sahih Muslim 8a","https://sunnah.com/muslim:8a"],
  oneness:["Qur'an 112:1–4","https://quran.com/112"],
  mercy:["Qur'an 39:53–54","https://quran.com/39/53-54"],
  ease:["Qur'an 2:286","https://quran.com/2/286"],
  wudu:["Qur'an 5:6","https://quran.com/5/6"],
  wuduh:["Sahih al-Bukhari 159","https://sunnah.com/bukhari:159"],
  qibla:["Qur'an 2:144","https://quran.com/2/144"],
  pray:["Sahih al-Bukhari 631","https://sunnah.com/bukhari:631"],
  calm:["Sahih al-Bukhari 757","https://sunnah.com/bukhari:757"],
  fatiha:["Qur'an 1:1–7","https://quran.com/1"],
  fatihah:["Sahih al-Bukhari 756","https://sunnah.com/bukhari:756"],
  times:["Sahih Muslim 612a","https://sunnah.com/muslim:612a"],
  prayerguide:["Islamic Relief UK — How to pray salah","https://www.islamic-relief.org.uk/resources/knowledge-base/five-pillars-of-islam/salah/how-to-pray-salah/"],
  prayercounts:["Islamic Relief UK — Salah overview","https://www.islamic-relief.org.uk/resources/knowledge-base/five-pillars-of-islam/salah/"],
  learn:["Qur'an 20:114","https://quran.com/20/114"],
  listen:["Qur'an 7:204","https://quran.com/7/204"],
  dua:["Qur'an 2:186","https://quran.com/2/186"],
  world:["Qur'an 2:201","https://quran.com/2/201"],
  hearts:["Qur'an 3:8","https://quran.com/3/8"],
  dhikr:["Sahih Muslim 597a","https://sunnah.com/muslim:597a"],
  fast:["Qur'an 2:183–185","https://quran.com/2/183-185"],
  give:["Qur'an 9:60","https://quran.com/9/60"],
  hajj:["Qur'an 3:97","https://quran.com/3/97"],
  parents:["Qur'an 17:23–24","https://quran.com/17/23-24"],
  respect:["Qur'an 49:11–13","https://quran.com/49/11-13"],
  speech:["Qur'an 33:70","https://quran.com/33/70"],
  justice:["Qur'an 5:8","https://quran.com/5/8"],
  honesty:["Qur'an 83:1–3","https://quran.com/83/1-3"],
  patience:["Qur'an 2:153","https://quran.com/2/153"],
  knowledge:["Qur'an 16:43","https://quran.com/16/43"],
  community:["Qur'an 5:2","https://quran.com/5/2"],
  reflect:["Qur'an 59:18","https://quran.com/59/18"],
};
export const modules=[
  {title:"Begin with belief",tag:"Foundation",summary:"Know Allah, your intention and the meaning of Islam."},
  {title:"Prepare for worship",tag:"Purification",summary:"Understand wudu, prayer preparation and the daily prayers."},
  {title:"Learn salah",tag:"Prayer",summary:"Practice one movement at a time with a teacher."},
  {title:"Connect with the Qur’an",tag:"Remembrance",summary:"Read, listen, make dua and remember Allah."},
  {title:"Live with faith",tag:"Daily life",summary:"Fasting, charity, honesty, kindness and responsibility."},
  {title:"Keep going",tag:"Growth",summary:"Mercy, patience, community and a sustainable routine."}
];
const lesson=(title,read,practice,refs,guide=null)=>({title,read,practice,refs,guide});
export const lessons=[
lesson("Begin with a sincere intention","Islam begins with sincere faith, not with perfection. Your learning can be an act of worship when you seek Allah's pleasure. Take the time you need, and let knowledge guide your actions.","Pause for a moment. Ask Allah to increase you in useful knowledge. Choose a small study time you can keep.",["intention","learn"]),
lesson("Who is Allah?","Islam teaches tawhid: Allah alone is worthy of worship. He has no partner or equal. Surah Al-Ikhlas is a short chapter that introduces this foundational belief.","Read Surah Al-Ikhlas with its meaning through the reference. Write one question you want to ask a teacher.",["oneness"]),
lesson("The shahada","The testimony of faith affirms that none deserves worship except Allah and that Muhammad (peace be upon him) is His messenger. It is a declaration of belief, not merely a phrase to repeat. A person exploring Islam should learn its meaning and make a sincere decision without pressure.","Open the shahada guide, read the meaning, and speak with a trusted Muslim teacher if you want help learning it.",["pillars","faith"],"shahada"),
lesson("Five pillars of Islam","The five pillars are the testimony of faith, five daily prayers, zakat (obligatory charity when its conditions apply), fasting Ramadan, and Hajj for those able to undertake it.","Name the five pillars. Mark what you already know, and focus first on faith and learning the daily prayers.",["pillars"]),
lesson("Six articles of faith","Iman includes belief in Allah, His angels, revealed books, messengers, the Last Day, and divine decree. The Hadith of Jibril brings faith, worship and excellence together.","Read the Hadith of Jibril's explanation of iman. Review the six beliefs in your own words.",["faith"]),
lesson("Why we make wudu","Wudu is ritual purification before prayer when required. Water reaches the prescribed parts of the body. If you cannot safely use water, or have a special circumstance, ask about the alternatives in Islamic law.","Look through the wudu guide. Practice the movements using clean water without waste.",["wudu","wuduh"],"wudu"),
lesson("Practice wudu","The Qur'an identifies washing the face, arms to the elbows, wiping the head and washing feet to the ankles. The reported prophetic practice also includes beginning with the hands, rinsing the mouth and nose. Legal schools differ on certain details.","Use the illustrated sequence, then ask a trusted teacher to check your method.",["wudu","wuduh"],"wudu"),
lesson("Get ready for prayer","Salah is worship of Allah. Prepare with purification as required, suitable modest clothing, a clean place, intention for the prayer, and the qibla direction. If mobility or health affects how you pray, ask a qualified teacher.","Identify the qibla where you are and a clean place to pray. Ask a nearby mosque for its timetable.",["wudu","qibla","prayerguide"],"salah"),
lesson("Meet the five daily prayers","Fajr is before sunrise; Dhuhr follows midday; Asr is in the afternoon; Maghrib begins after sunset; Isha is at night. Follow a local reliable timetable, as calculation and some timing details differ.","Find today's five prayer times from a local mosque. Learn the names and order.",["times","prayercounts"],"salah"),
lesson("Make a practical plan","Learning to pray takes practice. Obligatory prayer does not become optional while learning; seek help promptly rather than waiting to know everything. A teacher can explain how to worship while you are still learning Arabic and the movements.","Ask someone trustworthy to demonstrate a prayer. Set a reminder for the next prayer using your local timetable.",["pray","prayerguide"],"salah"),
lesson("A rak'ah, one unit of prayer","A unit of prayer includes standing and recitation if able, bowing, standing upright again, two prostrations with a seated pause in between. Learn the order before worrying about small differences in hand positions.","Follow the salah guide once, slowly, outside the prayer as a learning exercise.",["calm","pray","prayerguide"],"salah"),
lesson("Starting salah","Set your intention in your heart. Face the qibla and begin with the takbir, Allahu akbar. Learn the standing recitation and how to move calmly through the prayer.","Practice the opening takbir and review the standing position with a teacher.",["intention","calm","prayerguide"],"salah"),
lesson("Learn Al-Fatiha","Al-Fatiha is central to the prayer. Learn its Arabic recitation gradually from a qualified reciter, along with the meaning. Transliteration can help you begin but is not a replacement for learning pronunciation.","Listen to the chapter on Quran.com. Repeat a short portion slowly and ask a teacher to listen.",["fatiha","fatihah"],"salah"),
lesson("Bow and prostrate calmly","Ruku is bowing. Sujud is prostration. Stand upright after bowing and pause between the two prostrations. The prophetic instruction emphasizes tranquility in each position; avoid rushing.","Review the diagrams and ask a teacher to check your posture. If movement is difficult, ask about accommodations.",["calm","prayerguide"],"salah"),
lesson("Complete a prayer","Fajr contains two obligatory rak'ahs, Dhuhr four, Asr four, Maghrib three and Isha four. After the appropriate number, sit for the final recitations and end with the salam. There are details to learn for a three- or four-rak'ah prayer.","Review the linked full prayer guide. Practice with a knowledgeable person, especially the seated recitations and ending.",["prayercounts","prayerguide"],"salah"),
lesson("Approach the Qur'an","The Qur'an is Islam's revealed scripture. Read a reliable translation for meaning and learn Arabic recitation with guidance. Do not worry about speed; understanding and consistent effort matter.","Read Al-Fatiha with its meaning. Use the linked Qur'an reader for the Arabic and audio.",["fatiha","learn"],"quran"),
lesson("Listen with attention","Listening carefully to recitation helps you become familiar with Arabic sounds. Choose a trustworthy reciter and avoid treating a transliteration as exact pronunciation.","Listen to Surah Al-Ikhlas twice, following the Arabic and translation if possible.",["listen","oneness"],"quran"),
lesson("Make dua","Dua is calling upon Allah. You can ask Him sincerely in your own language outside the ritual recitations of salah. Qur'anic duas are beautiful examples to learn and understand.","Use the dua collection to choose one supplication. Think about its meaning before repeating it.",["dua","world"],"duas"),
lesson("Remember Allah","Dhikr is remembrance of Allah. Learn SubhanAllah, Alhamdulillah and Allahu akbar, and what they express. Different authentic forms of remembrance are reported after prayer.","Say these phrases mindfully without treating an app counter as a measure of faith.",["dhikr"],"duas"),
lesson("Ask for knowledge","The Qur'an teaches a short supplication asking the Lord for increased knowledge. Study can be sincere worship, and questions are welcome. Seek reliable explanations rather than relying on anonymous claims.","Learn Rabbi zidni ilma. Write down one topic you want to understand better.",["learn","knowledge"],"duas"),
lesson("Prepare for Ramadan","Fasting Ramadan is a pillar of Islam for those to whom the obligation applies. Its purpose includes developing awareness of Allah. There are exemptions and details for illness, travel, and other circumstances; ask about your own situation.","Learn the basic meaning of fasting, and find a reliable local Ramadan guide.",["fast","pillars"]),
lesson("Understand zakat and charity","Zakat is an obligation on eligible wealth under specific conditions and is distributed to defined recipients. Voluntary charity is also encouraged. Do not assume every donation replaces zakat; learn the rules for your own situation.","Look at the Qur'anic recipients of zakat. Choose a small act of generosity if you can.",["give","pillars"]),
lesson("Understand Hajj","Hajj is pilgrimage to Makkah, required once for Muslims who meet its conditions, including ability. A beginner does not need to rush travel plans; learn its spiritual meaning first.","Learn the difference between the daily qibla direction and pilgrimage to Makkah.",["hajj","qibla"]),
lesson("Treat parents with kindness","The Qur'an commands worship of Allah alone and good treatment of parents. Kindness includes gentle speech and practical help. Respect does not mean accepting abuse or unsafe situations.","Choose a respectful act of kindness or make dua for your parents.",["parents"]),
lesson("Honesty in daily life","Faith is reflected in how we treat people and handle money, work and speech. The Qur'an calls for honest measure, justice and truthful words.","Choose one situation where you can be more honest, reliable, or fair today.",["honesty","justice","speech"]),
lesson("Do not lose hope","The Qur'an calls people who have wronged themselves not to despair of Allah's mercy, and to return to Him. Repentance means sincerely turning away from wrong; where another person's rights are involved, seek to restore them appropriately.","Make a sincere dua for forgiveness. Choose one practical habit you want to improve.",["mercy"]),
lesson("Patience and prayer","Patience is not pretending that difficulties do not exist. The Qur'an encourages seeking help through patience and prayer. Ask for support from trusted people when things are difficult.","Notice one difficulty you are facing. Plan a manageable step, and ask Allah for help.",["patience","ease"]),
lesson("Find your community","Learning alongside trustworthy Muslims can make the journey easier. A mosque, knowledgeable teacher, or welcoming study circle may help you answer questions and learn worship in person.","Find a nearby mosque or teacher. Ask how they support new Muslims without feeling pressured.",["community","knowledge"]),
lesson("Questions and differences","Muslims share foundational beliefs and practices, while qualified scholars may differ in legal details. Learn from a reliable local teacher or recognized tradition. Avoid confusing disagreement with personal failure.","Ask a teacher one question about prayer or purification. Learn why a difference exists before judging it.",["knowledge","prayerguide"]),
lesson("A path, not a finish line","Completing this plan is only the beginning. Reflect on your learning, keep the basics steady, and return to reliable sources when new questions arise. Progress through lessons is not a measure of your worth or of Allah's judgment.","Choose two practices to keep learning this month. Make dua for guidance and beneficial knowledge.",["reflect","learn","mercy"])
].map((l,i)=>({...l,day:i+1,module:Math.floor(i/5)}));
export const guides=[
{id:"shahada",title:"The shahada",label:"Belief",desc:"Understand the testimony of faith before saying it.",icon:"arch",refs:["pillars","faith"],intro:"The shahada is a sincere declaration of belief. It is not a pledge to a website or a requirement to disclose personal information. If you are considering Islam, you can take your time to understand it and seek guidance.",steps:[
["Understand the first part","Only Allah is worthy of worship. Islam rejects worship of any partner alongside Him.","belief"],
["Understand the second part","Muhammad (peace be upon him) is the final messenger of Allah. Learn what this means from the Qur'an and reliable teaching.","book"],
["Say it with sincere belief","أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ","shahada","Ashhadu an lā ilāha illā Allāh, wa ashhadu anna Muḥammadan rasūl Allāh.","I testify that none deserves worship except Allah, and I testify that Muhammad is Allah's messenger."],
["Find support","If you need help with pronunciation or next steps, speak with a trusted Muslim teacher. No website can assess your belief or give you a certificate of faith.","community"]
]},
{id:"wudu",title:"How to make wudu",label:"Purification",desc:"Seven easy-to-follow steps for ablution.",icon:"water",refs:["wudu","wuduh"],intro:"This is a common introductory Sunni sequence based on Qur'an 5:6 and the reported practice of the Prophet (peace be upon him). The legal schools differ on particular requirements. Ask a qualified teacher about circumstances such as injury, illness, wiping over footwear or what invalidates wudu.",steps:[
["Intention and hands","Intend purification for worship. Begin by washing both hands, commonly three times; avoid wasting water.","hands"],
["Mouth and nose","Rinse your mouth. Gently rinse the nose and clear it, using clean water. Do not force water if doing so is unsafe.","face"],
["Wash your face","Wash the whole face: from the usual hairline to the chin and across from side to side.","face"],
["Wash your arms","Wash the right and left arms, including the elbows, so water reaches the prescribed area.","arms"],
["Wipe your head","With wet hands, wipe your head. A common prophetic method is moving the hands from front to back and returning them; learn the details of your school.","head"],
["Wash your feet","Wash both feet up to and including the ankles, paying attention to areas between the toes.","feet"],
["Check the basics","Make sure the required body areas were covered. If you have questions or a circumstance affecting water use, ask a reliable teacher.","check"]
]},
{id:"salah",title:"How to pray salah",label:"Worship",desc:"The prayer sequence, daily prayer names and next steps.",icon:"mat",refs:["pray","calm","fatihah","prayerguide","prayercounts","qibla"],intro:"This guide introduces the structure of a common Sunni prayer. It does not replace learning from a qualified teacher, especially pronunciation, the seated recitations and differences among legal schools. Learn how to perform your obligations as you begin; do not wait to know everything. Accommodations exist for illness or disability.",steps:[
["Prepare","Make wudu if required, cover appropriately, face the qibla and intend the specific prayer in your heart.","mat"],
["Begin standing","Say Allahu akbar to begin the prayer; stand if able. Learn recitation of Al-Fatiha and the additional Qur'anic recitation for the first units with a teacher.","stand","Allāhu akbar","Allah is greater."],
["Bow (ruku)","Bow calmly with the back bent and hands on the knees where able. A common phrase is Subḥāna rabbiyal-ʿaẓīm.","bow","Subḥāna rabbiyal-ʿaẓīm","Glory be to my Lord, the Magnificent."],
["Stand upright","Rise from bowing to stand fully upright and pause. Learn the words for rising according to your teacher's guidance.","stand"],
["Prostrate (sujud)","Lower into prostration if able, with forehead and nose, palms, knees and toes placed appropriately. Remain calm; a common phrase is Subḥāna rabbiyal-aʿlā.","prostrate","Subḥāna rabbiyal-aʿlā","Glory be to my Lord, the Most High."],
["Sit briefly","Sit calmly between the two prostrations. Then perform the second prostration. This completes one rak'ah's movements.","sit"],
["Continue the units","Repeat the prayer sequence for the required number of units. Learn the intermediate sitting in three- and four-rak'ah prayers and the recitations in each.","stand"],
["Final sitting and salam","At the final sitting, recite the tashahhud and other prescribed recitations as taught, then end with the salam. Follow the full linked guide for the words and details.","sit","As-salāmu ʿalaykum wa raḥmatullāh","Peace and Allah's mercy be upon you."]
]},
{id:"quran",title:"Begin reading the Qur'an",label:"Learning",desc:"Read, listen and understand at a gentle pace.",icon:"book",refs:["fatiha","oneness","learn","listen"],intro:"Use a trusted text and a human reciter. The links are external and need internet. Sabil does not generate Qur'anic verses or certify pronunciation.",steps:[
["Start small","Read Surah Al-Fatiha and follow its meaning; it is central to salah.","book"],
["Listen carefully","Open the linked chapter and listen to a reciter. Repeat a little at a time with proper guidance.","head"],
["Understand one idea","Write one question or takeaway from the meaning. Avoid inventing interpretations of verses.","check"],
["Learn with a teacher","Ask a qualified teacher to listen to your recitation and guide your study.","community"]
]}
];
export const duas=[
{title:"Knowledge",arabic:"رَبِّ زِدْنِي عِلْمًا",latin:"Rabbi zidnī ʿilmā",meaning:"My Lord, increase me in knowledge.",ref:"learn",note:"A Qur'anic supplication, from 20:114."},
{title:"Good in both worlds",arabic:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",latin:"Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ʿadhāban-nār",meaning:"Our Lord, grant us good in this life and the Hereafter, and protect us from the punishment of the Fire.",ref:"world"},
{title:"Steadfast hearts",arabic:"رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ",latin:"Rabbanā lā tuzigh qulūbanā baʿda idh hadaytanā wa hab lanā min ladunka raḥmah innaka anta al-Wahhāb",meaning:"Our Lord, do not let our hearts turn away after Your guidance, and grant us mercy from Yourself. You are the Giver.",ref:"hearts"},
{title:"For parents",arabic:"رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",latin:"Rabbi irḥamhumā kamā rabbayānī ṣaghīrā",meaning:"My Lord, have mercy on them as they raised me when I was young.",ref:"parents",note:"The supplication in Qur'an 17:24."},
{title:"Glorify Allah",arabic:"سُبْحَانَ اللَّهِ",latin:"Subḥān Allāh",meaning:"Glory be to Allah.",ref:"dhikr"},
{title:"Praise Allah",arabic:"الْحَمْدُ لِلَّهِ",latin:"Alḥamdulillāh",meaning:"All praise belongs to Allah.",ref:"dhikr"},
{title:"Declare His greatness",arabic:"اللَّهُ أَكْبَرُ",latin:"Allāhu akbar",meaning:"Allah is greater.",ref:"dhikr"}
];
export const glossary=[
["Allah","The Arabic name for God, the One alone worthy of worship."],["Tawhid","Belief in the oneness of Allah and worshipping Him alone."],["Shahada","The testimony of faith."],["Iman","Faith."],["Ihsan","Excellence in worship and conduct; see the Hadith of Jibril."],["Salah","The ritual prayer."],["Wudu","Ritual ablution before prayer when required."],["Ghusl","Ritual washing of the whole body."],["Qibla","The direction of prayer towards the Ka'bah in Makkah."],["Rak'ah","A unit of salah."],["Ruku","Bowing during salah."],["Sujud","Prostration during salah."],["Tashahhud","The testimony and greetings recited during a sitting in salah."],["Dua","Supplication, asking Allah."],["Dhikr","Remembrance of Allah."],["Zakat","Obligatory charity when its conditions apply."],["Sawm","Fasting."],["Hajj","Pilgrimage to Makkah for those able to perform it."],["Tawbah","Repentance, turning back to Allah."],["Madhhab","A recognized school of Islamic jurisprudence."],["Hadith","A report of an utterance, action or approval of the Prophet (peace be upon him)."],["Sunnah","The prophetic example and teachings."],["Ummah","The Muslim community."],["Fard","An obligatory act; specific legal terminology may differ between schools."]
];

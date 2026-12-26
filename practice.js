// Short, original learning descriptions. The Arabic formulas are traditional
// worship phrases, not copied translations. Qur'an links use human recitation.
import {duas} from './data.js';

export const extraSources={
  bowing:["Sahih Muslim 772","https://sunnah.com/muslim:772"],
  between:["Sunan Abi Dawud 874","https://sunnah.com/abudawud:874"],
  sitting:["Sahih al-Bukhari 831","https://sunnah.com/bukhari:831"],
  blessings:["Sahih al-Bukhari 3370","https://sunnah.com/bukhari:3370"],
  accessible:["Sahih al-Bukhari 1117","https://sunnah.com/bukhari:1117"],
  demonstration:["New Muslim Academy — Salah video lesson","https://www.newmuslimacademy.org/lessons/salah/"],
  fajrguide:["Islamic Relief UK — Fajr prayer guide","https://www.islamic-relief.org.uk/resources/knowledge-base/five-pillars-of-islam/salah/how-to-pray-fajr-salah/"]
};
const phrase=(title,ar,latin,meaning,ref)=>({title,ar,latin,meaning,ref});
export const phrases={
  takbir:phrase("Opening and transition takbir","اللَّهُ أَكْبَرُ","Allāhu akbar","Allah is greater.","fajrguide"),
  ruku:phrase("In bowing","سُبْحَانَ رَبِّيَ الْعَظِيمِ","Subḥāna rabbiyal-ʿaẓīm","Glory belongs to my Lord, the Magnificent.","bowing"),
  rise:phrase("Rising from bowing","سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ","Samiʿa Allāhu liman ḥamidah","Allah hears the one who praises Him.","bowing"),
  praise:phrase("While standing again","رَبَّنَا لَكَ الْحَمْدُ","Rabbanā lakal-ḥamd","Our Lord, all praise is Yours.","bowing"),
  sujud:phrase("In prostration","سُبْحَانَ رَبِّيَ الْأَعْلَى","Subḥāna rabbiyal-aʿlā","Glory belongs to my Lord, the Most High.","bowing"),
  forgive:phrase("Between prostrations","رَبِّ اغْفِرْ لِي","Rabbi ighfir lī","My Lord, forgive me.","between"),
  tashahhud:phrase("Tashahhud","التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ","At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt. As-salāmu ʿalayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh. As-salāmu ʿalaynā wa ʿalā ʿibādillāhiṣ-ṣāliḥīn. Ashhadu an lā ilāha illā Allāh, wa ashhadu anna Muḥammadan ʿabduhu wa rasūluh.","Greetings, prayers and good things belong to Allah. May peace, mercy and blessings be upon the Prophet; peace upon us and Allah’s righteous servants. I testify to Allah’s sole right to worship and that Muhammad is His servant and messenger.","sitting"),
  salawat:phrase("Sending blessings","اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ","Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdun majīd. Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdun majīd.","Ask Allah to honour and bless Muhammad and his family as He honoured and blessed Ibrahim and his family. Allah is worthy of praise and glorious.","blessings"),
  salam:phrase("Ending the prayer","السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ","As-salāmu ʿalaykum wa raḥmatullāh","Peace and Allah’s mercy be upon you.","fajrguide"),
};
const quranAudio=["https://quran.com/20/114","https://quran.com/2/201","https://quran.com/3/8","https://quran.com/17/24"];
duas.forEach((d,i)=>phrases["dua-"+i]={...phrase(d.title,d.arabic,d.latin,d.meaning,d.ref),...(i<4?{human:quranAudio[i]}:{})});
const step=(unit,pose,title,action,words=[],refs=[],quran=false)=>({unit,pose,title,action,words,refs,quran});
const unit=(n)=>[
  step(n,1,"Recite while standing","Recite Al-Fatiha, then another portion of Qur’an. Learn the opening recitations and details from a teacher.",[],["fatihah","fajrguide"],true),
  step(n,2,"Bow (ruku)","Say the transition takbir while moving into the bow. Pause calmly with the hands on the knees if able.",["ruku"],["calm"]),
  step(n,3,"Rise upright","Rise completely and pause. These are common words for a person praying alone.",["rise","praise"],["bowing"]),
  step(n,4,"First prostration","Say the transition takbir and lower into prostration if able. Rest calmly.",["sujud"],["calm"]),
  step(n,5,"Sit between prostrations","Say the transition takbir as you rise into a brief seated position. Pause.",["forgive"],["between"]),
  step(n,4,"Second prostration","Say the transition takbir, return to prostration and pause calmly. This completes the movements of this unit.",["sujud"],["calm"])
];
export const practiceSteps=[
  step(0,0,"Prepare","Face the qibla, ensure purification and suitable clothing, and intend the two-unit Fajr obligatory prayer in your heart.",[],["wudu","qibla","intention"]),
  step(1,1,"Begin standing","Stand if able and begin with the opening takbir. Learn the other opening details with your teacher.",["takbir"],["fajrguide"]),
  ...unit(1),
  step(2,6,"Stand for the second unit","Rise from the second prostration saying the transition takbir, then begin the next unit.",["takbir"],["fajrguide"]),
  ...unit(2),
  step(2,7,"Final sitting","Rise into the final sitting with the transition takbir. Learn the tashahhud, blessings and any additional supplication with a teacher.",["tashahhud","salawat"],["sitting","blessings"]),
  step(2,7,"End with salam","While seated, turn the head to the right and then to the left, saying the greeting as taught.",["salam"],["fajrguide"])
];
export const faq=[
 ["Belief","How do I become Muslim?","Understand and sincerely affirm the testimony of faith: worship Allah alone and accept Muhammad as His messenger. A trusted Muslim teacher can help you pronounce and understand it. Sabil does not certify conversion.",["pillars","faith"],"#guide/shahada"],
 ["Belief","Do I have to know Arabic before becoming Muslim?","You do not need to be fluent in Arabic to begin learning or believe sincerely. Learn the prayer recitations gradually with a teacher and ask how to pray while you are learning.",["faith","prayerguide"],"#practice"],
 ["Prayer","How do I know when to pray?","The five daily prayers have set time windows. Use a trustworthy local mosque timetable; exact times vary by location and season.",["times","prayercounts"],"#guide/salah"],
 ["Prayer","What if I cannot stand, bow or prostrate?","Prayer has accommodations for incapacity, including sitting or lying on one's side as needed. Ask a qualified teacher about a suitable way to pray for your circumstances; do not force painful movements.",["accessible"],"#guide/salah"],
 ["Prayer","Why do Muslims pray a little differently?","Recognised legal schools may differ in details of positions and wording. Learn a consistent method from a qualified teacher rather than assuming every differing practice is wrong.",["prayerguide","knowledge"],"#practice"],
 ["Purification","What if I cannot safely use water for wudu?","The Qur'an describes dry purification (tayammum) in relevant circumstances. A teacher can clarify when it applies and how to perform it. Do not put your health at risk.",["wudu"],"#guide/wudu"],
 ["Daily life","Can I make dua in my own language?","Outside the prescribed ritual recitations of salah, you can ask Allah sincerely in your own language. Take time to understand what you are asking for.",["dua"],"#duas"],
 ["Daily life","What if I make mistakes or slip back into old habits?","Do not give up on Allah's mercy. Repent sincerely, try to repair harm to others and return to learning and worship. Seek help if you are unsure what to do next.",["mercy"],"#journey"],
 ["Daily life","Where can I find trustworthy help?","A welcoming local mosque or qualified teacher can demonstrate worship, answer questions and help you learn at a manageable pace. Use direct sources rather than anonymous social media claims.",["knowledge","community"],"#about"]
];

// ============================================================
// SFINȚII ROMÂNIEI — baza de date / SAINTS OF ROMANIA — database
// ============================================================
// Cum adaugi un sfânt / How to add a saint:
//   - copiază un bloc { ... }, și completează câmpurile
//   - cat: "martyr" | "hierarch" | "venerable" | "confessor" | "royal"
//   - feast: [zi, lună] / [day, month]
//   - wiki: titlul articolului de pe ro.wikipedia.org (pentru poză automată)
//          set to null if no Wikipedia article exists
// ============================================================

const SAINTS = [

// ---------------- BUCUREȘTI & MUNTENIA ----------------
{
  id: "brancoveni", wiki: "Constantin Brâncoveanu", lat: 44.4326, lng: 26.1023,
  cat: "martyr", years: "1654–1714", feast: [16, 8], canon: 1992,
  name: { ro: "Sfinții Martiri Brâncoveni", en: "The Brâncoveanu Martyrs" },
  place: { ro: "Biserica Sf. Gheorghe Nou, București", en: "St. George the New Church, Bucharest" },
  bio: {
    ro: "Domnitorul Constantin Brâncoveanu, fiii săi Constantin, Ștefan, Radu și Matei și sfetnicul Ianache au fost decapitați la Constantinopol în 1714, după ce au refuzat să se lepede de credința creștină. Domnia lui Brâncoveanu a fost o epocă de aur a culturii românești, dând numele stilului brâncovenesc.",
    en: "Prince Constantin Brâncoveanu of Wallachia, his sons Constantin, Ștefan, Radu and Matei, and his counselor Ianache were beheaded in Constantinople in 1714 after refusing to renounce their Christian faith. His reign was a golden age of Romanian culture, giving its name to the Brâncovenesc architectural style."
  },
  facts: {
    ro: ["Au fost martirizați chiar în ziua de Adormirea Maicii Domnului, când domnitorul împlinea 60 de ani.", "Moaștele domnitorului au fost aduse în taină la București de soția sa, Doamna Maria."],
    en: ["They were martyred on the feast of the Dormition — the prince's 60th birthday.", "His relics were secretly brought back to Bucharest by his wife, Lady Maria."]
  }
},
{
  id: "maria-brancoveanu", wiki: "Maria Brâncoveanu", lat: 44.4331, lng: 26.1015,
  cat: "royal", years: "†1729", feast: [16, 8], canon: 2025,
  name: { ro: "Sf. Maria Brâncoveanu", en: "St. Maria Brâncoveanu" },
  place: { ro: "Biserica Sf. Gheorghe Nou, București", en: "St. George the New Church, Bucharest" },
  bio: {
    ro: "Soția Sfântului Constantin Brâncoveanu, a îndurat martiriul întregii familii, exilul și închisoarea, rămânând neclintită în credință. A recuperat în taină osemintele soțului ei din Constantinopol și le-a adus la București.",
    en: "Wife of St. Constantin Brâncoveanu, she endured her family's martyrdom, exile and imprisonment without losing her faith. She secretly recovered her husband's remains from Constantinople and brought them to Bucharest."
  },
  facts: {
    ro: ["A fost canonizată în 2025, în grupul celor 16 sfinte femei — la peste trei secole după soțul ei."],
    en: ["She was canonized in 2025 among 16 holy women — over three centuries after her husband."]
  }
},
{
  id: "antim", wiki: "Antim Ivireanul", lat: 44.4258, lng: 26.0946,
  cat: "hierarch", years: "c. 1650–1716", feast: [27, 9], canon: 1992,
  name: { ro: "Sf. Ier. Antim Ivireanul", en: "St. Anthim the Iberian" },
  place: { ro: "Mănăstirea Antim, București", en: "Antim Monastery, Bucharest" },
  bio: {
    ro: "Georgian de origine, răscumpărat din robie, a devenit mitropolit al Țării Românești și cel mai mare tipograf al epocii, tipărind cărți în română, greacă, arabă și georgiană. A fost ucis de turci în drum spre exil.",
    en: "Georgian by birth and ransomed from slavery, he became Metropolitan of Wallachia and the greatest printer of his age, publishing books in Romanian, Greek, Arabic and Georgian. He was killed by the Ottomans on his way into exile."
  },
  facts: {
    ro: ["A sculptat el însuși ușile și amvonul mănăstirii Antim, ctitoria sa.", "«Didahiile» sale sunt considerate primele mari predici în limba română."],
    en: ["He personally carved the doors and pulpit of Antim Monastery, which he founded.", "His sermons, the 'Didahii', are considered the first great oratory in Romanian."]
  }
},
{
  id: "dimitrie-nou", wiki: "Dimitrie Basarabov", lat: 44.4247, lng: 26.0980,
  cat: "venerable", years: "sec. XIII", feast: [27, 10], canon: 1955,
  name: { ro: "Sf. Cuv. Dimitrie cel Nou", en: "St. Demetrius the New" },
  place: { ro: "Catedrala Patriarhală, București", en: "Patriarchal Cathedral, Bucharest" },
  bio: {
    ro: "Păstor și pustnic smerit de pe valea râului Lom (Bulgaria de azi), a trăit în rugăciune într-o peșteră. Moaștele sale au fost aduse la București în 1774 și au devenit ocrotitoarele orașului.",
    en: "A humble shepherd and hermit from the Lom river valley (in today's Bulgaria), he lived a life of prayer in a cave. His relics were brought to Bucharest in 1774 and he became the city's patron saint."
  },
  facts: {
    ro: ["Pelerinajul de Sf. Dimitrie cel Nou, în octombrie, adună anual sute de mii de credincioși la Patriarhie.", "Moaștele au fost dăruite Bucureștiului în timpul războiului ruso-turc, ca despăgubire morală."],
    en: ["The October pilgrimage to his relics draws hundreds of thousands to the Patriarchal Hill each year.", "His relics were given to Bucharest during a Russo-Turkish war as a gesture of consolation."]
  }
},
{
  id: "sofian", wiki: "Sofian Boghiu", lat: 44.4262, lng: 26.0942,
  cat: "confessor", years: "1912–2002", feast: [16, 9], canon: 2025,
  name: { ro: "Sf. Cuv. Mărt. Sofian de la Antim", en: "St. Sophian of Antim" },
  place: { ro: "Mănăstirea Antim, București", en: "Antim Monastery, Bucharest" },
  bio: {
    ro: "Stareț al Mănăstirii Antim, duhovnic iubit al Bucureștiului și pictor bisericesc de seamă. A făcut parte din mișcarea «Rugul Aprins» și a fost întemnițat de regimul comunist.",
    en: "Abbot of Antim Monastery, beloved spiritual father of Bucharest and a master church painter. A member of the 'Burning Bush' spiritual movement, he was imprisoned by the communist regime."
  },
  facts: {
    ro: ["A pictat biserici și în Liban și Siria, fiind numit «apostolul Bucureștilor».", "Canonizat în 2025, la centenarul Patriarhiei Române."],
    en: ["He painted churches as far away as Lebanon and Syria and was called 'the apostle of Bucharest'.", "Canonized in 2025, on the centenary of the Romanian Patriarchate."]
  }
},
{
  id: "constantin-sarbu", wiki: "Constantin Sârbu", lat: 44.4290, lng: 26.1450,
  cat: "martyr", years: "1905–1975", feast: [23, 10], canon: 2025,
  name: { ro: "Sf. Sfințit Mc. Constantin Sârbu", en: "St. Constantine Sârbu, Hieromartyr" },
  place: { ro: "Biserica Sapienței / Vergului, București", en: "Sapienței Church, Bucharest" },
  bio: {
    ro: "Preot bucureștean cu o uriașă lucrare socială printre săraci, a fost arestat și torturat de Securitate. A murit în urma suferințelor îndurate, fiind cinstit ca mucenic al închisorilor comuniste.",
    en: "A Bucharest priest with an immense charitable ministry among the poor, he was arrested and tortured by the Securitate secret police. He died of the suffering he endured and is honored as a martyr of the communist prisons."
  },
  facts: {
    ro: ["Rămas orfan și crescut în sărăcie, a construit două biserici în cartiere muncitorești ale Bucureștiului."],
    en: ["Orphaned young and raised in poverty, he built two churches in working-class Bucharest neighborhoods."]
  }
},
{
  id: "ilie-lacatusu", wiki: "Ilie Lăcătușu", lat: 44.4555, lng: 26.0330,
  cat: "confessor", years: "1909–1983", feast: [22, 7], canon: 2025,
  name: { ro: "Sf. Mărt. Pr. Ilie Lăcătușu", en: "St. Elijah Lăcătușu, Confessor" },
  place: { ro: "Cimitirul Giulești, București", en: "Giulești Cemetery, Bucharest" },
  bio: {
    ro: "Preot din Oltenia, a trecut prin lagărele și domiciliile obligatorii ale regimului comunist. Trupul său, descoperit neputrezit în 1998, odihnește într-o capelă din cimitirul Giulești, loc de pelerinaj continuu.",
    en: "A priest from Oltenia who passed through communist labor camps and forced residence. His body, found incorrupt in 1998, rests in a chapel at Giulești Cemetery, now a place of constant pilgrimage."
  },
  facts: {
    ro: ["Și-a anunțat soția că va fi dezgropat după 15 ani — exact cum s-a întâmplat, trupul fiind găsit întreg."],
    en: ["He told his wife he should be exhumed after 15 years — exactly when his body was found incorrupt."]
  }
},
{
  id: "ioan-valahul", wiki: "Ioan Valahul", lat: 44.4300, lng: 26.0900,
  cat: "martyr", years: "c. 1644–1662", feast: [12, 5], canon: 1950,
  name: { ro: "Sf. Mc. Ioan Valahul", en: "St. John the Wallachian" },
  place: { ro: "Țara Românească (martirizat la Constantinopol)", en: "Wallachia (martyred in Constantinople)" },
  bio: {
    ro: "Tânăr român luat rob de turci la vârsta de 15 ani, a refuzat trecerea la islam și a fost spânzurat la Constantinopol, la doar 17-18 ani. Este unul dintre primii sfinți canonizați de Biserica Ortodoxă Română, în 1950.",
    en: "A young Romanian taken captive by the Ottomans at 15, he refused conversion to Islam and was hanged in Constantinople at only 17-18 years old. He was among the first saints canonized by the Romanian Orthodox Church, in 1950."
  },
  facts: {
    ro: ["Viața i-a fost scrisă de un cronicar grec contemporan, Ioan Cariofil, care l-a cunoscut personal."],
    en: ["His life was recorded by a contemporary Greek chronicler, John Kariophyllis, who knew him personally."]
  }
},
{
  id: "calinic", wiki: "Calinic de la Cernica", lat: 44.4190, lng: 26.2590,
  cat: "hierarch", years: "1787–1868", feast: [11, 4], canon: 1955,
  name: { ro: "Sf. Ier. Calinic de la Cernica", en: "St. Callinicus of Cernica" },
  place: { ro: "Mănăstirea Cernica, Ilfov", en: "Cernica Monastery, Ilfov" },
  bio: {
    ro: "Stareț al Cernicăi și apoi episcop al Râmnicului, a unit asceza severă cu o uriașă activitate de ctitor: biserici, spitale, școli și prima tipografie a Râmnicului. Făcător de minuni încă din timpul vieții.",
    en: "Abbot of Cernica and later Bishop of Râmnic, he combined severe asceticism with tireless building: churches, hospitals, schools and Râmnic's first printing press. He was known as a wonderworker during his lifetime."
  },
  facts: {
    ro: ["Dormea doar trei ore pe noapte, pe un scaun de lemn.", "A prezis ziua morții sale și a murit în picioare, rugându-se."],
    en: ["He slept only three hours a night, sitting on a wooden chair.", "He foretold the day of his death and died standing in prayer."]
  }
},
{
  id: "gheorghe-cernica", wiki: "Gheorghe de la Cernica", lat: 44.4185, lng: 26.2575,
  cat: "venerable", years: "1730–1806", feast: [3, 12], canon: 2005,
  name: { ro: "Sf. Cuv. Gheorghe de la Cernica", en: "St. George of Cernica" },
  place: { ro: "Mănăstirea Cernica, Ilfov", en: "Cernica Monastery, Ilfov" },
  bio: {
    ro: "Ucenic al Sfântului Paisie de la Neamț, a reînviat din ruină mănăstirea Cernica în 1781 și a făcut din ea cea mai importantă vatră isihastă din Țara Românească.",
    en: "A disciple of St. Paisius of Neamț, he restored the ruined Cernica Monastery in 1781 and turned it into Wallachia's leading center of hesychast spirituality."
  },
  facts: {
    ro: ["Când a ajuns la Cernica, insula era pustie și plină de șerpi; a început singur, cu doi ucenici."],
    en: ["When he arrived, Cernica's island was deserted and snake-infested; he began alone with two disciples."]
  }
},
{
  id: "stanliloae", wiki: "Dumitru Stăniloae", lat: 44.4180, lng: 26.2565,
  cat: "confessor", years: "1903–1993", feast: [4, 10], canon: 2025,
  name: { ro: "Sf. Mărt. Pr. Dumitru Stăniloae", en: "St. Dumitru Stăniloae, Confessor" },
  place: { ro: "Mănăstirea Cernica (mormântul), Ilfov", en: "Cernica Monastery (his grave), Ilfov" },
  bio: {
    ro: "Cel mai mare teolog ortodox român al secolului XX, traducătorul Filocaliei în 12 volume. A fost întemnițat cinci ani la Aiud pentru activitatea sa duhovnicească. Este înmormântat la Cernica.",
    en: "The greatest Romanian Orthodox theologian of the 20th century and translator of the 12-volume Philokalia. He was imprisoned for five years at Aiud for his spiritual work. He is buried at Cernica."
  },
  facts: {
    ro: ["Opera sa este studiată în facultățile de teologie din întreaga lume și i-a adus titluri de doctor honoris causa la mari universități europene.", "A lucrat la traducerea Filocaliei aproape 45 de ani."],
    en: ["His work is studied in theology faculties worldwide and earned him honorary doctorates across Europe.", "He worked on the Philokalia translation for nearly 45 years."]
  }
},
{
  id: "grigorie-dascalul", wiki: "Grigorie Dascălul", lat: 44.7290, lng: 26.1900,
  cat: "hierarch", years: "1765–1834", feast: [22, 6], canon: 2005,
  name: { ro: "Sf. Ier. Grigorie Dascălul", en: "St. Gregory the Teacher" },
  place: { ro: "Mănăstirea Căldărușani, Ilfov", en: "Căldărușani Monastery, Ilfov" },
  bio: {
    ro: "Mitropolit al Țării Românești și cărturar neobosit, a tradus zeci de cărți patristice. Exilat de autoritățile ruse pentru apărarea drepturilor Bisericii, s-a întors și și-a sfârșit viața în smerenie la Căldărușani.",
    en: "Metropolitan of Wallachia and a tireless scholar, he translated dozens of patristic works. Exiled by Russian occupation authorities for defending the Church's rights, he returned and ended his days humbly at Căldărușani."
  },
  facts: {
    ro: ["Refuza trăsura mitropolitană și umbla pe jos prin București, în haine simple de monah."],
    en: ["He refused the metropolitan's carriage, walking through Bucharest in a simple monk's habit."]
  }
},
{
  id: "filofteia-pasarea", wiki: null, lat: 44.4740, lng: 26.3050,
  cat: "venerable", years: "†1833", feast: [12, 4], canon: 2025,
  name: { ro: "Sf. Cuv. Filofteia de la Pasărea", en: "St. Philothea of Pasărea" },
  place: { ro: "Mănăstirea Pasărea, Ilfov", en: "Pasărea Monastery, Ilfov" },
  bio: {
    ro: "Schimonahia Filofteia Antonescu, mama Sfântului Calinic de la Cernica, și-a închinat văduvia rugăciunii la mănăstirea Pasărea. A fost canonizată în 2025 în rândul sfintelor femei.",
    en: "Schemanun Philothea Antonescu, mother of St. Callinicus of Cernica, dedicated her widowhood to prayer at Pasărea Monastery. She was canonized in 2025 among the holy women."
  },
  facts: {
    ro: ["Mamă și fiu sunt acum amândoi sfinți — caz rar în calendarul românesc."],
    en: ["Mother and son are now both saints — a rare pairing in the Romanian calendar."]
  }
},
{
  id: "elisabeta-lazar", wiki: null, lat: 44.4748, lng: 26.3060,
  cat: "venerable", years: "†2014", feast: null, canon: 2025,
  name: { ro: "Sf. Cuv. Elisabeta Lazăr", en: "St. Elisabeth Lazăr" },
  place: { ro: "Mănăstirea Pasărea, Ilfov", en: "Pasărea Monastery, Ilfov" },
  bio: {
    ro: "Schimonahie de la mănăstirea Pasărea, trecută la Domnul în 2014, cunoscută pentru viața ei de rugăciune neîncetată și răbdare în suferință.",
    en: "A schemanun of Pasărea Monastery who reposed in 2014, known for her unceasing prayer and patience in suffering."
  },
  facts: {
    ro: ["Este printre primii sfinți canonizați care au trăit în secolul XXI."],
    en: ["She is among the first canonized saints to have lived into the 21st century."]
  }
},
{
  id: "evloghia", wiki: null, lat: 44.4400, lng: 25.9100,
  cat: "martyr", years: "†1949", feast: [19, 12], canon: 2025,
  name: { ro: "Sf. Mc. Evloghia Țârlea", en: "St. Eulogia Țârlea, Martyr" },
  place: { ro: "Mănăstirea Samurcășești, Ciorogârla", en: "Samurcășești Monastery, Ciorogârla" },
  bio: {
    ro: "Monahie de la mănăstirea Samurcășești, ucisă în 1949, cinstită ca muceniță a perioadei comuniste.",
    en: "A nun of Samurcășești Monastery, killed in 1949 and honored as a martyr of the communist period."
  },
  facts: {
    ro: ["Face parte din grupul celor 16 sfinte femei canonizate în 2025."],
    en: ["She belongs to the group of 16 holy women canonized in 2025."]
  }
},

// ---------------- ARGEȘ, VÂLCEA & OLTENIA ----------------
{
  id: "filofteia-arges", wiki: "Filofteia de la Curtea de Argeș", lat: 45.1440, lng: 24.6755,
  cat: "martyr", years: "sec. XIII", feast: [7, 12], canon: 1955,
  name: { ro: "Sf. Mc. Filofteia de la Curtea de Argeș", en: "St. Philothea of Curtea de Argeș" },
  place: { ro: "Mănăstirea Curtea de Argeș", en: "Curtea de Argeș Monastery" },
  bio: {
    ro: "Copilă de doar 12 ani din sudul Dunării, ucisă de propriul tată pentru că împărțea mâncare săracilor. Moaștele ei odihnesc la Curtea de Argeș de peste șase veacuri.",
    en: "A girl of only 12 from south of the Danube, killed by her own father because she gave food to the poor. Her relics have rested at Curtea de Argeș for over six centuries."
  },
  facts: {
    ro: ["Este cea mai tânără sfântă din calendarul românesc.", "Este ocrotitoarea fetelor și a celor milostivi."],
    en: ["She is the youngest saint in the Romanian calendar.", "She is the protector of young girls and the charitable."]
  }
},
{
  id: "neagoe", wiki: "Neagoe Basarab", lat: 45.1445, lng: 24.6762,
  cat: "royal", years: "c. 1481–1521", feast: [26, 9], canon: 2008,
  name: { ro: "Sf. Vd. Neagoe Basarab", en: "St. Neagoe Basarab, Prince" },
  place: { ro: "Mănăstirea Curtea de Argeș", en: "Curtea de Argeș Monastery" },
  bio: {
    ro: "Domnitor al Țării Românești, ctitor al bisericii episcopale de la Curtea de Argeș — capodopera legendei Meșterului Manole — și autor al «Învățăturilor către fiul său Theodosie», primă mare operă de gândire românească.",
    en: "Prince of Wallachia, builder of the famous Curtea de Argeș church — the masterpiece of the Master Manole legend — and author of the 'Teachings to his son Theodosie', the first great work of Romanian thought."
  },
  facts: {
    ro: ["La sfințirea bisericii din 1517 au participat patriarhul Constantinopolului și ierarhi de la Athos.", "«Învățăturile» sale au fost comparate cu opera lui Machiavelli — dar creștină."],
    en: ["The Patriarch of Constantinople himself attended the church's consecration in 1517.", "His 'Teachings' have been called a Christian counterpart to Machiavelli's 'The Prince'."]
  }
},
{
  id: "iachint", wiki: "Iachint de Vicina", lat: 45.1435, lng: 24.6748,
  cat: "hierarch", years: "†1372", feast: [28, 10], canon: 2008,
  name: { ro: "Sf. Ier. Iachint de Vicina", en: "St. Hyacinth of Vicina" },
  place: { ro: "Curtea de Argeș", en: "Curtea de Argeș" },
  bio: {
    ro: "Primul mitropolit al Țării Românești (1359), mutat de la Vicina dunăreană la Curtea de Argeș. Sub păstorirea lui s-a organizat Biserica munteană.",
    en: "The first Metropolitan of Wallachia (1359), transferred from Vicina on the Danube to Curtea de Argeș, where he organized the Wallachian Church."
  },
  facts: {
    ro: ["Scaunul său de la Vicina se afla într-un oraș dispărut, a cărui localizare exactă e încă dezbătută de istorici."],
    en: ["His original see, Vicina, was in a vanished Danube city whose exact location historians still debate."]
  }
},
{
  id: "platonida", wiki: "Milica Despina a Țării Românești", lat: 45.1450, lng: 24.6740,
  cat: "royal", years: "†1554", feast: [26, 9], canon: 2025,
  name: { ro: "Sf. Cuv. Platonida (Doamna Despina-Milița)", en: "St. Platonida (Lady Despina-Milița)" },
  place: { ro: "Mănăstirea Curtea de Argeș", en: "Curtea de Argeș Monastery" },
  bio: {
    ro: "Soția Sfântului Neagoe Basarab, descendentă a despoților sârbi. După moartea soțului și a copiilor a îmbrăcat schima monahală sub numele Platonida, murind la Sibiu în timpul unei epidemii de ciumă.",
    en: "Wife of St. Neagoe Basarab and descendant of Serbian despots. After losing her husband and children she became a nun under the name Platonida, dying in Sibiu during a plague epidemic."
  },
  facts: {
    ro: ["Soț și soție sunt acum amândoi sfinți, prăznuiți în aceeași zi — 26 septembrie."],
    en: ["Husband and wife are now both saints, sharing the same feast day — September 26."]
  }
},
{
  id: "parvu", wiki: "Pârvu Mutu", lat: 45.2500, lng: 24.7700,
  cat: "venerable", years: "1657–1735", feast: [7, 8], canon: 2017,
  name: { ro: "Sf. Cuv. Pafnutie – Pârvu Zugravul", en: "St. Paphnutius – Pârvu the Painter" },
  place: { ro: "Mănăstirea Robaia, Argeș", en: "Robaia Monastery, Argeș" },
  bio: {
    ro: "Cel mai mare pictor bisericesc al epocii brâncovenești, autorul frescelor de la Filipeștii de Pădure și Mamu. La bătrânețe s-a călugărit la Robaia sub numele Pafnutie.",
    en: "The greatest church painter of the Brâncoveanu era, author of the frescoes at Filipeștii de Pădure and Mamu. In old age he became a monk at Robaia under the name Paphnutius."
  },
  facts: {
    ro: ["Este ocrotitorul pictorilor bisericești români.", "Și-a pictat propriul autoportret în biserica de la Bordești — gest rar pentru un zugrav medieval."],
    en: ["He is the patron saint of Romanian church painters.", "He left a self-portrait in a church fresco — rare for a painter of his time."]
  }
},
{
  id: "grigorie-decapolitul", wiki: "Grigorie Decapolitul", lat: 45.1900, lng: 24.0450,
  cat: "venerable", years: "c. 780–842", feast: [20, 11], canon: 1955,
  name: { ro: "Sf. Cuv. Grigorie Decapolitul", en: "St. Gregory of Decapolis" },
  place: { ro: "Mănăstirea Bistrița, Vâlcea", en: "Bistrița Monastery, Vâlcea" },
  bio: {
    ro: "Mare ascet bizantin, apărător al sfintelor icoane în vremea iconoclasmului. Moaștele sale, întregi și nestricate, au fost aduse la mănăstirea Bistrița din Vâlcea în 1497.",
    en: "A great Byzantine ascetic and defender of icons during the Iconoclast controversy. His incorrupt relics were brought to Bistrița Monastery in Vâlcea in 1497."
  },
  facts: {
    ro: ["Moaștele lui se păstrează întregi de peste 1100 de ani.", "Boierii Craiovești au plătit pentru ele o sumă uriașă în aur."],
    en: ["His relics have remained incorrupt for over 1,100 years.", "The Craiovești boyars paid a fortune in gold to bring them to Wallachia."]
  }
},
{
  id: "matrona", wiki: null, lat: 45.1800, lng: 24.0050,
  cat: "venerable", years: "1852–1935", feast: [5, 5], canon: 2025,
  name: { ro: "Sf. Cuv. Matrona de la Hurezi", en: "St. Matrona of Hurezi" },
  place: { ro: "Mănăstirea Hurezi, Vâlcea", en: "Hurezi Monastery, Vâlcea" },
  bio: {
    ro: "Stareța Matrona Ciupelea a condus cu înțelepciune marea lavră brâncovenească de la Hurezi, monument UNESCO, fiind cinstită pentru viața ei sfântă.",
    en: "Abbess Matrona Ciupelea wisely led the great Brâncoveanu-era monastery of Hurezi, a UNESCO monument, and was revered for her holy life."
  },
  facts: {
    ro: ["Mănăstirea Hurezi, unde a stărețit, este cel mai mare ansamblu monastic brâncovenesc din țară."],
    en: ["Hurezi, where she served as abbess, is Romania's largest Brâncoveanu-style monastic complex."]
  }
},
{
  id: "nicodim", wiki: "Nicodim de la Tismana", lat: 45.1000, lng: 22.9400,
  cat: "venerable", years: "c. 1320–1406", feast: [26, 12], canon: 1955,
  name: { ro: "Sf. Cuv. Nicodim de la Tismana", en: "St. Nicodemus of Tismana" },
  place: { ro: "Mănăstirea Tismana, Gorj", en: "Tismana Monastery, Gorj" },
  bio: {
    ro: "Organizatorul monahismului românesc, ctitor al mănăstirilor Vodița și Tismana — cea mai veche mănăstire încă în funcțiune din România. A caligrafiat un celebru Tetraevanghel în 1405.",
    en: "The organizer of Romanian monasticism, founder of Vodița and Tismana — the oldest continuously functioning monastery in Romania. He calligraphed a famous Gospel book in 1405."
  },
  facts: {
    ro: ["Legenda spune că a trecut Dunărea pe rasa sa, ca pe uscat.", "Tetraevanghelul său este cel mai vechi manuscris datat din Țara Românească."],
    en: ["Legend says he crossed the Danube walking on his monastic cloak.", "His 1405 Gospel book is the oldest dated manuscript of Wallachia."]
  }
},
{
  id: "gherasim-iscu", wiki: "Gherasim Iscu", lat: 45.1008, lng: 22.9410,
  cat: "martyr", years: "1912–1951", feast: [26, 12], canon: 2025,
  name: { ro: "Sf. Cuv. Mc. Gherasim de la Tismana", en: "St. Gerasimus of Tismana, Martyr" },
  place: { ro: "Mănăstirea Tismana, Gorj", en: "Tismana Monastery, Gorj" },
  bio: {
    ro: "Stareț al Tismanei, arestat pentru sprijinirea rezistenței anticomuniste. A murit în ziua de Crăciun 1951 în închisoarea-sanatoriu Târgu Ocna, iertându-și torționarul aflat pe patul vecin.",
    en: "Abbot of Tismana, arrested for aiding the anti-communist resistance. He died on Christmas Day 1951 in the Târgu Ocna prison sanatorium, forgiving his torturer who lay dying in the next bed."
  },
  facts: {
    ro: ["Scena iertării torționarului său muribund a fost povestită de Richard Wurmbrand și a făcut înconjurul lumii."],
    en: ["The story of him forgiving his dying torturer was told worldwide by Richard Wurmbrand."]
  }
},
{
  id: "antonina", wiki: null, lat: 45.0992, lng: 22.9392,
  cat: "venerable", years: "1923–2011", feast: [23, 12], canon: 2025,
  name: { ro: "Sf. Cuv. Antonina de la Tismana", en: "St. Antonina of Tismana" },
  place: { ro: "Mănăstirea Tismana, Gorj", en: "Tismana Monastery, Gorj" },
  bio: {
    ro: "Monahia Antonina Diaconu a viețuit aproape șapte decenii la Tismana, fiind cinstită pentru rugăciunea, smerenia și darurile ei duhovnicești.",
    en: "Nun Antonina Diaconu lived nearly seven decades at Tismana, revered for her prayer, humility and spiritual gifts."
  },
  facts: {
    ro: ["A trăit până în 2011 — mulți dintre cei care au cunoscut-o personal îi sunt astăzi pelerini la mormânt."],
    en: ["She lived until 2011 — many of today's pilgrims knew her personally."]
  }
},
{
  id: "irodion", wiki: "Irodion Ionescu", lat: 45.2280, lng: 23.3870,
  cat: "venerable", years: "1821–1900", feast: [3, 5], canon: 2011,
  name: { ro: "Sf. Cuv. Irodion de la Lainici", en: "St. Herodion of Lainici" },
  place: { ro: "Mănăstirea Lainici, Gorj", en: "Lainici Monastery, Gorj" },
  bio: {
    ro: "Stareț al mănăstirii Lainici din defileul Jiului, duhovnicul Sfântului Calinic, numit «Luceafărul de la Lainici». Moaștele sale au fost descoperite în 2009.",
    en: "Abbot of Lainici Monastery in the Jiu river gorge and confessor to St. Callinicus, called 'the Morning Star of Lainici'. His relics were uncovered in 2009."
  },
  facts: {
    ro: ["Sfântul Calinic, episcopul său, i se spovedea lui — ucenicul devenise duhovnicul ierarhului."],
    en: ["His own bishop, St. Callinicus, chose him as confessor — the disciple became the hierarch's spiritual father."]
  }
},
{
  id: "visarion-toia", wiki: null, lat: 45.2288, lng: 23.3880,
  cat: "martyr", years: "1883–1951", feast: [10, 11], canon: 2025,
  name: { ro: "Sf. Cuv. Mc. Visarion de la Lainici", en: "St. Bessarion of Lainici, Martyr" },
  place: { ro: "Mănăstirea Lainici, Gorj", en: "Lainici Monastery, Gorj" },
  bio: {
    ro: "Stareț al Lainicilor, mort în temnițele comuniste, cinstit ca mucenic. A fost canonizat în 2025 împreună cu ceilalți mărturisitori ai secolului XX.",
    en: "An abbot of Lainici who died in communist prisons, honored as a martyr. He was canonized in 2025 with the other 20th-century confessors."
  },
  facts: {
    ro: ["Lainici are acum doi sfinți stareți — Irodion (sec. XIX) și Visarion (sec. XX)."],
    en: ["Lainici now has two sainted abbots — Herodion (19th c.) and Bessarion (20th c.)."]
  }
},

// ---------------- DOBROGEA ----------------
{
  id: "ioan-casian", wiki: "Ioan Casian", lat: 44.4600, lng: 28.3900,
  cat: "venerable", years: "c. 360–435", feast: [28, 2], canon: 1992,
  name: { ro: "Sf. Cuv. Ioan Casian", en: "St. John Cassian" },
  place: { ro: "Peștera Sf. Ioan Casian, Târgușor, Constanța", en: "St. John Cassian's Cave, Constanța county" },
  bio: {
    ro: "Născut în Dobrogea (Scythia Minor), a dus învățătura monahilor din Egipt în Apus, întemeind mănăstiri la Marsilia. Scrierile sale au modelat întreg monahismul european.",
    en: "Born in Dobrogea (Scythia Minor), he carried the wisdom of the Egyptian desert monks to the West, founding monasteries in Marseille. His writings shaped all of European monasticism."
  },
  facts: {
    ro: ["Sfântul Benedict, părintele monahismului apusean, cerea ca scrierile lui Casian să fie citite zilnic în mănăstiri.", "Este cinstit și de catolici, și de ortodocși."],
    en: ["St. Benedict required Cassian's writings to be read daily in his monasteries.", "He is venerated by both Orthodox and Catholics."]
  }
},
{
  id: "dionisie-exiguul", wiki: "Dionisie Exiguul", lat: 44.1730, lng: 28.6580,
  cat: "venerable", years: "c. 470–545", feast: [1, 9], canon: 2008,
  name: { ro: "Sf. Cuv. Dionisie Exiguul", en: "St. Dionysius Exiguus" },
  place: { ro: "Constanța (Tomis)", en: "Constanța (ancient Tomis)" },
  bio: {
    ro: "Călugăr dobrogean ajuns la Roma, supranumit «cel Smerit». A inventat numărarea anilor de la nașterea lui Hristos — era creștină (Anno Domini) folosită astăzi în toată lumea.",
    en: "A monk from Dobrogea who settled in Rome, called 'the Humble'. He invented counting years from the birth of Christ — the Anno Domini era the whole world uses today."
  },
  facts: {
    ro: ["De fiecare dată când scrii anul curent, folosești sistemul lui.", "A tradus în latină canoanele Sinoadelor și viața Sfântului Pahomie."],
    en: ["Every time you write today's year, you are using his system.", "He also translated the Church councils' canons into Latin."]
  }
},
{
  id: "bretanion", wiki: "Bretanion de Tomis", lat: 44.1740, lng: 28.6570,
  cat: "hierarch", years: "sec. IV", feast: [25, 1], canon: 1992,
  name: { ro: "Sf. Ier. Bretanion de Tomis", en: "St. Bretannion of Tomis" },
  place: { ro: "Constanța (Tomis)", en: "Constanța (ancient Tomis)" },
  bio: {
    ro: "Episcop al Tomisului, l-a înfruntat față în față pe împăratul arian Valens, refuzând să cedeze biserica ereziei. Exilat, a fost rechemat de teama revoltei poporului.",
    en: "Bishop of Tomis who defied the Arian emperor Valens to his face, refusing to surrender his church to heresy. Exiled, he was recalled for fear of a popular revolt."
  },
  facts: {
    ro: ["Confruntarea sa cu împăratul, în catedrala din Tomis, este descrisă de istoricii bizantini Sozomen și Teodoret."],
    en: ["His confrontation with the emperor is recorded by the Byzantine historians Sozomen and Theodoret."]
  }
},
{
  id: "niculitel", wiki: "Mucenicii de la Niculițel", lat: 45.1640, lng: 28.3960,
  cat: "martyr", years: "†c. 304", feast: [4, 6], canon: 1992,
  name: { ro: "Sf. Mc. Zotic, Atal, Camasie și Filip", en: "Sts. Zoticus, Attalus, Kamasis & Philip" },
  place: { ro: "Mănăstirea Cocoș, Niculițel, Tulcea", en: "Cocoș Monastery, Niculițel, Tulcea" },
  bio: {
    ro: "Martiri din vremea persecuțiilor lui Dioclețian, descoperiți în 1971 într-o criptă paleocreștină din secolul IV la Niculițel — una dintre cele mai importante descoperiri arheologice creștine din Europa.",
    en: "Martyrs of Diocletian's persecutions, discovered in 1971 in a 4th-century crypt at Niculițel — one of Europe's most important early Christian archaeological finds."
  },
  facts: {
    ro: ["Cripta avea numele martirilor zgâriate în tencuială, exact ca în vechile acte martirice.", "Au fost descoperiți întâmplător, după o ploaie torențială care a surpat dealul."],
    en: ["The crypt bore the martyrs' names scratched in plaster, matching ancient martyrdom records.", "They were found by accident after torrential rain collapsed a hillside."]
  }
},
{
  id: "epictet-astion", wiki: "Epictet și Astion", lat: 45.0260, lng: 29.2010,
  cat: "martyr", years: "†290", feast: [8, 7], canon: 2011,
  name: { ro: "Sf. Mc. Epictet și Astion", en: "Sts. Epictetus & Astion, Martyrs" },
  place: { ro: "Cetatea Halmyris, Murighiol, Tulcea", en: "Halmyris fortress, Murighiol, Tulcea" },
  bio: {
    ro: "Preotul Epictet și tânărul Astion, martirizați la Halmyris în 290, sunt cei mai vechi martiri cunoscuți cu numele de pe teritoriul României. Moaștele lor au fost regăsite în 2001 în bazilica cetății.",
    en: "Priest Epictetus and young Astion, martyred at Halmyris in 290, are the earliest martyrs known by name on Romanian soil. Their relics were rediscovered in 2001 in the fortress basilica."
  },
  facts: {
    ro: ["Moaștele lor au stat ascunse 1700 de ani sub ruinele cetății Halmyris, la gurile Dunării."],
    en: ["Their relics lay hidden for 1,700 years beneath the Danube-delta fortress of Halmyris."]
  }
},
{
  id: "sava-buzau", wiki: "Sava Gotul", lat: 45.1500, lng: 26.8200,
  cat: "martyr", years: "334–372", feast: [12, 4], canon: 1992,
  name: { ro: "Sf. Mc. Sava de la Buzău", en: "St. Sabbas the Goth" },
  place: { ro: "Buzău (râul Mousaios)", en: "Buzău (Mousaios river)" },
  bio: {
    ro: "Creștin din ținuturile gotice de la nord de Dunăre, înecat în râul Buzău în 372 pentru credința sa. Pătimirea lui este descrisă într-o scrisoare-document unică a comunității creștine locale.",
    en: "A Christian from the Gothic lands north of the Danube, drowned in the Buzău river in 372 for his faith. His martyrdom is described in a unique letter written by the local Christian community."
  },
  facts: {
    ro: ["«Pătimirea Sfântului Sava» este primul document scris care atestă creștinismul pe teritoriul României.", "Moaștele sale au fost trimise Sfântului Vasile cel Mare, în Capadocia."],
    en: ["The 'Passion of St. Sabbas' is the first written document attesting Christianity on Romanian territory.", "His relics were sent to St. Basil the Great in Cappadocia."]
  }
},

// ---------------- MOLDOVA (regiune) ----------------
{
  id: "parascheva", wiki: "Cuvioasa Parascheva", lat: 47.1585, lng: 27.5870,
  cat: "venerable", years: "sec. XI", feast: [14, 10], canon: 1955,
  name: { ro: "Sf. Cuv. Parascheva", en: "St. Parascheva of Iași" },
  place: { ro: "Catedrala Mitropolitană, Iași", en: "Metropolitan Cathedral, Iași" },
  bio: {
    ro: "Născută în Tracia, a trăit în asceză aspră încă din tinerețe. Moaștele ei, aduse la Iași în 1641 de domnitorul Vasile Lupu, sunt cel mai mare loc de pelerinaj din România.",
    en: "Born in Thrace, she embraced severe asceticism from her youth. Her relics, brought to Iași in 1641 by Prince Vasile Lupu, are Romania's greatest place of pilgrimage."
  },
  facts: {
    ro: ["De hramul ei, pe 14 octombrie, cozile pelerinilor la Iași depășesc adesea câțiva kilometri.", "Este ocrotitoarea Moldovei."],
    en: ["On her feast, October 14, pilgrim queues in Iași often stretch for kilometers.", "She is the patroness of Moldavia."]
  }
},
{
  id: "iosif-naniescu", wiki: "Iosif Naniescu", lat: 47.1592, lng: 27.5862,
  cat: "hierarch", years: "1818–1902", feast: [26, 1], canon: 2017,
  name: { ro: "Sf. Ier. Iosif cel Milostiv", en: "St. Joseph the Merciful" },
  place: { ro: "Iași", en: "Iași" },
  bio: {
    ro: "Mitropolit al Moldovei, a finalizat Catedrala Mitropolitană din Iași. Își dăruia săracilor aproape tot ce avea, murind la fel de sărac precum trăise.",
    en: "Metropolitan of Moldavia who completed the Iași Metropolitan Cathedral. He gave nearly everything he had to the poor, dying as poor as he had lived."
  },
  facts: {
    ro: ["I se spunea «milostivul» încă din timpul vieții; își nota datoriile față de săraci ca un contabil al milei."],
    en: ["He was nicknamed 'the Merciful' in his lifetime, keeping ledgers of his charity like an accountant of mercy."]
  }
},
{
  id: "blandina", wiki: null, lat: 47.1578, lng: 27.5878,
  cat: "confessor", years: "1906–1971", feast: [24, 5], canon: 2025,
  name: { ro: "Sf. Mărt. Blandina de la Iași", en: "St. Blandina of Iași" },
  place: { ro: "Iași", en: "Iași" },
  bio: {
    ro: "«Mama Blandina» Gobjilă, mărturisitoare din perioada comunistă, a fost deportată 15 ani în Siberia pentru credința ei, întorcându-se neînfrântă.",
    en: "'Mama Blandina' Gobjilă, a confessor of the communist era, was exiled to Siberia for 15 years for her faith and returned unbroken."
  },
  facts: {
    ro: ["A fost propusă la canonizare de mitropoliile Moldovei și Basarabiei împreună — de ambele maluri ale Prutului."],
    en: ["Her canonization was jointly proposed by the Churches on both banks of the Prut river."]
  }
},
{
  id: "ioan-suceava", wiki: "Ioan cel Nou de la Suceava", lat: 47.6480, lng: 26.2560,
  cat: "martyr", years: "†1330", feast: [2, 6], canon: 1950,
  name: { ro: "Sf. Mc. Ioan cel Nou de la Suceava", en: "St. John the New of Suceava" },
  place: { ro: "Mănăstirea Sf. Ioan cel Nou, Suceava", en: "St. John the New Monastery, Suceava" },
  bio: {
    ro: "Negustor creștin din Trapezunt, martirizat la Cetatea Albă pentru refuzul de a-și lepăda credința. Moaștele sale au fost aduse la Suceava în 1402, devenind ocrotitorul Moldovei de nord.",
    en: "A Christian merchant from Trebizond, martyred at Cetatea Albă for refusing to abandon his faith. His relics were brought to Suceava in 1402, making him patron of northern Moldavia."
  },
  facts: {
    ro: ["Aducerea moaștelor la Suceava în 1402 este una dintre primele mari procesiuni atestate în istoria Moldovei."],
    en: ["The 1402 translation of his relics is among the first great processions recorded in Moldavian history."]
  }
},
{
  id: "daniil", wiki: "Daniil Sihastrul", lat: 47.5170, lng: 25.8640,
  cat: "venerable", years: "†c. 1496", feast: [18, 12], canon: 1992,
  name: { ro: "Sf. Cuv. Daniil Sihastrul", en: "St. Daniel the Hesychast" },
  place: { ro: "Mănăstirea Voroneț, Suceava", en: "Voroneț Monastery, Suceava" },
  bio: {
    ro: "Cel mai vestit pustnic al Moldovei, duhovnicul lui Ștefan cel Mare. Chilia sa săpată în stâncă la Putna există și azi. La sfatul lui, Ștefan a ridicat mănăstirea Voroneț, unde sfântul este îngropat.",
    en: "Moldavia's most famous hermit and spiritual father of Stephen the Great. His rock-hewn cell at Putna still exists. On his advice Stephen built Voroneț Monastery, where the saint is buried."
  },
  facts: {
    ro: ["După înfrângerea de la Războieni, Ștefan cel Mare a venit la chilia lui; Daniil i-a poruncit să nu închine țara, prorocind biruința.", "Chilia lui de la Putna e săpată într-o singură stâncă."],
    en: ["After a defeat, Stephen the Great came to his cell; Daniel told him not to surrender, prophesying victory.", "His cell at Putna is carved into a single boulder."]
  }
},
{
  id: "stefan", wiki: "Ștefan cel Mare", lat: 47.8710, lng: 25.6020,
  cat: "royal", years: "1433–1504", feast: [2, 7], canon: 1992,
  name: { ro: "Sf. Vd. Ștefan cel Mare", en: "St. Stephen the Great" },
  place: { ro: "Mănăstirea Putna, Suceava", en: "Putna Monastery, Suceava" },
  bio: {
    ro: "Domn al Moldovei timp de 47 de ani, apărător al întregii creștinătăți împotriva expansiunii otomane. A ctitorit zeci de biserici și mănăstiri — tradiția spune câte una după fiecare biruință. Este îngropat la Putna.",
    en: "Prince of Moldavia for 47 years and defender of all Christendom against Ottoman expansion. He founded dozens of churches and monasteries — tradition says one after every victory. He is buried at Putna."
  },
  facts: {
    ro: ["Papa Sixtus al IV-lea l-a numit «Atletul lui Hristos».", "A câștigat 34 din cele 36 de bătălii purtate."],
    en: ["Pope Sixtus IV called him 'the Athlete of Christ'.", "He won 34 of his 36 battles."]
  }
},
{
  id: "leontie", wiki: "Leontie de la Rădăuți", lat: 47.8430, lng: 25.9180,
  cat: "venerable", years: "sec. XIV–XV", feast: [1, 7], canon: 1992,
  name: { ro: "Sf. Cuv. Leontie de la Rădăuți", en: "St. Leontius of Rădăuți" },
  place: { ro: "Mănăstirea Bogdana, Rădăuți", en: "Bogdana Monastery, Rădăuți" },
  bio: {
    ro: "Pustnic și apoi episcop de Rădăuți în vremea lui Alexandru cel Bun, vestit pentru darul vindecărilor. S-a retras la sfârșitul vieții în schima mare sub numele Lavrentie.",
    en: "Hermit and then Bishop of Rădăuți in the days of Alexander the Good, famed for his gift of healing. He ended his life as a great-schema monk under the name Lawrence."
  },
  facts: {
    ro: ["Biserica Bogdana, unde a slujit, este cea mai veche biserică de piatră din Moldova."],
    en: ["Bogdana church, where he served, is the oldest stone church in Moldavia."]
  }
},
{
  id: "dosoftei", wiki: "Dosoftei", lat: 47.4000, lng: 26.6100,
  cat: "hierarch", years: "1624–1693", feast: [13, 12], canon: 2005,
  name: { ro: "Sf. Ier. Dosoftei", en: "St. Dosoftei, Metropolitan" },
  place: { ro: "Mănăstirea Probota, Suceava", en: "Probota Monastery, Suceava" },
  bio: {
    ro: "Mitropolit al Moldovei și primul mare poet al limbii române — «Psaltirea în versuri» (1673). A murit în exil în Polonia, refuzând să-și trădeze Biserica. A fost tuns în monahism la Probota.",
    en: "Metropolitan of Moldavia and the first great poet of the Romanian language — his verse Psalter of 1673. He died in Polish exile, refusing to betray his Church. He took monastic vows at Probota."
  },
  facts: {
    ro: ["Psalmii lui versificați se cântă și azi ca colinde, fără ca mulți să știe cine i-a scris.", "Vorbea greaca, latina, slavona, polona și ucraineana."],
    en: ["His verse psalms are still sung today as Romanian carols.", "He spoke Greek, Latin, Church Slavonic, Polish and Ukrainian."]
  }
},
{
  id: "varlaam", wiki: "Varlaam Moțoc", lat: 47.1030, lng: 26.2200,
  cat: "hierarch", years: "c. 1585–1657", feast: [30, 8], canon: 2007,
  name: { ro: "Sf. Ier. Varlaam al Moldovei", en: "St. Varlaam of Moldavia" },
  place: { ro: "Mănăstirea Secu, Neamț", en: "Secu Monastery, Neamț" },
  bio: {
    ro: "Mitropolit al Moldovei, autorul «Cazaniei» din 1643 — «Carte românească de învățătură», prima mare carte tipărită în Moldova, care a circulat în toate provinciile românești.",
    en: "Metropolitan of Moldavia, author of the 1643 'Cazania' — the first major book printed in Moldavia, which circulated through all Romanian provinces and helped unify the language."
  },
  facts: {
    ro: ["În 1639 a fost unul dintre cei trei candidați la tronul de Patriarh ecumenic al Constantinopolului."],
    en: ["In 1639 he was one of three candidates for the throne of Ecumenical Patriarch of Constantinople."]
  }
},
{
  id: "ioan-rasca", wiki: null, lat: 47.3600, lng: 26.1800,
  cat: "hierarch", years: "sec. XVII", feast: [30, 8], canon: 2008,
  name: { ro: "Sf. Ier. Ioan de la Râșca și Secu", en: "St. John of Râșca and Secu" },
  place: { ro: "Mănăstirea Râșca, Suceava", en: "Râșca Monastery, Suceava" },
  bio: {
    ro: "Episcop al Hușilor și apoi al Romanului, supranumit «cel Milostiv», a viețuit în mănăstirile Râșca și Secu, fiind cinstit pentru asceza și milostenia sa.",
    en: "Bishop of Huși and later of Roman, called 'the Merciful', he lived at the Râșca and Secu monasteries and was revered for his asceticism and charity."
  },
  facts: {
    ro: ["Era rudă cu mitropolitul Varlaam și a fost călugărit tot la Secu."],
    en: ["He was a relative of Metropolitan Varlaam and was also tonsured at Secu."]
  }
},
{
  id: "paisie-neamt", wiki: "Paisie de la Neamț", lat: 47.2600, lng: 26.2000,
  cat: "venerable", years: "1722–1794", feast: [15, 11], canon: 1992,
  name: { ro: "Sf. Cuv. Paisie de la Neamț", en: "St. Paisius Velichkovsky" },
  place: { ro: "Mănăstirea Neamț", en: "Neamț Monastery" },
  bio: {
    ro: "Stareț ucrainean al marii lavre de la Neamț, a tradus Filocalia în slavonă și a pornit o înnoire isihastă care s-a întins din Carpați până în toată Rusia, cu mii de ucenici.",
    en: "Ukrainian-born abbot of the great Neamț Monastery, he translated the Philokalia into Slavonic and sparked a hesychast revival that spread from the Carpathians across all of Russia."
  },
  facts: {
    ro: ["Obștea sa de la Neamț număra peste 700 de monahi de peste 20 de naționalități.", "Starețul Zosima din «Frații Karamazov» de Dostoievski descinde duhovnicește din mișcarea paisiană."],
    en: ["His Neamț community had over 700 monks of more than 20 nationalities.", "Dostoevsky's Elder Zosima descends spiritually from the Paisian revival."]
  }
},
{
  id: "ioan-hozevitul", wiki: "Ioan Iacob Hozevitul", lat: 47.2610, lng: 26.2012,
  cat: "venerable", years: "1913–1960", feast: [5, 8], canon: 1992,
  name: { ro: "Sf. Cuv. Ioan Iacob Hozevitul", en: "St. John Jacob of Neamț (the Chozebite)" },
  place: { ro: "Mănăstirea Neamț (moaștele la Hozeva, Israel)", en: "Neamț Monastery (relics at Choziba, Israel)" },
  bio: {
    ro: "Călugăr de la Neamț plecat în Țara Sfântă, a sihăstrit într-o peșteră din pustiul Hozeva, scriind poezii duhovnicești. Trupul său a fost aflat întreg și nestricat în 1980.",
    en: "A monk of Neamț who left for the Holy Land, he lived as a hermit in a cave in the Wadi Qelt desert, writing spiritual poetry. His body was found incorrupt in 1980."
  },
  facts: {
    ro: ["Moaștele sale întregi pot fi văzute și azi la mănăstirea Sf. Gheorghe Hozevitul, lângă Ierihon.", "Orfan de ambii părinți, a fost crescut de bunica sa."],
    en: ["His incorrupt relics can be seen today at St. George of Choziba monastery near Jericho.", "Orphaned of both parents, he was raised by his grandmother."]
  }
},
{
  id: "cleopa", wiki: "Cleopa Ilie", lat: 47.1170, lng: 26.2050,
  cat: "venerable", years: "1912–1998", feast: [2, 12], canon: 2025,
  name: { ro: "Sf. Cuv. Cleopa de la Sihăstria", en: "St. Cleopas of Sihăstria" },
  place: { ro: "Mănăstirea Sihăstria, Neamț", en: "Sihăstria Monastery, Neamț" },
  bio: {
    ro: "Cel mai cunoscut duhovnic român al secolului XX. Urmărit de Securitate, s-a ascuns ani întregi în munți. La Sihăstria primea zilnic sute de pelerini, întâmpinându-i cu «Mânca-v-ar Raiul!».",
    en: "The best-known Romanian spiritual father of the 20th century. Hunted by the Securitate, he hid for years in the mountains. At Sihăstria he received hundreds of pilgrims daily, greeting them with 'May Paradise eat you up!'"
  },
  facts: {
    ro: ["Înainte de călugărie a fost cioban la oile mănăstirii — și spunea că acolo a învățat teologia.", "S-a ascuns aproape 10 ani în pădurile Neamțului, trăind într-un bordei."],
    en: ["Before becoming a monk he was the monastery's shepherd — where, he said, he learned theology.", "He spent nearly 10 years hiding in forest dugouts."]
  }
},
{
  id: "paisie-olaru", wiki: "Paisie Olaru", lat: 47.1163, lng: 26.2042,
  cat: "venerable", years: "1897–1990", feast: [2, 12], canon: 2025,
  name: { ro: "Sf. Cuv. Paisie de la Sihăstria", en: "St. Paisius (Olaru) of Sihăstria" },
  place: { ro: "Mănăstirea Sihăstria, Neamț", en: "Sihăstria Monastery, Neamț" },
  bio: {
    ro: "Duhovnicul Sihăstriei și al părintelui Cleopa, vestit pentru blândețea sa. Binecuvântarea lui de rămas-bun — «să ne întâlnim la ușa raiului» — a devenit proverbială.",
    en: "Spiritual father of Sihăstria and of St. Cleopas himself, famed for his gentleness. His parting blessing — 'may we meet at the gate of Paradise' — became proverbial."
  },
  facts: {
    ro: ["A fost duhovnicul a trei sfinți: Cleopa Ilie, Ioan Iacob Hozevitul l-a cunoscut, iar mii de credincioși îl numeau simplu «Părintele Paisie»."],
    en: ["He heard the confessions of saints — including St. Cleopas — and of thousands who knew him simply as 'Father Paisius'."]
  }
},
{
  id: "teodora", wiki: "Teodora de la Sihla", lat: 47.1230, lng: 26.1800,
  cat: "venerable", years: "sec. XVII", feast: [7, 8], canon: 1992,
  name: { ro: "Sf. Cuv. Teodora de la Sihla", en: "St. Theodora of Sihla" },
  place: { ro: "Schitul Sihla, Neamț", en: "Sihla Hermitage, Neamț" },
  bio: {
    ro: "Prima femeie canonizată de Biserica Ortodoxă Română. A pustnicit zeci de ani într-o peșteră la Sihla, hrănită — spune tradiția — de păsările cerului, care îi aduceau firimituri de la trapeza schitului.",
    en: "The first woman canonized by the Romanian Orthodox Church. She lived for decades as a hermit in a cave at Sihla, fed — tradition says — by birds bringing crumbs from the hermitage refectory."
  },
  facts: {
    ro: ["Peștera ei de la Sihla poate fi vizitată și azi.", "Moaștele i-au fost duse la Lavra Pecerska din Kiev, unde se află și acum, ca «Teodora din Carpați»."],
    en: ["Her cave at Sihla can still be visited.", "Her relics rest at the Kyiv Caves Lavra, labeled 'Theodora of the Carpathians'."]
  }
},
{
  id: "iosif-varatec", wiki: "Iosif de la Văratec", lat: 47.1300, lng: 26.3300,
  cat: "venerable", years: "1750–1828", feast: [16, 8], canon: 2008,
  name: { ro: "Sf. Cuv. Iosif de la Văratec", en: "St. Joseph of Văratec" },
  place: { ro: "Mănăstirea Văratec, Neamț", en: "Văratec Monastery, Neamț" },
  bio: {
    ro: "Duhovnicul și ctitorul duhovnicesc al Văratecului, cea mai mare mănăstire de maici din România. Ucenic al marilor isihaști, a îndrumat sute de monahii.",
    en: "Spiritual founder of Văratec, Romania's largest convent. A disciple of the great hesychasts, he guided hundreds of nuns."
  },
  facts: {
    ro: ["Văratecul, pe care l-a păstorit, avea să devină cea mai mare mănăstire de maici din țară, cu peste 400 de viețuitoare."],
    en: ["Văratec grew into the country's largest convent, with over 400 nuns."]
  }
},
{
  id: "nazaria", wiki: null, lat: 47.1308, lng: 26.3310,
  cat: "venerable", years: "sec. XVIII–XIX", feast: [17, 8], canon: 2025,
  name: { ro: "Sf. Cuv. Nazaria de la Văratec", en: "St. Nazaria of Văratec" },
  place: { ro: "Mănăstirea Văratec, Neamț", en: "Văratec Monastery, Neamț" },
  bio: {
    ro: "Prima stareță a Văratecului, ucenică a Sfinților Vasile de la Poiana Mărului, Paisie de la Neamț și Iosif de la Văratec.",
    en: "First abbess of Văratec, disciple of Sts. Basil of Poiana Mărului, Paisius of Neamț and Joseph of Văratec."
  },
  facts: {
    ro: ["A fost canonizată în 2025 împreună cu alte două maici de la Văratec — Olimpiada și Elisabeta."],
    en: ["She was canonized in 2025 together with two other Văratec nuns — Olimpiada and Elisabeta."]
  }
},
{
  id: "olimpiada", wiki: null, lat: 47.1294, lng: 26.3292,
  cat: "venerable", years: "1757–1842", feast: [17, 8], canon: 2025,
  name: { ro: "Sf. Cuv. Olimpiada de la Văratec", en: "St. Olimpiada of Văratec" },
  place: { ro: "Mănăstirea Văratec, Neamț", en: "Văratec Monastery, Neamț" },
  bio: {
    ro: "Ctitoră și binefăcătoare a Văratecului, ucenică a Sfântului Paisie de la Neamț, a întemeiat împreună cu Nazaria obștea de maici.",
    en: "Founder and benefactor of Văratec, disciple of St. Paisius of Neamț; with Nazaria she established the convent community."
  },
  facts: {
    ro: ["Femeile-ctitor de la Văratec au fost recunoscute ca sfinte abia după două secole."],
    en: ["Văratec's founding women were recognized as saints only after two centuries."]
  }
},
{
  id: "safta", wiki: "Safta Brâncoveanu", lat: 47.1302, lng: 26.3318,
  cat: "venerable", years: "1776–1857", feast: [17, 8], canon: 2025,
  name: { ro: "Sf. Cuv. Elisabeta (Safta Brâncoveanu)", en: "St. Elisabeth (Safta Brâncoveanu)" },
  place: { ro: "Mănăstirea Văratec, Neamț", en: "Văratec Monastery, Neamț" },
  bio: {
    ro: "Boieroaică din neamul Brâncovenilor, a ctitorit spitalul Brâncovenesc din București, apoi și-a împărțit averea săracilor și s-a călugărit la Văratec.",
    en: "A noblewoman of the Brâncoveanu line, she founded the Brâncovenesc Hospital in Bucharest, then gave her wealth to the poor and became a nun at Văratec."
  },
  facts: {
    ro: ["Spitalul ctitorit de ea a funcționat peste 140 de ani, până la demolarea sa de către regimul Ceaușescu în 1984."],
    en: ["Her hospital served Bucharest for over 140 years, until the Ceaușescu regime demolished it in 1984."]
  }
},
{
  id: "maura", wiki: null, lat: 46.9700, lng: 25.9500,
  cat: "venerable", years: "sec. XVII–XVIII", feast: [4, 5], canon: 2025,
  name: { ro: "Sf. Cuv. Maura de la Ceahlău", en: "St. Maura of Mount Ceahlău" },
  place: { ro: "Muntele Ceahlău, Neamț", en: "Mount Ceahlău, Neamț" },
  bio: {
    ro: "Mare sihastră de pe muntele Ceahlău, «Athosul românesc», a trăit în rugăciune desăvârșită în sălbăticia muntelui.",
    en: "A great hermitess of Mount Ceahlău, 'the Romanian Athos', who lived in perfect prayer in the mountain wilderness."
  },
  facts: {
    ro: ["Ceahlăul este singurul munte din România cu propriul hram, sărbătorit ca un sfânt — pe 6 august."],
    en: ["Ceahlău is the only mountain in Romania with its own feast day, celebrated like a saint — August 6."]
  }
},
{
  id: "gheorghe-pelerinul", wiki: "Gheorghe Lazăr (pelerin)", lat: 46.9280, lng: 26.3710,
  cat: "venerable", years: "1846–1916", feast: [17, 8], canon: 2017,
  name: { ro: "Sf. Gheorghe Pelerinul", en: "St. George the Pilgrim" },
  place: { ro: "Piatra Neamț", en: "Piatra Neamț" },
  bio: {
    ro: "Țăran ardelean plecat pelerin la Ierusalim, a trăit apoi ca un ascet desăvârșit pe străzile din Piatra Neamț, desculț iarna și vara, hrănindu-se din milostenie pe care o împărțea mai departe săracilor.",
    en: "A Transylvanian peasant who walked to Jerusalem as a pilgrim, then lived as a perfect ascetic on the streets of Piatra Neamț, barefoot summer and winter, sharing all alms he received with the poor."
  },
  facts: {
    ro: ["Scriitorul Alexandru Vlahuță i-a dedicat un portret celebru, «Moș Gheorghe la Ierusalim».", "Dormea afară, iarna, la -20 de grade."],
    en: ["The writer Alexandru Vlahuță dedicated a famous literary portrait to him.", "He slept outdoors even in -20°C winters."]
  }
},
{
  id: "antipa", wiki: "Antipa de la Calapodești", lat: 46.3500, lng: 27.2500,
  cat: "venerable", years: "1816–1882", feast: [10, 1], canon: 1992,
  name: { ro: "Sf. Cuv. Antipa de la Calapodești", en: "St. Antipas of Calapodești" },
  place: { ro: "Calapodești, Bacău", en: "Calapodești, Bacău county" },
  bio: {
    ro: "Sihastru moldovean ajuns la Athos și apoi la mănăstirea Valaam din nordul Rusiei, unde a uimit pe toți cu asceza lui. Este primul român trecut în sinaxarele rusești.",
    en: "A Moldavian hermit who reached Mount Athos and then Valaam Monastery in northern Russia, astonishing all with his asceticism. He was the first Romanian entered in Russian synaxaria."
  },
  facts: {
    ro: ["A fost cinstit ca sfânt în Rusia înainte să fie canonizat oficial în România."],
    en: ["He was venerated as a saint in Russia before his official Romanian canonization."]
  }
},
{
  id: "onufrie", wiki: "Onufrie de la Vorona", lat: 47.6000, lng: 26.6300,
  cat: "venerable", years: "1700–1789", feast: [9, 9], canon: 2005,
  name: { ro: "Sf. Cuv. Onufrie de la Vorona", en: "St. Onuphrius of Vorona" },
  place: { ro: "Sihăstria Voronei, Botoșani", en: "Vorona Hermitage, Botoșani" },
  bio: {
    ro: "Fost dregător rus, a lăsat totul pentru pustnicie în codrii Voronei, unde a trăit 25 de ani într-o peșteră, fiind prieten duhovnicesc al Sfântului Paisie de la Neamț.",
    en: "A former Russian official who left everything for the Vorona forests, living 25 years in a cave; he was a spiritual friend of St. Paisius of Neamț."
  },
  facts: {
    ro: ["Sfântul Paisie de la Neamț îl cinstea atât de mult încât i-a păstrat craniul în chilia sa, după obiceiul athonit."],
    en: ["St. Paisius honored him so much he kept his skull in his cell, after the Athonite custom."]
  }
},
{
  id: "vasile-poiana", wiki: "Vasile de la Poiana Mărului", lat: 45.5500, lng: 26.7000,
  cat: "venerable", years: "1692–1767", feast: [25, 4], canon: 2003,
  name: { ro: "Sf. Cuv. Vasile de la Poiana Mărului", en: "St. Basil of Poiana Mărului" },
  place: { ro: "Schitul Poiana Mărului, Buzău", en: "Poiana Mărului Hermitage, Buzău" },
  bio: {
    ro: "Mare dascăl al rugăciunii lui Iisus, starețul schitului Poiana Mărului și părintele duhovnicesc al Sfântului Paisie de la Neamț, pe care l-a tuns în monahism la Athos.",
    en: "A great teacher of the Jesus Prayer, abbot of Poiana Mărului and spiritual father of St. Paisius Velichkovsky, whom he tonsured on Mount Athos."
  },
  facts: {
    ro: ["Din școala lui duhovnicească se trag, prin Paisie, marile filiații isihaste din România și Rusia."],
    en: ["Through Paisius, his school of prayer seeded the great hesychast lineages of Romania and Russia."]
  }
},
{
  id: "teodosie-brazi", wiki: "Teodosie de la Brazi", lat: 45.9050, lng: 27.0800,
  cat: "martyr", years: "†1694", feast: [22, 9], canon: 2003,
  name: { ro: "Sf. Ier. Mc. Teodosie de la Brazi", en: "St. Theodosius of Brazi, Martyr" },
  place: { ro: "Mănăstirea Brazi, Panciu, Vrancea", en: "Brazi Monastery, Panciu, Vrancea" },
  bio: {
    ro: "Mitropolit al Moldovei, ucis de tătari în 1694 la mănăstirea Brazi pentru că nu a vrut să le predea odoarele bisericii. Moaștele sale au fost descoperite în 1842.",
    en: "Metropolitan of Moldavia, killed by Tatar raiders at Brazi Monastery in 1694 for refusing to surrender the church treasures. His relics were found in 1842."
  },
  facts: {
    ro: ["Mănăstirea Brazi, distrusă de cutremurul din 1977, a fost rezidită în jurul mormântului său."],
    en: ["Brazi Monastery, destroyed by the 1977 earthquake, was rebuilt around his tomb."]
  }
},

// ---------------- TRANSILVANIA & BANAT ----------------
{
  id: "iosif-partos", wiki: "Iosif cel Nou de la Partoș", lat: 45.7510, lng: 21.2240,
  cat: "hierarch", years: "1568–1656", feast: [15, 9], canon: 1950,
  name: { ro: "Sf. Ier. Iosif cel Nou de la Partoș", en: "St. Joseph the New of Partoș" },
  place: { ro: "Catedrala Mitropolitană, Timișoara", en: "Metropolitan Cathedral, Timișoara" },
  bio: {
    ro: "Mitropolit al Timișoarei la 82 de ani, după o viață de monah athonit. Ocrotitorul Banatului; moaștele sale odihnesc în catedrala din Timișoara. Tradiția spune că a oprit prin rugăciune un mare incendiu.",
    en: "Became Metropolitan of Timișoara at 82, after a life as an Athonite monk. Patron of the Banat region, his relics rest in Timișoara's cathedral. Tradition says his prayer halted a great fire."
  },
  facts: {
    ro: ["Este ocrotitorul pompierilor din România, datorită minunii opririi incendiului din Timișoara."],
    en: ["He is the patron saint of Romanian firefighters, after the miracle of the Timișoara fire."]
  }
},
{
  id: "calistrat", wiki: null, lat: 45.6500, lng: 21.1700,
  cat: "venerable", years: "1901–1974", feast: [10, 5], canon: 2025,
  name: { ro: "Sf. Cuv. Calistrat de la Timișeni", en: "St. Callistratus of Timișeni" },
  place: { ro: "Mănăstirea Timișeni-Șag, Timiș", en: "Timișeni-Șag Monastery, Timiș" },
  bio: {
    ro: "Arhimandritul Calistrat Bobu, duhovnic al Banatului, a îndrumat obștea de la Timișeni și mii de credincioși în anii grei ai comunismului.",
    en: "Archimandrite Callistratus Bobu, spiritual father of the Banat, guided the Timișeni community and thousands of faithful through the hard communist years."
  },
  facts: {
    ro: ["Este primul sfânt legat de mănăstirea Timișeni, singura mare mănăstire din câmpia Banatului."],
    en: ["He is the first saint linked to Timișeni, the main monastery of the Banat plain."]
  }
},
{
  id: "ilarion-felea", wiki: "Ilarion Felea", lat: 46.1750, lng: 21.3120,
  cat: "martyr", years: "1903–1961", feast: [18, 9], canon: 2025,
  name: { ro: "Sf. Sfințit Mc. Ilarion Felea", en: "St. Hilarion Felea, Hieromartyr" },
  place: { ro: "Arad", en: "Arad" },
  bio: {
    ro: "Preot și profesor de teologie la Arad, autor al monumentalei lucrări «Spre Tabor». A murit în închisoarea Aiud în 1961, condamnat pentru predicile și scrierile sale.",
    en: "Priest and theology professor in Arad, author of the monumental 'Toward Tabor'. He died in Aiud prison in 1961, condemned for his sermons and writings."
  },
  facts: {
    ro: ["Și-a scris opera principală știind că nu va putea fi publicată; a apărut abia după 1990."],
    en: ["He wrote his main work knowing it could not be published; it appeared only after 1990."]
  }
},
{
  id: "iorest", wiki: "Ilie Iorest", lat: 46.0680, lng: 23.5700,
  cat: "hierarch", years: "†1678", feast: [24, 4], canon: 1955,
  name: { ro: "Sf. Ier. Mărt. Ilie Iorest", en: "St. Elijah Iorest, Confessor" },
  place: { ro: "Alba Iulia", en: "Alba Iulia" },
  bio: {
    ro: "Mitropolit al Transilvaniei, întemnițat de principii calvini pentru apărarea Ortodoxiei. Eliberat pe cauțiune plătită de credincioși, și-a sfârșit viața în Moldova.",
    en: "Metropolitan of Transylvania, imprisoned by the Calvinist princes for defending Orthodoxy. Freed on bail paid by his faithful, he ended his life in Moldavia."
  },
  facts: {
    ro: ["Țăranii moldoveni au plătit 1000 de taleri — o avere — pentru răscumpărarea lui din temniță."],
    en: ["Moldavian peasants paid 1,000 thalers — a fortune — to ransom him from prison."]
  }
},
{
  id: "sava-brancovici", wiki: "Sava Brancovici", lat: 46.0686, lng: 23.5710,
  cat: "hierarch", years: "c. 1620–1683", feast: [24, 4], canon: 1955,
  name: { ro: "Sf. Ier. Mărt. Sava Brancovici", en: "St. Sava Brancovici, Confessor" },
  place: { ro: "Alba Iulia", en: "Alba Iulia" },
  bio: {
    ro: "Mitropolit al Transilvaniei dintr-o veche familie sârbească, întemnițat și torturat pentru refuzul de a calviniza Biserica românească.",
    en: "Metropolitan of Transylvania from an old Serbian family, imprisoned and tortured for refusing to Calvinize the Romanian Church."
  },
  facts: {
    ro: ["Fratele său a scris o cronică ce rămâne un izvor de bază pentru istoria românilor ardeleni."],
    en: ["His brother's chronicle remains a key source for Transylvanian Romanian history."]
  }
},
{
  id: "simion-stefan", wiki: "Simion Ștefan", lat: 46.0674, lng: 23.5692,
  cat: "hierarch", years: "†1656", feast: [24, 4], canon: 2011,
  name: { ro: "Sf. Ier. Simion Ștefan", en: "St. Simion Ștefan" },
  place: { ro: "Alba Iulia", en: "Alba Iulia" },
  bio: {
    ro: "Mitropolit al Transilvaniei, a tipărit în 1648 Noul Testament de la Bălgrad — prima traducere integrală a Noului Testament în limba română.",
    en: "Metropolitan of Transylvania who in 1648 printed the Bălgrad New Testament — the first complete New Testament translation into Romanian."
  },
  facts: {
    ro: ["În prefață a scris celebra comparație: cuvintele trebuie să fie ca banii — buni peste tot, înțelese de toți românii."],
    en: ["In its preface he wrote that words should be like coins — valid everywhere, understood by all Romanians."]
  }
},
{
  id: "visarion-sarai", wiki: "Visarion Sarai", lat: 45.8830, lng: 22.9000,
  cat: "martyr", years: "1714–c. 1744", feast: [21, 10], canon: 1955,
  name: { ro: "Sf. Cuv. Mc. Visarion Sarai", en: "St. Bessarion Sarai, Martyr" },
  place: { ro: "Deva (a propovăduit în sudul Transilvaniei)", en: "Deva (preached across southern Transylvania)" },
  bio: {
    ro: "Călugăr de origine bosniacă, a străbătut Transilvania în 1744 chemând poporul la apărarea Ortodoxiei împotriva uniației. Arestat, a murit în temnița de la Kufstein.",
    en: "A monk of Bosnian origin who crossed Transylvania in 1744 calling the people to defend Orthodoxy. Arrested, he died in the Kufstein fortress prison in the Alps."
  },
  facts: {
    ro: ["Predicile lui au stârnit un val de revenire la Ortodoxie atât de mare încât a alarmat Curtea de la Viena."],
    en: ["His preaching caused such a return to Orthodoxy that it alarmed the Viennese Court."]
  }
},
{
  id: "sofronie", wiki: "Sofronie de la Cioara", lat: 45.9500, lng: 23.3000,
  cat: "venerable", years: "sec. XVIII", feast: [21, 10], canon: 1955,
  name: { ro: "Sf. Cuv. Sofronie de la Cioara", en: "St. Sophronius of Cioara" },
  place: { ro: "Săliștea (Cioara), Alba", en: "Săliștea (Cioara), Alba county" },
  bio: {
    ro: "Ieromonah ardelean, a condus în 1759-1761 marea mișcare de apărare a Ortodoxiei transilvănene, care a dus la recunoașterea oficială a credinței ortodoxe în imperiu.",
    en: "A Transylvanian hieromonk who led the great 1759-1761 movement defending Orthodoxy, which forced its official recognition in the Habsburg empire."
  },
  facts: {
    ro: ["Sinodul convocat de el la Alba Iulia în 1761 a fost numit «cea mai îndrăzneață adunare românească a veacului»."],
    en: ["The synod he convened at Alba Iulia in 1761 was called the boldest Romanian assembly of its century."]
  }
},
{
  id: "oprea", wiki: "Oprea Miclăuș", lat: 45.7930, lng: 23.8880,
  cat: "martyr", years: "sec. XVIII", feast: [21, 10], canon: 1955,
  name: { ro: "Sf. Mc. Oprea Miclăuș", en: "St. Oprea Miclăuș, Martyr" },
  place: { ro: "Săliște, Sibiu", en: "Săliște, Sibiu county" },
  bio: {
    ro: "Țăran din Săliștea Sibiului, a dus de trei ori la Viena plângerile românilor ortodocși. Întemnițat la Kufstein, a murit în lanțuri, mărturisitor al credinței strămoșești.",
    en: "A peasant from Săliște who three times carried the Orthodox Romanians' petitions to Vienna. Imprisoned at Kufstein, he died in chains as a confessor of his ancestral faith."
  },
  facts: {
    ro: ["Un simplu țăran a ajuns de trei ori în audiență la curtea imperială — și a plătit cu viața."],
    en: ["A simple peasant reached the imperial court three times — and paid with his life."]
  }
},
{
  id: "saguna", wiki: "Andrei Șaguna", lat: 45.7000, lng: 24.0800,
  cat: "hierarch", years: "1808–1873", feast: [30, 11], canon: 2011,
  name: { ro: "Sf. Ier. Andrei Șaguna", en: "St. Andrei Șaguna" },
  place: { ro: "Rășinari, Sibiu (mormântul)", en: "Rășinari, Sibiu (his tomb)" },
  bio: {
    ro: "Mitropolitul Ardealului, a reînființat Mitropolia ortodoxă a Transilvaniei, a întemeiat sute de școli românești, ziarul «Telegraful Român» și gimnaziul din Brașov care îi poartă numele.",
    en: "Metropolitan of Transylvania who restored its Orthodox Metropolis, founded hundreds of Romanian schools, the 'Telegraful Român' newspaper and the Brașov high school bearing his name."
  },
  facts: {
    ro: ["Statutul său bisericesc din 1868 a introdus participarea laicilor la conducerea Bisericii — o premieră în lumea ortodoxă.", "S-a născut la Miskolc, în Ungaria, dintr-o familie aromână."],
    en: ["His 1868 church statute pioneered lay participation in Orthodox Church governance.", "He was born in Miskolc, Hungary, to an Aromanian family."]
  }
},
{
  id: "anastasia-saguna", wiki: null, lat: 45.7008, lng: 24.0810,
  cat: "venerable", years: "1785–1836", feast: [1, 12], canon: 2025,
  name: { ro: "Sf. Anastasia Șaguna", en: "St. Anastasia Șaguna" },
  place: { ro: "Rășinari, Sibiu", en: "Rășinari, Sibiu county" },
  bio: {
    ro: "Mama Sfântului Andrei Șaguna. Văduvă săracă, a luptat ani întregi, până la împărat, ca să-și păstreze copiii în credința ortodoxă.",
    en: "Mother of St. Andrei Șaguna. A poor widow, she fought for years — up to the emperor himself — to keep her children in the Orthodox faith."
  },
  facts: {
    ro: ["Este prăznuită pe 1 decembrie, a doua zi după fiul ei — mama și fiul, sfinți în zile consecutive."],
    en: ["Her feast falls the day after her son's — mother and son, saints on consecutive days."]
  }
},
{
  id: "ioan-prislop", wiki: "Ioan de la Prislop", lat: 45.6200, lng: 22.8700,
  cat: "venerable", years: "sec. XV–XVI", feast: [13, 9], canon: 1992,
  name: { ro: "Sf. Cuv. Ioan de la Prislop", en: "St. John of Prislop" },
  place: { ro: "Mănăstirea Prislop, Hunedoara", en: "Prislop Monastery, Hunedoara" },
  bio: {
    ro: "Sihastru din Țara Hațegului, și-a săpat singur chilia în stânca de deasupra mănăstirii Prislop, unde a trăit în desăvârșită rugăciune.",
    en: "A hermit of the Hațeg country who carved his own cell into the cliff above Prislop Monastery, living there in perfect prayer."
  },
  facts: {
    ro: ["Chilia lui din stâncă, «casa sfântului», se vede și azi lângă mănăstire.", "A fost ucis din greșeală de doi vânători, spune tradiția."],
    en: ["His rock-cut cell can still be seen near the monastery.", "Tradition says he was accidentally shot by hunters."]
  }
},
{
  id: "arsenie-boca", wiki: "Arsenie Boca", lat: 45.6208, lng: 22.8712,
  cat: "confessor", years: "1910–1989", feast: [28, 11], canon: 2025,
  name: { ro: "Sf. Cuv. Mărt. Arsenie de la Prislop", en: "St. Arsenius of Prislop (Arsenie Boca)" },
  place: { ro: "Mănăstirea Prislop, Hunedoara", en: "Prislop Monastery, Hunedoara" },
  bio: {
    ro: "Cel mai căutat duhovnic român al secolului XX, stareț la Sâmbăta și Prislop, pictor și teolog. Persecutat și anchetat ani la rând de Securitate, i s-a interzis să mai slujească. Mormântul său de la Prislop atrage milioane de pelerini.",
    en: "The most sought-after Romanian spiritual father of the 20th century, abbot at Sâmbăta and Prislop, painter and theologian. Persecuted for years by the Securitate, he was banned from priestly service. His grave at Prislop draws millions of pilgrims."
  },
  facts: {
    ro: ["Canonizarea sa, pe 4 februarie 2025, a fost probabil cea mai așteptată din istoria Bisericii românești.", "A pictat biserica Drăgănescu de lângă București, numită «Capela Sixtină a Ortodoxiei românești»."],
    en: ["His 2025 canonization was perhaps the most anticipated in Romanian church history.", "He painted the Drăgănescu church, called 'the Sistine Chapel of Romanian Orthodoxy'."]
  }
},
{
  id: "serafim-sambata", wiki: null, lat: 45.7000, lng: 24.7900,
  cat: "confessor", years: "1912–1990", feast: [20, 12], canon: 2025,
  name: { ro: "Sf. Cuv. Mărt. Serafim de la Sâmbăta", en: "St. Seraphim of Sâmbăta" },
  place: { ro: "Mănăstirea Brâncoveanu, Sâmbăta de Sus, Brașov", en: "Brâncoveanu Monastery, Sâmbăta de Sus" },
  bio: {
    ro: "Părintele Serafim Popescu, numit «cel Răbdător», a slujit decenii la mănăstirea Brâncoveanu de la Sâmbăta de Sus, purtând cu blândețe crucea supravegherii și îngrădirilor comuniste.",
    en: "Father Seraphim Popescu, called 'the Enduring', served for decades at the Brâncoveanu Monastery of Sâmbăta de Sus, gently bearing communist surveillance and restrictions."
  },
  facts: {
    ro: ["A fost prieten și împreună-slujitor cu Sfântul Arsenie Boca, la Sâmbăta."],
    en: ["He was a friend and fellow servant of St. Arsenie Boca at Sâmbăta."]
  }
},
{
  id: "ghelasie", wiki: "Ghelasie de la Râmeț", lat: 46.3050, lng: 23.4650,
  cat: "hierarch", years: "sec. XIV", feast: [30, 6], canon: 1992,
  name: { ro: "Sf. Ier. Ghelasie de la Râmeț", en: "St. Gelasius of Râmeț" },
  place: { ro: "Mănăstirea Râmeț, Alba", en: "Râmeț Monastery, Alba" },
  bio: {
    ro: "Arhiepiscop din Munții Trascăului, atestat de o inscripție din 1377 în biserica de la Râmeț. Craniul său, păstrat la mănăstire, este izvor de vindecări.",
    en: "An archbishop of the Trascău Mountains, attested by a 1377 inscription in the Râmeț church. His skull, kept at the monastery, is a source of healings."
  },
  facts: {
    ro: ["Inscripția care îl pomenește, descoperită sub straturi de var în 1975, e una dintre cele mai vechi mărturii despre ierarhia ortodoxă din Transilvania."],
    en: ["The inscription naming him, found under whitewash in 1975, is among the oldest proofs of Orthodox hierarchy in Transylvania."]
  }
},
{
  id: "dometie", wiki: "Dometie Manolache", lat: 46.3058, lng: 23.4660,
  cat: "venerable", years: "1924–1975", feast: [6, 7], canon: 2025,
  name: { ro: "Sf. Cuv. Dometie cel Milostiv", en: "St. Dometius the Merciful" },
  place: { ro: "Mănăstirea Râmeț, Alba", en: "Râmeț Monastery, Alba" },
  bio: {
    ro: "Duhovnicul care a reînviat mănăstirea Râmeț în plin comunism, ocrotind obștea de maici alungată de autorități. A murit istovit de slujire, la doar 51 de ani.",
    en: "The spiritual father who revived Râmeț Monastery under communism, protecting its community of nuns when the authorities expelled them. He died worn out by service, at only 51."
  },
  facts: {
    ro: ["Mama sa, Filotimia, a fost canonizată odată cu el în 2025 — și e îngropată tot la Râmeț."],
    en: ["His mother Filotimia was canonized alongside him in 2025 — and is buried at Râmeț too."]
  }
},
{
  id: "filotimia", wiki: null, lat: 46.3042, lng: 23.4642,
  cat: "venerable", years: "1896–1989", feast: [6, 7], canon: 2025,
  name: { ro: "Sf. Cuv. Filotimia de la Râmeț", en: "St. Filotimia of Râmeț" },
  place: { ro: "Mănăstirea Râmeț, Alba", en: "Râmeț Monastery, Alba" },
  bio: {
    ro: "Mama Sfântului Dometie, călugărită la Râmeț, unde și-a urmat fiul, slujind obștea cu smerenie până la adânci bătrâneți.",
    en: "Mother of St. Dometius, she became a nun at Râmeț, following her son and humbly serving the community into old age."
  },
  facts: {
    ro: ["Mamă și fiu, prăznuiți împreună pe 6 iulie — caz unic în calendarul românesc."],
    en: ["Mother and son share the same feast day, July 6 — unique in the Romanian calendar."]
  }
},
{
  id: "liviu-galaction", wiki: null, lat: 46.7710, lng: 23.5890,
  cat: "martyr", years: "1898–1961", feast: [8, 3], canon: 2025,
  name: { ro: "Sf. Sfințit Mc. Liviu Galaction de la Cluj", en: "St. Liviu Galaction of Cluj" },
  place: { ro: "Cluj-Napoca", en: "Cluj-Napoca" },
  bio: {
    ro: "Preotul profesor Liviu Galaction Munteanu, rector al Institutului Teologic din Cluj, condamnat pentru programa sa de educație religioasă. A murit mucenicește în închisoarea Aiud.",
    en: "Priest and professor Liviu Galaction Munteanu, rector of the Cluj Theological Institute, was condemned for his religious education curriculum and died a martyr in Aiud prison."
  },
  facts: {
    ro: ["A fost condamnat, la peste 60 de ani, pentru un simplu program de ore de religie."],
    en: ["In his sixties, he was sentenced over a simple religion curriculum."]
  }
},
{
  id: "pahomie", wiki: "Pahomie de la Gledin", lat: 46.8700, lng: 24.6800,
  cat: "hierarch", years: "1674–1724", feast: [14, 4], canon: 2007,
  name: { ro: "Sf. Ier. Pahomie de la Gledin", en: "St. Pachomius of Gledin" },
  place: { ro: "Gledin, Bistrița-Năsăud", en: "Gledin, Bistrița-Năsăud county" },
  bio: {
    ro: "Născut la Gledin, a ajuns episcop al Romanului. Ctitor al schitului Pocrov de lângă mănăstirea Neamț, a murit în exil la Lavra Pecerska din Kiev.",
    en: "Born in Gledin, he became Bishop of Roman. Founder of the Pocrov hermitage near Neamț, he died in exile at the Kyiv Caves Lavra."
  },
  facts: {
    ro: ["Schitul Pocrov, ctitoria sa, a rămas până azi un loc de sihăstrie aspră."],
    en: ["His Pocrov hermitage remains a place of strict asceticism today."]
  }
},
{
  id: "todoran", wiki: "Tănase Todoran", lat: 47.3200, lng: 24.3500,
  cat: "martyr", years: "c. 1659–1763", feast: [12, 11], canon: 2007,
  name: { ro: "Sf. Mc. Atanasie Todoran", en: "St. Athanasius Todoran, Martyr" },
  place: { ro: "Salva, Bistrița-Năsăud", en: "Salva, Bistrița-Năsăud county" },
  bio: {
    ro: "Bătrân de peste 100 de ani din Bichigiu, a ridicat glasul împotriva silirii grănicerilor năsăudeni să-și lepede credința ortodoxă. A fost tras pe roată la Salva, împreună cu alți trei martiri.",
    en: "An elder of over 100 years from Bichigiu, he spoke out against forcing the Năsăud border guards to abandon Orthodoxy. He was broken on the wheel at Salva with three fellow martyrs."
  },
  facts: {
    ro: ["Avea peste 100 de ani când a fost martirizat — probabil cel mai vârstnic mucenic român."],
    en: ["He was over 100 years old at his martyrdom — likely the oldest Romanian martyr."]
  }
},

// ---------------- BASARABIA (Rep. Moldova) & SERBIA ----------------
{
  id: "alexandru-baltaga", wiki: "Alexandru Baltaga", lat: 47.2540, lng: 28.3060,
  cat: "martyr", years: "1861–1941", feast: [8, 8], canon: 2025,
  name: { ro: "Sf. Sfințit Mc. Alexandru din Basarabia", en: "St. Alexander of Bessarabia" },
  place: { ro: "Călărași, Republica Moldova", en: "Călărași, Republic of Moldova" },
  bio: {
    ro: "Preotul Alexandru Baltaga, singurul cleric membru al Sfatului Țării care a votat Unirea din 1918, a fost arestat de sovietici la 80 de ani și a murit mucenicește în temnița din Kazan.",
    en: "Father Alexandru Baltaga, the only cleric in the council that voted Bessarabia's 1918 union with Romania, was arrested by the Soviets at 80 and died a martyr in a Kazan prison."
  },
  facts: {
    ro: ["A slujit aceeași parohie, Călărași, timp de peste 55 de ani."],
    en: ["He served the same parish, Călărași, for over 55 years."]
  }
},
{
  id: "iraclie", wiki: null, lat: 47.1200, lng: 28.4000,
  cat: "confessor", years: "1893–1964", feast: [3, 8], canon: 2025,
  name: { ro: "Sf. Cuv. Mărt. Iraclie din Basarabia", en: "St. Heraclius of Bessarabia" },
  place: { ro: "Mănăstirea Hârbovăț, Republica Moldova", en: "Hârbovăț Monastery, Republic of Moldova" },
  bio: {
    ro: "Născut la Pojorâta, în Bucovina, a devenit misionar și călugăr la Hârbovăț. Condamnat la muncă silnică în Siberia, s-a întors după opt ani și și-a sfârșit viața la Chițcani, cinstit ca mărturisitor.",
    en: "Born in Pojorâta, Bukovina, he became a missionary monk at Hârbovăț. Sentenced to hard labor in Siberia, he returned after eight years and ended his life at Chițcani, honored as a confessor."
  },
  facts: {
    ro: ["A luptat în Primul Război Mondial înainte de a se face călugăr."],
    en: ["He fought in World War I before becoming a monk."]
  }
},
{
  id: "dionisie-erhan", wiki: "Dionisie Erhan", lat: 46.9300, lng: 28.6700,
  cat: "hierarch", years: "1868–1943", feast: [17, 9], canon: 2018,
  name: { ro: "Sf. Ier. Dionisie Erhan", en: "St. Dionysius Erhan" },
  place: { ro: "Mănăstirea Suruceni, Republica Moldova", en: "Suruceni Monastery, Republic of Moldova" },
  bio: {
    ro: "Episcop al Cetății Albe–Ismail, luptător pentru limba română în Biserica Basarabiei. Moaștele sale, descoperite nestricate în 2018 la Suruceni, au dus la canonizarea sa în același an.",
    en: "Bishop of Cetatea Albă–Ismail and champion of the Romanian language in Bessarabia's Church. His relics, found incorrupt at Suruceni in 2018, led to his canonization that same year."
  },
  facts: {
    ro: ["Moaștele i-au fost descoperite întâmplător, la renovarea criptei mănăstirii — întregi după 75 de ani."],
    en: ["His relics were found by accident during crypt renovations — incorrupt after 75 years."]
  }
},
{
  id: "mandalina", wiki: null, lat: 44.2300, lng: 22.4500,
  cat: "venerable", years: "†1962", feast: [15, 10], canon: 2025,
  name: { ro: "Sf. Măndălina de la Mălainița", en: "St. Măndălina of Mălainița" },
  place: { ro: "Mălainița, Valea Timocului, Serbia", en: "Mălainița, Timok Valley, Serbia" },
  bio: {
    ro: "Credincioasă vrednică din comunitatea românească din Valea Timocului (Serbia), cinstită pentru viața ei curată și plină de fapte bune. Canonizată în 2025.",
    en: "A devout woman of the Romanian community in Serbia's Timok Valley, honored for her pure and charitable life. Canonized in 2025."
  },
  facts: {
    ro: ["Este prima sfântă a românilor timoceni din Serbia."],
    en: ["She is the first saint of the Timok Valley Romanians in Serbia."]
  }
}
];

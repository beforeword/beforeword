/* Local language choices and optional on-device recognition. No storage or network. */
(() => {
  'use strict';
  // ISO 639-1 (including canonical aliases), named 639-3 entries and additional codes.
  // This is a picker, not an allowlist. The manual entry path is canonical().
  const choices = `
aa ab ace ach ada ady ae aeb af afh agq ain ak akk akz ale aln alt am an ang ann anp ar arc arn aro
arp arq ars arw ary arz as asa ase ast atj av avk awa ay az azb ba bal ban bar bas bax bbc bbj be
bej bem bew bez bfd bfi bfq bg bgc bgn bho bi bik bin bjn bkm bla blo blt bm bn bo bpy bqi br bra
brh brx bs bss bua bug bum byn byv ca cad car cay cch ccp ce ceb cgg ch chb chg chk chm chn cho chp
chr chy cic ckb clc cnh co cop cps cr crg crh crj crk crl crm crr crs cs csb csw cu cv cy da dak dar
dav de del den dgr din dje doi dsb dtp dua dum dv dyo dyu dz dzg ebu ee efi egl egy eka el elx en
enm eo es esu et eu ewo ext fa fa-AF fan ff fi fil fit fj fo fon fr frc frm fro frp frr frs fur fuv
fy ga gaa gag gan gay gba gbz gd gez gil gl glk gmh gn goh gon gor got grb grc gsw gu guc gur guz gv
gwi ha hai hak haw hax he hi hif hil hit hmn hne hnj ho hr hsb hsn ht hu hup hur hy hyw hz ia iba
ibb id ie ig ii ik ikt ilo inh io is it iu izh ja jam jbo jgo jmc jpr jrb jut jv ka kaa kab kac kaj
kam kaw kbd kbl kcg kde kea kek ken kfo kg kgp kha kho khq khw ki kiu kj kk kkj kl kln km kmb kn ko
koi kok kos kpe kr krc kri krj krl kru ks ksb ksf ksh ku kum kut kv kw kwk kxv ky la lad lag lah lam
lb lez lfn lg li lij lil liv lkt lld lmo ln lo lol lou loz lrc lsm lt ltg lu lua lui lun luo lus luy
lv lzh lzz mad maf mag mai mak man mas mde mdf mdr men mer mfe mg mga mgh mgo mh mi mic min mk ml mn
mnc mni mnp moe moh mos mr mrj ms mt mua mus mwl mwr mwv my mye myv mzn na nan nap naq nb nd nds ne
new ng nia niu njo nl nmg nn nnh no nog non nov nqo nr nso nus nv nwc ny nym nyn nyo nzi oc oj ojb
ojc ojs ojw oka om or os osa ota pa pag pal pam pap pau pcd pcm pdc pdt peo pfl phn pi pis pl pms
pnt pon pqm prg pro ps pt qu quc qug raj rap rar rgn rhg rif rm rn ro rof rom rsl rtm ru rue rug rup
rw rwk sa sad sah sam saq sas sat saz sba sbp sc sck scn sco sd sdc sdh se see seh sei sel ses sg
sga sgg sgs shi shn shu si sid sk skr sl slh sli sly sm sma smj smn sms sn snk so sog sq sr sr-Latn
sr-ME srn srr ss ssy st stq str su suk sus sux sv sw sw-CD swb syc syl syr szl ta tce tcy te tem teo
ter tet tg tgx th tht ti tig tiv tk tkl tkr tlh tli tly tmh tn to tog tok tpi tr tru trv trw ts tsd
tsi tt ttm ttt tum tvl tw twq ty tyv tzm udm ug uga uk umb ur uz vai ve vec vep vi vls vmf vmw vo
vot vro vun wa wae wal war was wbp wo wuu xal xh xmf xnr xog yao yap yav ybb yi yo yrl yue za zap
zbl zea zen zgh zh zu zun zza
ar-EG ar-SA ar-MA ar-AE az-Latn az-Cyrl az-Arab bn-BD bn-IN bo-CN br-FR bs-Latn bs-Cyrl
de-AT de-CH de-DE en-AU en-CA en-GB en-IN en-NZ en-US en-ZA es-419 es-AR es-CO es-ES es-MX es-US
fa-AF fa-IR ff-Adlm ff-Latn fr-BE fr-CA fr-CH fr-FR fr-SN ha-Arab ha-Latn hi-IN iu-Cans iu-Latn
it-CH it-IT ja-JP kk-Arab kk-Cyrl kk-Latn ko-KR ks-Arab ks-Deva ku-Arab ku-Latn mn-Cyrl mn-Mong
mni-Beng mni-Mtei ms-Arab ms-Latn ne-IN ne-NP nl-BE nl-NL pa-Arab pa-Guru pt-BR pt-PT ro-MD ro-RO
ru-RU sa-Deva sat-Olck sd-Arab sd-Deva shi-Latn shi-Tfng sr-Cyrl sr-Latn su-Latn sw-KE sw-TZ
ta-IN ta-LK tg-Cyrl th-TH tk-Latn tr-TR ug-Arab ug-Cyrl ur-IN ur-PK uz-Arab uz-Cyrl uz-Latn
vai-Latn vai-Vaii yue-Hans yue-Hant zh-Hans zh-Hant zh-CN zh-HK zh-MO zh-SG zh-TW zh-Hans-CN zh-Hant-HK zh-Hant-TW
`;
  const fallbackNames = {"aa":"Afar","ab":"Abkhazian","ace":"Acehnese","ach":"Acoli","ada":"Adangme","ady":"Adyghe","ae":"Avestan","aeb":"Tunisian Arabic","af":"Afrikaans","afh":"Afrihili","agq":"Aghem","ain":"Ainu","ak":"Akan","akk":"Akkadian","akz":"Alabama","ale":"Aleut","aln":"Gheg Albanian","alt":"Southern Altai","am":"Amharic","an":"Aragonese","ang":"Old English","ann":"Obolo","anp":"Angika","ar":"Arabic","ar-AE":"Arabic (United Arab Emirates)","ar-EG":"Arabic (Egypt)","ar-MA":"Arabic (Morocco)","ar-SA":"Arabic (Saudi Arabia)","arc":"Aramaic","arn":"Mapuche","aro":"Araona","arp":"Arapaho","arq":"Algerian Arabic","ars":"Najdi Arabic","arw":"Arawak","ary":"Moroccan Arabic","arz":"Egyptian Arabic","as":"Assamese","asa":"Asu","ase":"American Sign Language","ast":"Asturian","atj":"Atikamekw","av":"Avaric","avk":"Kotava","awa":"Awadhi","ay":"Aymara","az":"Azerbaijani","az-Arab":"Azerbaijani (Arabic)","az-Cyrl":"Azerbaijani (Cyrillic)","az-Latn":"Azerbaijani (Latin)","azb":"South Azerbaijani","ba":"Bashkir","bal":"Baluchi","ban":"Balinese","bar":"Bavarian","bas":"Basaa","bax":"Bamun","bbc":"Batak Toba","bbj":"Ghomala","be":"Belarusian","bej":"Beja","bem":"Bemba","bew":"Betawi","bez":"Bena","bfd":"Bafut","bfi":"British Sign Language","bfq":"Badaga","bg":"Bulgarian","bgc":"Haryanvi","bgn":"Western Balochi","bho":"Bhojpuri","bi":"Bislama","bik":"Bikol","bin":"Bini","bjn":"Banjar","bkm":"Kom","bla":"Siksiká","blo":"Anii","blt":"Tai Dam","bm":"Bambara","bn":"Bangla","bn-BD":"Bangla (Bangladesh)","bn-IN":"Bangla (India)","bo":"Tibetan","bo-CN":"Tibetan (China)","bpy":"Bishnupriya","bqi":"Bakhtiari","br":"Breton","br-FR":"Breton (France)","bra":"Braj","brh":"Brahui","brx":"Bodo","bs":"Bosnian","bs-Cyrl":"Bosnian (Cyrillic)","bs-Latn":"Bosnian (Latin)","bss":"Akoose","bua":"Buriat","bug":"Buginese","bum":"Bulu","byn":"Blin","byv":"Medumba","ca":"Catalan","cad":"Caddo","car":"Carib","cay":"Cayuga","cch":"Atsam","ccp":"Chakma","ce":"Chechen","ceb":"Cebuano","cgg":"Chiga","ch":"Chamorro","chb":"Chibcha","chg":"Chagatai","chk":"Chuukese","chm":"Mari","chn":"Chinook Jargon","cho":"Choctaw","chp":"Chipewyan","chr":"Cherokee","chy":"Cheyenne","cic":"Chickasaw","ckb":"Central Kurdish","clc":"Chilcotin","cnh":"Hakha Chin","co":"Corsican","cop":"Coptic","cps":"Capiznon","cr":"Cree","crg":"Michif","crh":"Crimean Tatar","crj":"Southern East Cree","crk":"Plains Cree","crl":"Northern East Cree","crm":"Moose Cree","crr":"Carolina Algonquian","crs":"Seselwa Creole French","cs":"Czech","csb":"Kashubian","csw":"Swampy Cree","cu":"Church Slavic","cv":"Chuvash","cy":"Welsh","da":"Danish","dak":"Dakota","dar":"Dargwa","dav":"Taita","de":"German","de-AT":"Austrian German","de-CH":"Swiss High German","de-DE":"German (Germany)","del":"Delaware","den":"Slave","dgr":"Dogrib","din":"Dinka","dje":"Zarma","doi":"Dogri","dsb":"Lower Sorbian","dtp":"Central Dusun","dua":"Duala","dum":"Middle Dutch","dv":"Divehi","dyo":"Jola-Fonyi","dyu":"Dyula","dz":"Dzongkha","dzg":"Dazaga","ebu":"Embu","ee":"Ewe","efi":"Efik","egl":"Emilian","egy":"Ancient Egyptian","eka":"Ekajuk","el":"Greek","elx":"Elamite","en":"English","en-AU":"Australian English","en-CA":"Canadian English","en-GB":"British English","en-IN":"English (India)","en-NZ":"English (New Zealand)","en-US":"American English","en-ZA":"English (South Africa)","enm":"Middle English","eo":"Esperanto","es":"Spanish","es-419":"Latin American Spanish","es-AR":"Spanish (Argentina)","es-CO":"Spanish (Colombia)","es-ES":"European Spanish","es-MX":"Mexican Spanish","es-US":"Spanish (United States)","esu":"Central Yupik","et":"Estonian","eu":"Basque","ewo":"Ewondo","ext":"Extremaduran","fa":"Persian","fa-AF":"Dari","fa-IR":"Persian (Iran)","fan":"Fang","ff":"Fula","ff-Adlm":"Fula (Adlam)","ff-Latn":"Fula (Latin)","fi":"Finnish","fil":"Filipino","fit":"Tornedalen Finnish","fj":"Fijian","fo":"Faroese","fon":"Fon","fr":"French","fr-BE":"French (Belgium)","fr-CA":"Canadian French","fr-CH":"Swiss French","fr-FR":"French (France)","fr-SN":"French (Senegal)","frc":"Cajun French","frm":"Middle French","fro":"Old French","frp":"Arpitan","frr":"Northern Frisian","frs":"Eastern Frisian","fur":"Friulian","fuv":"Nigerian Fulfulde","fy":"Western Frisian","ga":"Irish","gaa":"Ga","gag":"Gagauz","gan":"Gan Chinese","gay":"Gayo","gba":"Gbaya","gbz":"Zoroastrian Dari","gd":"Scottish Gaelic","gez":"Geez","gil":"Gilbertese","gl":"Galician","glk":"Gilaki","gmh":"Middle High German","gn":"Guarani","goh":"Old High German","gon":"Gondi","gor":"Gorontalo","got":"Gothic","grb":"Grebo","grc":"Ancient Greek","gsw":"Swiss German","gu":"Gujarati","guc":"Wayuu","gur":"Frafra","guz":"Gusii","gv":"Manx","gwi":"Gwichʼin","ha":"Hausa","ha-Arab":"Hausa (Arabic)","ha-Latn":"Hausa (Latin)","hai":"Haida","hak":"Hakka Chinese","haw":"Hawaiian","hax":"Southern Haida","he":"Hebrew","hi":"Hindi","hi-IN":"Hindi (India)","hif":"Fiji Hindi","hil":"Hiligaynon","hit":"Hittite","hmn":"Hmong","hne":"Chhattisgarhi","hnj":"Hmong Njua","ho":"Hiri Motu","hr":"Croatian","hsb":"Upper Sorbian","hsn":"Xiang Chinese","ht":"Haitian Creole","hu":"Hungarian","hup":"Hupa","hur":"Halkomelem","hy":"Armenian","hyw":"Western Armenian","hz":"Herero","ia":"Interlingua","iba":"Iban","ibb":"Ibibio","id":"Indonesian","ie":"Interlingue","ig":"Igbo","ii":"Sichuan Yi","ik":"Inupiaq","ikt":"Western Canadian Inuktitut","ilo":"Iloko","inh":"Ingush","io":"Ido","is":"Icelandic","it":"Italian","it-CH":"Italian (Switzerland)","it-IT":"Italian (Italy)","iu":"Inuktitut","iu-Cans":"Inuktitut (Unified Canadian Aboriginal Syllabics)","iu-Latn":"Inuktitut (Latin)","izh":"Ingrian","ja":"Japanese","ja-JP":"Japanese (Japan)","jam":"Jamaican Creole English","jbo":"Lojban","jgo":"Ngomba","jmc":"Machame","jpr":"Judeo-Persian","jrb":"Judeo-Arabic","jut":"Jutish","jv":"Javanese","ka":"Georgian","kaa":"Kara-Kalpak","kab":"Kabyle","kac":"Kachin","kaj":"Jju","kam":"Kamba","kaw":"Kawi","kbd":"Kabardian","kbl":"Kanembu","kcg":"Tyap","kde":"Makonde","kea":"Kabuverdianu","kek":"Qʼeqchiʼ","ken":"Kenyang","kfo":"Koro","kg":"Kongo","kgp":"Kaingang","kha":"Khasi","kho":"Khotanese","khq":"Koyra Chiini","khw":"Khowar","ki":"Kikuyu","kiu":"Kirmanjki","kj":"Kuanyama","kk":"Kazakh","kk-Arab":"Kazakh (Arabic)","kk-Cyrl":"Kazakh (Cyrillic)","kk-Latn":"Kazakh (Latin)","kkj":"Kako","kl":"Kalaallisut","kln":"Kalenjin","km":"Khmer","kmb":"Kimbundu","kn":"Kannada","ko":"Korean","ko-KR":"Korean (South Korea)","koi":"Komi-Permyak","kok":"Konkani","kos":"Kosraean","kpe":"Kpelle","kr":"Kanuri","krc":"Karachay-Balkar","kri":"Krio","krj":"Kinaray-a","krl":"Karelian","kru":"Kurukh","ks":"Kashmiri","ks-Arab":"Kashmiri (Arabic)","ks-Deva":"Kashmiri (Devanagari)","ksb":"Shambala","ksf":"Bafia","ksh":"Colognian","ku":"Kurdish","ku-Arab":"Kurdish (Arabic)","ku-Latn":"Kurdish (Latin)","kum":"Kumyk","kut":"Kutenai","kv":"Komi","kw":"Cornish","kwk":"Kwakʼwala","kxv":"Kuvi","ky":"Kyrgyz","la":"Latin","lad":"Ladino","lag":"Langi","lah":"Western Panjabi","lam":"Lamba","lb":"Luxembourgish","lez":"Lezghian","lfn":"Lingua Franca Nova","lg":"Ganda","li":"Limburgish","lij":"Ligurian","lil":"Lillooet","liv":"Livonian","lkt":"Lakota","lld":"Ladin","lmo":"Lombard","ln":"Lingala","lo":"Lao","lol":"Mongo","lou":"Louisiana Creole","loz":"Lozi","lrc":"Northern Luri","lsm":"Saamia","lt":"Lithuanian","ltg":"Latgalian","lu":"Luba-Katanga","lua":"Luba-Lulua","lui":"Luiseno","lun":"Lunda","luo":"Luo","lus":"Mizo","luy":"Luyia","lv":"Latvian","lzh":"Literary Chinese","lzz":"Laz","mad":"Madurese","maf":"Mafa","mag":"Magahi","mai":"Maithili","mak":"Makasar","man":"Mandingo","mas":"Masai","mde":"Maba","mdf":"Moksha","mdr":"Mandar","men":"Mende","mer":"Meru","mfe":"Morisyen","mg":"Malagasy","mga":"Middle Irish","mgh":"Makhuwa-Meetto","mgo":"Metaʼ","mh":"Marshallese","mi":"Māori","mic":"Mi'kmaw","min":"Minangkabau","mk":"Macedonian","ml":"Malayalam","mn":"Mongolian","mn-Cyrl":"Mongolian (Cyrillic)","mn-Mong":"Mongolian (Mongolian)","mnc":"Manchu","mni":"Manipuri","mni-Beng":"Manipuri (Bangla)","mni-Mtei":"Manipuri (Meitei Mayek)","mnp":"Min Bei Chinese","moe":"Innu-aimun","moh":"Mohawk","mos":"Mossi","mr":"Marathi","mrj":"Western Mari","ms":"Malay","ms-Arab":"Malay (Arabic)","ms-Latn":"Malay (Latin)","mt":"Maltese","mua":"Mundang","mus":"Muscogee","mwl":"Mirandese","mwr":"Marwari","mwv":"Mentawai","my":"Burmese","mye":"Myene","myv":"Erzya","mzn":"Mazanderani","na":"Nauru","nan":"Min Nan Chinese","nap":"Neapolitan","naq":"Nama","nb":"Norwegian Bokmål","nd":"North Ndebele","nds":"Low German","ne":"Nepali","ne-IN":"Nepali (India)","ne-NP":"Nepali (Nepal)","new":"Newari","ng":"Ndonga","nia":"Nias","niu":"Niuean","njo":"Ao Naga","nl":"Dutch","nl-BE":"Flemish","nl-NL":"Dutch (Netherlands)","nmg":"Kwasio","nn":"Norwegian Nynorsk","nnh":"Ngiemboon","no":"Norwegian","nog":"Nogai","non":"Old Norse","nov":"Novial","nqo":"N’Ko","nr":"South Ndebele","nso":"Northern Sotho","nus":"Nuer","nv":"Navajo","nwc":"Classical Newari","ny":"Nyanja","nym":"Nyamwezi","nyn":"Nyankole","nyo":"Nyoro","nzi":"Nzima","oc":"Occitan","oj":"Ojibwa","ojb":"Northwestern Ojibwa","ojc":"Central Ojibwa","ojs":"Oji-Cree","ojw":"Western Ojibwa","oka":"Okanagan","om":"Oromo","or":"Odia","os":"Ossetic","osa":"Osage","ota":"Ottoman Turkish","pa":"Punjabi","pa-Arab":"Punjabi (Arabic)","pa-Guru":"Punjabi (Gurmukhi)","pag":"Pangasinan","pal":"Pahlavi","pam":"Pampanga","pap":"Papiamento","pau":"Palauan","pcd":"Picard","pcm":"Nigerian Pidgin","pdc":"Pennsylvania German","pdt":"Plautdietsch","peo":"Old Persian","pfl":"Palatine German","phn":"Phoenician","pi":"Pali","pis":"Pijin","pl":"Polish","pms":"Piedmontese","pnt":"Pontic","pon":"Pohnpeian","pqm":"Maliseet-Passamaquoddy","prg":"Prussian","pro":"Old Provençal","ps":"Pashto","pt":"Portuguese","pt-BR":"Brazilian Portuguese","pt-PT":"European Portuguese","qu":"Quechua","quc":"Kʼicheʼ","qug":"Chimborazo Highland Quichua","raj":"Rajasthani","rap":"Rapanui","rar":"Rarotongan","rgn":"Romagnol","rhg":"Rohingya","rif":"Riffian","rm":"Romansh","rn":"Rundi","ro":"Romanian","ro-MD":"Moldavian","ro-RO":"Romanian (Romania)","rof":"Rombo","rom":"Romany","rsl":"Russian Sign Language","rtm":"Rotuman","ru":"Russian","ru-RU":"Russian (Russia)","rue":"Rusyn","rug":"Roviana","rup":"Aromanian","rw":"Kinyarwanda","rwk":"Rwa","sa":"Sanskrit","sa-Deva":"Sanskrit (Devanagari)","sad":"Sandawe","sah":"Yakut","sam":"Samaritan Aramaic","saq":"Samburu","sas":"Sasak","sat":"Santali","sat-Olck":"Santali (Ol Chiki)","saz":"Sourashtra","sba":"Ngambay","sbp":"Sangu","sc":"Sardinian","sck":"Sadri","scn":"Sicilian","sco":"Scots","sd":"Sindhi","sd-Arab":"Sindhi (Arabic)","sd-Deva":"Sindhi (Devanagari)","sdc":"Sassarese Sardinian","sdh":"Southern Kurdish","se":"Northern Sami","see":"Seneca","seh":"Sena","sei":"Seri","sel":"Selkup","ses":"Koyraboro Senni","sg":"Sango","sga":"Old Irish","sgg":"Swiss-German Sign Language","sgs":"Samogitian","shi":"Tachelhit","shi-Latn":"Tachelhit (Latin)","shi-Tfng":"Tachelhit (Tifinagh)","shn":"Shan","shu":"Chadian Arabic","si":"Sinhala","sid":"Sidamo","sk":"Slovak","skr":"Saraiki","sl":"Slovenian","slh":"Southern Lushootseed","sli":"Lower Silesian","sly":"Selayar","sm":"Samoan","sma":"Southern Sami","smj":"Lule Sami","smn":"Inari Sami","sms":"Skolt Sami","sn":"Shona","snk":"Soninke","so":"Somali","sog":"Sogdien","sq":"Albanian","sr":"Serbian","sr-Cyrl":"Serbian (Cyrillic)","sr-Latn":"Serbian (Latin)","sr-ME":"Montenegrin","srn":"Sranan Tongo","srr":"Serer","ss":"Swati","ssy":"Saho","st":"Southern Sotho","stq":"Saterland Frisian","str":"Straits Salish","su":"Sundanese","su-Latn":"Sundanese (Latin)","suk":"Sukuma","sus":"Susu","sux":"Sumerian","sv":"Swedish","sw":"Swahili","sw-CD":"Congo Swahili","sw-KE":"Swahili (Kenya)","sw-TZ":"Swahili (Tanzania)","swb":"Comorian","syc":"Classical Syriac","syl":"Sylheti","syr":"Syriac","szl":"Silesian","ta":"Tamil","ta-IN":"Tamil (India)","ta-LK":"Tamil (Sri Lanka)","tce":"Southern Tutchone","tcy":"Tulu","te":"Telugu","tem":"Timne","teo":"Teso","ter":"Tereno","tet":"Tetum","tg":"Tajik","tg-Cyrl":"Tajik (Cyrillic)","tgx":"Tagish","th":"Thai","th-TH":"Thai (Thailand)","tht":"Tahltan","ti":"Tigrinya","tig":"Tigre","tiv":"Tiv","tk":"Turkmen","tk-Latn":"Turkmen (Latin)","tkl":"Tokelauan","tkr":"Tsakhur","tlh":"Klingon","tli":"Tlingit","tly":"Talysh","tmh":"Tamashek","tn":"Tswana","to":"Tongan","tog":"Nyasa Tonga","tok":"Toki Pona","tpi":"Tok Pisin","tr":"Turkish","tr-TR":"Turkish (Türkiye)","tru":"Turoyo","trv":"Taroko","trw":"Torwali","ts":"Tsonga","tsd":"Tsakonian","tsi":"Tsimshian","tt":"Tatar","ttm":"Northern Tutchone","ttt":"Muslim Tat","tum":"Tumbuka","tvl":"Tuvalu","tw":"Akan","twq":"Tasawaq","ty":"Tahitian","tyv":"Tuvinian","tzm":"Central Atlas Tamazight","udm":"Udmurt","ug":"Uyghur","ug-Arab":"Uyghur (Arabic)","ug-Cyrl":"Uyghur (Cyrillic)","uga":"Ugaritic","uk":"Ukrainian","umb":"Umbundu","ur":"Urdu","ur-IN":"Urdu (India)","ur-PK":"Urdu (Pakistan)","uz":"Uzbek","uz-Arab":"Uzbek (Arabic)","uz-Cyrl":"Uzbek (Cyrillic)","uz-Latn":"Uzbek (Latin)","vai":"Vai","vai-Latn":"Vai (Latin)","vai-Vaii":"Vai (Vai)","ve":"Venda","vec":"Venetian","vep":"Veps","vi":"Vietnamese","vls":"West Flemish","vmf":"Main-Franconian","vmw":"Makhuwa","vo":"Volapük","vot":"Votic","vro":"Võro","vun":"Vunjo","wa":"Walloon","wae":"Walser","wal":"Wolaytta","war":"Waray","was":"Washo","wbp":"Warlpiri","wo":"Wolof","wuu":"Wu Chinese","xal":"Kalmyk","xh":"Xhosa","xmf":"Mingrelian","xnr":"Kangri","xog":"Soga","yao":"Yao","yap":"Yapese","yav":"Yangben","ybb":"Yemba","yi":"Yiddish","yo":"Yoruba","yrl":"Nheengatu","yue":"Cantonese","yue-Hans":"Cantonese (Simplified)","yue-Hant":"Cantonese (Traditional)","za":"Zhuang","zap":"Zapotec","zbl":"Blissymbols","zea":"Zeelandic","zen":"Zenaga","zgh":"Standard Moroccan Tamazight","zh":"Chinese","zh-CN":"Chinese (China)","zh-Hans":"Simplified Chinese","zh-Hans-CN":"Chinese (Simplified, China)","zh-Hant":"Traditional Chinese","zh-Hant-HK":"Chinese (Traditional, Hong Kong SAR China)","zh-Hant-TW":"Chinese (Traditional, Taiwan)","zh-HK":"Chinese (Hong Kong SAR China)","zh-MO":"Chinese (Macao SAR China)","zh-SG":"Chinese (Singapore)","zh-TW":"Chinese (Taiwan)","zu":"Zulu","zun":"Zuni","zza":"Zaza"};
  const missingNames = {azb:'South Azerbaijani',bfi:'British Sign Language',cnh:'Hakha Chin',fuv:'Nigerian Fulfulde',hne:'Chhattisgarhi',hyw:'Western Armenian',lld:'Ladin',mnp:'Min Bei Chinese',rsl:'Russian Sign Language',sck:'Sadri',sgg:'Swiss-German Sign Language',skr:'Saraiki',syl:'Sylheti'};
  const rtl = new Set('Adlm Arab Aran Armi Avst Chrs Cprt Elym Gara Hatr Hebr Hung Khar Lydi Mand Mani Mend Merc Mero Narb Nbat Nkoo Orkh Ougr Palm Phli Phlp Phlv Phnx Prti Rohg Samr Sarb Sogd Sogo Syrc Syre Syrj Syrn Thaa Yezi'.split(' '));
  const tables = new Map();
  // Native labels from the local ICU build. Avoid constructing hundreds of formatters on first open.
  const endonym = {"af":"Afrikaans","agq":"Aghem","ak":"Akan","tw":"Akan","sq":"shqip","en-US":"American English","am":"አማርኛ","blo":"anii kagɩja","ar":"العربية","ar-EG":"العربية (مصر)","ar-MA":"العربية (المغرب)","ar-SA":"العربية (المملكة العربية السعودية)","ar-AE":"العربية (الإمارات العربية المتحدة)","hy":"հայերեն","as":"অসমীয়া","ast":"asturianu","asa":"Kipare","en-AU":"Australian English","de-AT":"Österreichisches Deutsch","az":"azərbaycan","az-Arab":"cənubi azərbaycan","az-Cyrl":"азәрбајҹан (Кирил)","az-Latn":"azərbaycan (latın)","ksf":"rikpa","bm":"bamanakan","bn":"বাংলা","bn-BD":"বাংলা (বাংলাদেশ)","bn-IN":"বাংলা (ভারত)","bas":"Ɓàsàa","ba":"башҡорт","eu":"euskara","be":"беларуская","bem":"Ichibemba","bez":"Hibena","bho":"भोजपुरी","brx":"बर’","bs":"bosanski","bs-Cyrl":"босански (ћирилица)","bs-Latn":"bosanski (latinica)","pt-BR":"português (Brasil)","br":"brezhoneg","br-FR":"brezhoneg (Frañs)","en-GB":"British English","bg":"български","bua":"буряад","my":"မြန်မာ","en-CA":"Canadian English","fr-CA":"français canadien","yue":"粵語","yue-Hans":"粤语 (简体)","yue-Hant":"粵語 (繁體)","ca":"català","ceb":"Cebuano","tzm":"Tamaziɣt n laṭlaṣ","ckb":"کوردیی ناوەندی","ccp":"𑄌𑄋𑄴𑄟𑄳𑄦","ce":"нохчийн","chr":"ᏣᎳᎩ","cgg":"Rukiga","zh":"中文","zh-CN":"中文（中国）","zh-HK":"中文（中國香港特別行政區）","zh-MO":"中文（中國澳門特別行政區）","zh-Hans-CN":"中文（简体，中国）","zh-SG":"中文（新加坡）","zh-TW":"中文（台灣）","zh-Hant-HK":"中文（繁體字，中國香港特別行政區）","zh-Hant-TW":"中文（繁體，台灣）","cv":"чӑваш чӗлхи","ksh":"Kölsch","sw-CD":"Kiswahili (Kongo - Kinshasa)","kw":"kernewek","hr":"hrvatski","cs":"čeština","da":"dansk","fa-AF":"دری","doi":"डोगरी","dua":"duálá","nl":"Nederlands","nl-NL":"Nederlands (Nederland)","dz":"རྫོང་ཁ","ebu":"Kĩembu","en":"English","en-IN":"English (India)","en-NZ":"English (New Zealand)","en-ZA":"English (South Africa)","eo":"Esperanto","et":"eesti","pt-PT":"português europeu","es-ES":"español de España","ee":"eʋegbe","ewo":"ewondo","fo":"føroyskt","fil":"Filipino","fi":"suomi","nl-BE":"Vlaams","fr":"français","fr-BE":"français (Belgique)","fr-FR":"français (France)","fr-SN":"français (Sénégal)","fur":"furlan","ff":"Pulaar","ff-Adlm":"𞤆𞤵𞤤𞤢𞤪 (𞤀𞤁𞤂𞤢𞤃)","gaa":"Gã","gl":"galego","lg":"Luganda","ka":"ქართული","de":"Deutsch","de-DE":"Deutsch (Deutschland)","el":"Ελληνικά","gu":"ગુજરાતી","guz":"Ekegusii","bgc":"हरियाणवी","ha":"Hausa","ha-Arab":"Hausa (Larabci)","ha-Latn":"Hausa (Latin)","haw":"ʻŌlelo Hawaiʻi","he":"עברית","hi":"हिन्दी","hi-IN":"हिन्दी (भारत)","hu":"magyar","is":"íslenska","ig":"Igbo","smn":"anarâškielâ","id":"Indonesia","ia":"interlingua","ie":"Interlingue","ga":"Gaeilge","it":"italiano","it-IT":"italiano (Italia)","it-CH":"italiano (Svizzera)","ja":"日本語","ja-JP":"日本語 (日本)","jv":"Jawa","dyo":"joola","kea":"kabuverdianu","kab":"Taqbaylit","kgp":"kanhgág","kkj":"kakɔ","kl":"kalaallisut","kln":"Kalenjin","kam":"Kikamba","xnr":"कांगड़ी","kn":"ಕನ್ನಡ","ks":"کٲشُر","ks-Arab":"کٲشُر (عربی)","ks-Deva":"कॉशुर (देवनागरी)","kk":"қазақ тілі","kk-Arab":"قازاق ءتىلى (توتە)","kk-Cyrl":"қазақ тілі (кирилл жазуы)","kk-Latn":"қазақ тілі (латын жазуы)","km":"ខ្មែរ","ki":"Gikuyu","rw":"Ikinyarwanda","kok":"कोंकणी","ko":"한국어","ko-KR":"한국어(대한민국)","khq":"Koyra ciini","ses":"Koyraboro senni","ku":"kurdî (kurmancî)","ku-Arab":"kurdî (kurmancî) (erebî)","ku-Latn":"kurdî (kurmancî) (latînî)","kxv":"kuvi","ky":"кыргызча","lkt":"Lakȟólʼiyapi","lag":"Kɨlaangi","lo":"ລາວ","es-419":"español latinoamericano","lv":"latviešu","lij":"ligure","ln":"lingála","lt":"lietuvių","lmo":"Lombard","nds":"Neddersass’sch","dsb":"dolnoserbšćina","lu":"Tshiluba","luo":"Dholuo","lb":"Lëtzebuergesch","luy":"Luluhia","mk":"македонски","jmc":"Kimachame","mai":"मैथिली","vmw":"emakhuwa","mgh":"Makua","kde":"Chimakonde","mg":"Malagasy","ms":"Melayu","ms-Latn":"Melayu (Latin)","ml":"മലയാളം","mt":"Malti","mni":"মৈতৈলোন্","mni-Beng":"মৈতৈলোন্ (বাংলা)","mni-Mtei":"মৈতৈলোন্ (মীতৈ ময়েক)","gv":"Gaelg","mi":"Māori","mr":"मराठी","mas":"Maa","mzn":"مازرونی","mer":"Kĩmĩrũ","mgo":"metaʼ","es-MX":"español de México","ro-MD":"română (Republica Moldova)","mn":"монгол","mn-Cyrl":"монгол (кирилл)","mn-Mong":"монгол (монгол бичиг)","sr-ME":"srpski (Crna Gora)","mfe":"kreol morisien","mua":"MUNDAŊ","nqo":"ߒߞߏ","ars":"اللهجة النجدية","naq":"Khoekhoegowab","ne":"नेपाली","ne-IN":"नेपाली (भारत)","ne-NP":"नेपाली (नेपाल)","nnh":"Shwóŋò ngiembɔɔn","jgo":"Ndaꞌa","yrl":"nheẽgatu","pcm":"Naijíriá Píjin","nd":"isiNdebele","lrc":"لۊری شومالی","se":"davvisámegiella","nso":"Sesotho sa Leboa","no":"norsk","nb":"norsk bokmål","nn":"norsk nynorsk","nus":"Thok Nath","nyn":"Runyankore","oc":"occitan","or":"ଓଡ଼ିଆ","om":"Oromoo","os":"ирон","ps":"پښتو","fa":"فارسی","fa-IR":"فارسی (ایران)","pms":"piemontèis","pl":"polski","pt":"português","prg":"prūsiskan","pa":"ਪੰਜਾਬੀ","pa-Arab":"پنجابی (عربی)","pa-Guru":"ਪੰਜਾਬੀ (ਗੁਰਮੁਖੀ)","qu":"Runasimi","raj":"राजस्थानी","ro":"română","ro-RO":"română (România)","rm":"rumantsch","rof":"Kihorombo","rn":"Ikirundi","ru":"русский","ru-RU":"русский (Россия)","rwk":"Kiruwa","saq":"Kisampur","sg":"Sängö","sbp":"Ishisangu","sa":"संस्कृत भाषा","sat":"ᱥᱟᱱᱛᱟᱲᱤ","sat-Olck":"ᱥᱟᱱᱛᱟᱲᱤ (ᱚᱞ ᱪᱤᱠᱤ)","sc":"sardu","gd":"Gàidhlig","seh":"sena","sr":"српски","sr-Cyrl":"српски (ћирилица)","sr-Latn":"srpski (latinica)","ksb":"Kishambaa","shn":"တႆး","sn":"chiShona","ii":"ꆈꌠꉙ","scn":"sicilianu","szl":"ślōnski","zh-Hans":"简体中文","sd":"سنڌي","sd-Arab":"سنڌي (عربي)","sd-Deva":"सिन्धी (देवनागिरी)","si":"සිංහල","sk":"slovenčina","sl":"slovenščina","xog":"Olusoga","so":"Soomaali","st":"Sesotho","es":"español","es-AR":"español (Argentina)","es-CO":"español (Colombia)","es-US":"español (Estados Unidos)","zgh":"ⵜⴰⵎⴰⵣⵉⵖⵜ","su":"Basa Sunda","su-Latn":"Basa Sunda (Latin)","sw":"Kiswahili","sw-KE":"Kiswahili (Kenya)","sw-TZ":"Kiswahili (Tanzania)","csw":"ᓀᐦᐃᓇᐍᐏᐣ","sv":"svenska","fr-CH":"français suisse","gsw":"Schwiizertüütsch","de-CH":"Schweizer Hochdeutsch","syr":"ܣܘܪܝܝܐ","shi":"ⵜⴰⵛⵍⵃⵉⵜ","dav":"Kitaita","tg":"тоҷикӣ","tg-Cyrl":"тоҷикӣ (Кириллӣ)","ta":"தமிழ்","ta-IN":"தமிழ் (இந்தியா)","ta-LK":"தமிழ் (இலங்கை)","twq":"Tasawaq senni","tt":"татар","te":"తెలుగు","teo":"Kiteso","th":"ไทย","th-TH":"ไทย (ไทย)","bo":"བོད་སྐད་","bo-CN":"བོད་སྐད་ (རྒྱ་ནག)","ti":"ትግርኛ","tok":"toki pona","to":"lea fakatonga","zh-Hant":"繁體中文","tn":"Setswana","tr":"Türkçe","tr-TR":"Türkçe (Türkiye)","tk":"türkmen dili","tk-Latn":"türkmen dili (Latyn elipbiýi)","tyv":"Тыва","uk":"українська","hsb":"hornjoserbšćina","ur":"اردو","ur-IN":"اردو (بھارت)","ur-PK":"اردو (پاکستان)","ug":"ئۇيغۇرچە","ug-Arab":"ئۇيغۇرچە (ئەرەب)","ug-Cyrl":"ئۇيغۇرچە (كىرىل)","uz":"o‘zbek","uz-Arab":"اوزبیک (عربی)","uz-Cyrl":"ўзбекча (Кирил)","uz-Latn":"o‘zbek (lotin)","vai":"ꕙꔤ","vec":"veneto","vi":"Tiếng Việt","vun":"Kyivunjo","wae":"Walser","cy":"Cymraeg","fy":"Frysk","wo":"Wolof","xh":"IsiXhosa","sah":"саха тыла","yav":"nuasue","yi":"ייִדיש","yo":"Èdè Yorùbá","dje":"Zarmaciine","za":"Vahcuengh","zu":"isiZulu"};
  const menus = new Map();
  let tags;

  function canonical(tag) {
    if (typeof tag !== 'string') return null;
    const raw = tag.trim().replace(/_/g,'-');
    if (!/^[a-z]{2,3}(?:-|$)/i.test(raw) || raw.length > 255) return null;
    try { return Intl.getCanonicalLocales(raw)[0] || null; } catch { return null; }
  }
  function dir(tag) {
    const code = canonical(tag);
    if (!code) return 'ltr';
    const loc = new Intl.Locale(code);
    if (loc.script) return rtl.has(loc.script) ? 'rtl' : 'ltr';
    try {
      const info = loc.getTextInfo?.() || loc.textInfo;
      if (info?.direction === 'rtl' || rtl.has(loc.maximize().script)) return 'rtl';
    } catch { /* the engine may lack likely-subtag data */ }
    return 'ltr';
  }
  function lookup(code, ui) {
    try {
      const key = new Intl.Locale(ui).baseName;
      if (!tables.has(key)) {
        const supported = Intl.DisplayNames.supportedLocalesOf([key]).length;
        if (tables.size >= 16) tables.delete(tables.keys().next().value);
        tables.set(key, supported ? new Intl.DisplayNames(key, {type:'language',fallback:'none'}) : null);
      }
      return tables.get(key)?.of(new Intl.Locale(code).baseName);
    } catch { return undefined; }
  }
  function name(tag, uiTag = 'en') {
    const code = canonical(tag);
    if (!code) return '';
    const translated=lookup(code, canonical(uiTag) || 'en');
    if(translated && translated!==code)return translated;
    return fallbackNames[code] || lookup(code,'en') || missingNames[code] || code;
  }
  function list(uiTag = 'en') {
    const ui = canonical(uiTag) || 'en';
    if (!tags) tags = [...new Set(choices.trim().split(/\s+/).map(canonical).filter(Boolean))];
    if (!menus.has(ui)) {
      const collator = new Intl.Collator(ui, {sensitivity:'base'});
      const names = typeof Intl.DisplayNames==='function' ? new Intl.DisplayNames([ui,'en'],{type:'language',fallback:'none'}) : null;
      const english = names && ui!=='en' ? new Intl.DisplayNames('en',{type:'language',fallback:'none'}) : null;
      const rows = tags.map(tag => {
        let label;
        try {
          label = names?.of(tag) || english?.of(tag);
        } catch { /* Unnamed codes keep their exact tag. */ }
        return {tag,name:(label && label!==tag?label:fallbackNames[tag]) || missingNames[tag] || tag,native:endonym[tag] || tag};
      });
      rows.sort((a,b) => collator.compare(a.name,b.name) || a.tag.localeCompare(b.tag));
      if (menus.size >= 3) menus.delete(menus.keys().next().value);
      menus.set(ui,rows);
    }
    return menus.get(ui).map(row=>({...row}));
  }

  const scripts = ('Latin Cyrillic Greek Arabic Hebrew Thai Devanagari Bengali Georgian Tamil Telugu Kannada Malayalam '+
    'Gujarati Gurmukhi Sinhala Myanmar Lao Khmer Armenian Ethiopic Tibetan Hangul Han Hiragana Katakana').split(' ')
    .map(s => [s,new RegExp('\\p{Script='+s+'}','u')]);
  function sampleOK(text) {
    if (typeof text !== 'string' || text.length < 32 || text.length > 100000) return false;
    if ((text.match(/\p{Letter}/gu) || []).length < 32) return false;
    const found = scripts.filter(([,pattern]) => pattern.test(text)).map(([s]) => s);
    if (found.length > 1 &&
        !found.every(s => ['Han','Hiragana','Katakana'].includes(s)) &&
        !found.every(s => ['Han','Hangul'].includes(s))) return false;
    const words = new Set();
    let count=0;
    const parts = Intl.Segmenter ? new Intl.Segmenter('und',{granularity:'word'}).segment(text) :
      (text.match(/[\p{Letter}\p{Mark}]+/gu) || []).map(segment => ({segment,isWordLike:true}));
    for (const part of parts) {
      if (!part.isWordLike || !/\p{Letter}/u.test(part.segment)) continue;
      words.add(part.segment.toLowerCase());
      if (++count >= 5 && words.size >= 4) return true;
    }
    return false;
  }
  function identify(text) {
    const api = globalThis.chrome?.i18n;
    if (typeof api?.detectLanguage !== 'function') return Promise.resolve(null);
    return new Promise(resolve => {
      const timeout = setTimeout(() => resolve(null), 2500);
      function finish(report) {
        clearTimeout(timeout);
        try {
          if (globalThis.chrome?.runtime?.lastError || report?.isReliable !== true ||
              !Array.isArray(report.languages)) return resolve(null);
          const matches = report.languages.filter(row => Number.isFinite(row?.percentage) && row.percentage > 0);
          if (matches.length !== 1) return resolve(null);
          const tag = canonical(matches[0].language);
          const score = matches[0].percentage;
          if (!tag || /^(und|mul|mis|zxx|xx|zz)(-|$)/i.test(tag) || score < 90 || score > 100)
            return resolve(null);
          resolve({tag,confidence:score/100,source:'chrome.i18n.detectLanguage'});
        } catch { resolve(null); }
      }
      try {
        const result = api.detectLanguage(text,finish);
        if (result && typeof result.then === 'function') result.then(finish,()=>finish(null));
      } catch { finish(null); }
    });
  }
  async function detect(text) {
    try {
      if (!sampleOK(text)) return null;
      const guess = await identify(text);
      if (!guess) return null;
      // Check substantial sentences separately, including same-script language changes.
      const chunks = text.split(/[\n\r.!?。！？؟।]+/u).filter(t => /\p{Letter}/u.test(t));
      if (chunks.length > 1) {
        const candidates = chunks.filter(sampleOK);
        const sample = candidates.length <= 3 ? candidates :
          [candidates[0],candidates[Math.floor(candidates.length/2)],candidates.at(-1)];
        const parts = await Promise.all(sample.map(identify));
        if (parts.some(p => !p || new Intl.Locale(p.tag).language !== new Intl.Locale(guess.tag).language)) return null;
      }
      return guess;
    } catch { return null; }
  }
  globalThis.BeforewordLanguages = Object.freeze({canonical,list,dir,name,detect});
})();

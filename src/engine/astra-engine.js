var A4_LOC = {"code":"ru","bcp47":"ru-RU","label":"Русский / Russian (RU)","searchPh":"Поиск...","autoRe":"^(ru|uk|be|kk)","defaultOn":"auto","wholeSys":"Вся система","ranks":["Звездочёт","Следопыт неба","Звёздный штурман","Орбитальный пилот","Астрофизик","Мастер космоса"],"ach":{"first_light":["Первый свет","Пройдите первую карточку по астрономии"],"streak_5":["Солнечная вспышка","Наберите серию из 5 правильных ответов"],"streak_15":["Сверхновая","Наберите серию из 15 правильных ответов"],"bullseye":["Точно в цель","Наберите 950+ очков в 3D Pinpoint"],"sniper_5":["Орбитальный картограф","Наберите 850+ очков в 5 заданиях Pinpoint"],"star_weaver":["Ткач созвездий","Соберите первое созвездие по звёздам"],"architect":["Звёздный зодчий","Соберите 10 созвездий по звёздам"],"orrery_5":["Пилот оррери","Найдите 5 тел в 3D Солнечной системе"],"inner_4":["Каменные планеты","Откройте Меркурий, Венеру, Землю и Марс"],"giants_4":["Владыки гигантов","Откройте Юпитер, Сатурн, Уран и Нептун"],"solar_9":["Исследователь системы","Откройте Солнце и все 8 планет"],"dwarfs_5":["Охотник пояса Койпера","Откройте все 5 карликовых планет с Хаумеа"],"moons_10":["Покоритель лун","Откройте все 10 спутников Солнечной системы"],"surface_10":["Планетолог","Откройте 10+ ориентиров Луны и Марса"],"zodiac_12":["Хранитель Зодиака","Откройте все 12 созвездий Зодиака"],"stars_15":["Алмазное небо","Откройте 15+ ярчайших звёзд неба"],"deepsky_10":["Глубокий космос","Откройте все 10 объектов глубокого космоса"],"master_80":["Повелитель космоса","Откройте 80+ космических объектов в колоде"]}};
var A4_UI = {"settings_title":"Astra Settings","voice_label":"Pronunciation Voice","voice_hd":"HD Neural","voice_off":"Offline OS","lat_label":"Sky Observer Latitude","lat_n":"45°N","lat_eq":"0° Eq","lat_s":"35°S","sfx":"Sound Effects (SFX)","haptic":"Haptic Feedback","spin":"Auto-Rotate 3D Planets","fast":"Fast Review Mode (3-sec cards)","typing":"Typing Input Bar","foot":"Astra v1.2.2 · Interactive 3D Astronomy","tab_globe":"3D Globe","tab_orrery":"Solar System","tab_horizon":"Horizon","tab_sky360":"360° Sky","whole_sys":"Whole Solar System","grp_star":"Star","grp_planet":"Planets","grp_dwarf":"Dwarf Planets","grp_moon":"Moons","orr_moons_exp":"Moons expanded — tap a moon or confirm this planet:","orr_confirm":"Confirm your choice:","orr_select":"Select","orr_system":"System","orr_exact":"Exact match:","orr_tapped":"You tapped","orr_target":"Target is","orr_revealed":"Revealed:","pp_bullseye":"Bullseye!","pp_great":"Great Shot!","pp_close":"Close!","pp_miss":"Keep Looking","pp_revealed":"Revealed","type_exact":"Exact match!","type_close":"Close enough — accepted!","type_bad":"Not quite — try again or flip card.","conn_prompt":"Connect the stars of","conn_hint":"Hint","conn_show":"Show","tab_overview":"Overview","tab_atlas":"Atlas","tab_awards":"Awards","today":"today","streak":"Streak","best":"Best:","pp_avg":"Pinpoint Avg","achievements":"Achievements","unlocked":"unlocked","difficult":"Difficult Items","no_difficult":"No difficult items right now. Clear skies!","reset_session":"Reset Session","cat_all":"All","cat_world":"Worlds","cat_surface":"Surface","cat_con":"Sky Map","cat_star":"Stars+","search_ph":"Filter by name...","ach_all":"All","ach_earned":"Earned","ach_locked":"Locked","ach_earned_lbl":"Earned:","fallback_2d":"2D Fallback (WebGL unavailable)","data_credits":"Data & Imagery: NASA, ESA, ESO, NOIRLab, Solar System Scope","tt_zoom_in":"Zoom in","tt_zoom_out":"Zoom out","tt_sun_phase":"Sun phase","tt_coord_grid":"Coordinate grid","tt_auto_spin":"Auto-spin","tt_orbit_speed":"Orbit speed","tt_labels":"Labels","tt_whole_sys":"Whole Solar System","tt_search_jump":"Search & jump to any planet or moon","orr_worlds_btn":"Worlds","orr_search_ph":"Search worlds...","tt_subtle_hint":"Subtle line hint","tt_con_lines_hint":"Constellation lines hint","tt_con_lines":"Constellation lines","tt_star_hop":"Play Star-Hop","tt_helper_lines":"Helper lines","tt_ecliptic_eq":"Ecliptic & Equator","tab_photo":"Photo","sky_photo_badge":"Real Astrophotography (tap to zoom)","sky_facing":"Facing","sky_up":"up","sky_sphere_legend":"360° Celestial Sphere","lat_n_short":"N","lat_s_short":"S","dir_n":"N","dir_ne":"NE","dir_e":"E","dir_se":"SE","dir_s":"S","dir_sw":"SW","dir_w":"W","dir_nw":"NW","conn_complete":"Constellation Complete!","conn_connected":"Connected:","conn_lines":"lines","pp_pts":"pts","pp_deg_off":"° off","pp_km_off":"km off","pp_radar_1":"Radar hint","pp_radar_2":"active — tap inside the circle!","orr_found":"Found on 3D Orrery!","orr_highlighted":"Target highlighted in 3D","photo_title":"Real Photograph","photo_custom":"Custom Photo","photo_custom_cap":"Custom Photograph","photo_tap_zoom":"Tap to zoom","lb_zoom":"Zoom","lb_reset":"Reset","lb_close":"Close","hard_badge":"Hard","tt_dashboard":"Astra Studio Dashboard & Collection","tt_close":"Close","tt_clear":"Clear","tt_open_ach":"Open Achievements","tt_close_preview":"Close preview","col_discovered":"Discovered:","col_tap_inspect":"tap to inspect","col_undiscovered":"Undiscovered — review this card to unlock","col_no_match":"No matching objects","ach_unlocked_toast":"Achievement Unlocked","ach_earned_badge":"Earned","ach_empty_filter":"No achievements in this filter yet.","zodiac_lbl":"Zodiac","mag_lbl":"mag","tier_bronze":"Bronze","tier_silver":"Silver","tier_gold":"Gold","tier_mythic":"Mythic","tts_no_voice_pre":"Offline: no","tts_no_voice_post":"voice installed"};
function T(k, fb) { return (typeof A4_UI !== 'undefined' && A4_UI && A4_UI[k] != null && A4_UI[k] !== '') ? A4_UI[k] : (fb || k); }
function a4Dirs() {
  return [T('dir_n','N'),T('dir_ne','NE'),T('dir_e','E'),T('dir_se','SE'),T('dir_s','S'),T('dir_sw','SW'),T('dir_w','W'),T('dir_nw','NW')];
}
function a4NormSearch(s) {
  var str = String(s || '').toLowerCase().replace(/\u00df/g, 'ss').replace(/\u0451/g, '\u0435');
  try { if (typeof str.normalize === 'function') str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
  return str.trim();
}
/* Astra 4.1 — Orbital, Planet, Celestial & Real Photograph Metadata */
var A4_BODIES = {"b_sun":{"id":"b_sun","en":"Sun","ru":"Солнце","cat":"star","hookEn":"Blazing golden plasma sphere with bright granulation cells & glowing corona","hookRu":"Раскалённый шар плазмы с зернистой фотосферой и солнечной короной","r":696340,"er":109.1,"g":27.9,"tilt":7.25,"col":"#F59E0B","selfLit":1,"orr":{"p":null,"orb":0.0,"sz":1.55,"spd":0.0,"ph":0.0,"inc":0.0,"belt":0},"halo":[1.0,0.68,0.18,0.95]},"b_mercury":{"id":"b_mercury","en":"Mercury","ru":"Меркурий","cat":"planet","hookEn":"1st planet · Airless, heavily cratered grey world scarred by towering tectonic cliffs","hookRu":"1-я планета · Безвоздушный серый мир в кратерах и гигантских уступах","r":2439.7,"er":0.38,"g":0.38,"tilt":0.03,"col":"#94A3B8","selfLit":0,"orr":{"p":"b_sun","orb":3.2,"sz":0.25,"spd":1.55,"ph":0.6,"inc":3.5,"belt":0}},"b_venus":{"id":"b_venus","en":"Venus","ru":"Венера","cat":"planet","hookEn":"2nd planet · Featureless creamy-golden cloud shroud — brightest 'star' in Earth's sky","hookRu":"2-я планета · Сплошное кремово-золотое покрывало облаков — ярчайшая «звезда» у горизонта","r":6051.8,"er":0.95,"g":0.9,"tilt":177.4,"col":"#EAB308","selfLit":0,"orr":{"p":"b_sun","orb":4.8,"sz":0.38,"spd":1.12,"ph":2.3,"inc":1.8,"belt":0},"halo":[0.96,0.8,0.48,0.4]},"b_earth":{"id":"b_earth","en":"Earth","ru":"Земля","cat":"planet","hookEn":"3rd planet · Deep blue oceans, green-brown continents, white polar caps & swirling clouds","hookRu":"3-я планета · Синие океаны, материки, белые полярные шапки и спирали циклонов","r":6371.0,"er":1.0,"g":1.0,"tilt":23.44,"col":"#3B82F6","selfLit":0,"orr":{"p":"b_sun","orb":7.2,"sz":0.42,"spd":0.88,"ph":4.0,"inc":0.0,"belt":0},"halo":[0.24,0.64,1.0,0.56]},"b_mars":{"id":"b_mars","en":"Mars","ru":"Марс","cat":"planet","hookEn":"4th planet · Rusty orange-red desert with dark basalt plains & bright white polar caps","hookRu":"4-я планета · Ржаво-красная пустыня с тёмными базальтовыми равнинами и белыми полярными шапками","r":3389.5,"er":0.53,"g":0.38,"tilt":25.19,"col":"#EA580C","selfLit":0,"orr":{"p":"b_sun","orb":10.0,"sz":0.34,"spd":0.68,"ph":5.3,"inc":1.2,"belt":0},"halo":[0.92,0.44,0.25,0.3]},"b_jupiter":{"id":"b_jupiter","en":"Jupiter","ru":"Юпитер","cat":"planet","hookEn":"5th planet · Striped cream-and-rust gas giant stamped with the Great Red Spot","hookRu":"5-я планета · Полосатый гигант в кремово-рыжих поясах с Большим Красным Пятном","r":69911,"er":10.97,"g":2.53,"tilt":3.13,"col":"#D97706","selfLit":0,"orr":{"p":"b_sun","orb":17.6,"sz":0.92,"spd":0.34,"ph":3.1,"inc":0.8,"belt":0},"halo":[0.88,0.72,0.54,0.18]},"b_saturn":{"id":"b_saturn","en":"Saturn","ru":"Сатурн","cat":"planet","hookEn":"6th planet · Butterscotch bands encircled by brilliant icy rings & the dark Cassini Division","hookRu":"6-я планета · Золотистые облачные полосы и широкие ледяные кольца со щелью Кассини","r":58232,"er":9.14,"g":1.07,"tilt":26.73,"col":"#CA8A04","selfLit":0,"orr":{"p":"b_sun","orb":25.6,"sz":0.78,"spd":0.24,"ph":0.5,"inc":1.5,"belt":0},"halo":[0.92,0.82,0.62,0.2],"ring":{"tex":"_astra4-ring-saturn.png","inR":1.2,"outR":2.32}},"b_uranus":{"id":"b_uranus","en":"Uranus","ru":"Уран","cat":"planet","hookEn":"7th planet · Pale cyan-turquoise ice giant tipped 98° on its side with faint vertical rings","hookRu":"7-я планета · Бледно-бирюзовый ледяной гигант на боку (наклон 98°) с тонкими кольцами","r":25362,"er":3.98,"g":0.89,"tilt":97.77,"col":"#38BDF8","selfLit":0,"orr":{"p":"b_sun","orb":31.8,"sz":0.56,"spd":0.16,"ph":2.2,"inc":0.6,"belt":0},"halo":[0.46,0.88,0.96,0.45],"ring":{"tex":"_astra4-ring-uranus.png","inR":1.45,"outR":2.1}},"b_neptune":{"id":"b_neptune","en":"Neptune","ru":"Нептун","cat":"planet","hookEn":"8th planet · Deep cobalt-blue ice giant streaked with bright high-altitude methane clouds","hookRu":"8-я планета · Глубокий кобальтово-синий гигант с белыми полосами метановых облаков","r":24622,"er":3.86,"g":1.14,"tilt":28.32,"col":"#2563EB","selfLit":0,"orr":{"p":"b_sun","orb":36.6,"sz":0.54,"spd":0.12,"ph":4.7,"inc":1.1,"belt":0},"halo":[0.24,0.5,1.0,0.5]},"b_pluto":{"id":"b_pluto","en":"Pluto","ru":"Плутон","cat":"dwarf","hookEn":"Kuiper Belt · Ochre-tan dwarf world stamped with a bright cream Heart (Tombaugh Regio)","hookRu":"Пояс Койпера · Охристо-бежевый мир со знаменитым светлым «сердцем» (область Томбо)","r":1188.3,"er":0.19,"g":0.06,"tilt":122.5,"col":"#C2A383","selfLit":0,"orr":{"p":"b_sun","orb":41.0,"sz":0.26,"spd":0.085,"ph":5.7,"inc":8.5,"belt":2}},"b_ceres":{"id":"b_ceres","en":"Ceres","ru":"Церера","cat":"dwarf","hookEn":"Main Asteroid Belt · Cratered grey dwarf planet dotted with bright white salt deposits","hookRu":"Главный пояс астероидов · Серый мир в кратерах с яркими белыми соляными пятнами","r":469.7,"er":0.07,"g":0.03,"tilt":4.0,"col":"#94A3B8","selfLit":0,"orr":{"p":"b_sun","orb":12.4,"sz":0.22,"spd":0.5,"ph":1.4,"inc":5.0,"belt":1}},"b_eris":{"id":"b_eris","en":"Eris","ru":"Эрида","cat":"dwarf","hookEn":"Scattered Disc · Dazzling frost-white dwarf world (artist's impression — unvisited by spacecraft)","hookRu":"Рассеянный диск · Ослепительно-белый ледяной мир (реконструкция — зонды сюда не долетали)","r":1163,"er":0.18,"g":0.08,"tilt":44.0,"col":"#CBD5E1","selfLit":0,"orr":{"p":"b_sun","orb":49.2,"sz":0.24,"spd":0.055,"ph":3.6,"inc":14.5,"belt":2}},"b_makemake":{"id":"b_makemake","en":"Makemake","ru":"Макемаке","cat":"dwarf","hookEn":"Kuiper Belt · Reddish-tan methane-frosted dwarf world (artist's impression — unvisited)","hookRu":"Пояс Койпера · Красновато-коричневый ледяной мир (реконструкция — зонды не долетали)","r":715,"er":0.11,"g":0.05,"tilt":29.0,"col":"#B45309","selfLit":0,"orr":{"p":"b_sun","orb":46.2,"sz":0.22,"spd":0.068,"ph":1.6,"inc":10.5,"belt":2}},"b_moon":{"id":"b_moon","en":"Moon","ru":"Луна","cat":"moon","hookEn":"Earth's Moon · Bright cratered highlands contrasted by dark basaltic lava 'seas' (maria)","hookRu":"Спутник Земли · Светлые горные кратеры и тёмные базальтовые равнины («моря»)","r":1737.4,"er":0.27,"g":0.17,"tilt":6.68,"col":"#CBD5E1","selfLit":0,"orr":{"p":"b_earth","orb":2.65,"sz":0.27,"spd":1.35,"ph":0.9,"inc":5.0,"belt":0}},"b_io":{"id":"b_io","en":"Io","ru":"Ио","cat":"moon","hookEn":"Jupiter's 1st Galilean moon · Vivid yellow-orange sulfur 'pizza' pocked with dark calderas","hookRu":"1-й Галилеев спутник · Жёлто-оранжевая «пицца» из серы с тёмными кальдерами вулканов","r":1821.6,"er":0.29,"g":0.18,"tilt":0.05,"col":"#EAB308","selfLit":0,"orr":{"p":"b_jupiter","orb":1.65,"sz":0.17,"spd":2.2,"ph":0.4,"inc":0.0,"belt":0}},"b_europa":{"id":"b_europa","en":"Europa","ru":"Европа","cat":"moon","hookEn":"Jupiter's 2nd Galilean moon · Smooth white water-ice shell laced with rusty-red fractures","hookRu":"2-й Галилеев спутник · Гладкий белый ледяной панцирь в сети рыжих разломов","r":1560.8,"er":0.24,"g":0.13,"tilt":0.1,"col":"#93C5FD","selfLit":0,"orr":{"p":"b_jupiter","orb":2.25,"sz":0.16,"spd":1.6,"ph":2.1,"inc":0.4,"belt":0}},"b_ganymede":{"id":"b_ganymede","en":"Ganymede","ru":"Ганимед","cat":"moon","hookEn":"Jupiter's 3rd Galilean moon · Patchwork of dark ancient crust & pale grooved icy bands","hookRu":"3-й Галилеев спутник · Контраст тёмных древних равнин и светлых бороздчатых полос","r":2634.1,"er":0.41,"g":0.15,"tilt":0.2,"col":"#A8A29E","selfLit":0,"orr":{"p":"b_jupiter","orb":2.95,"sz":0.22,"spd":1.12,"ph":4.0,"inc":0.2,"belt":0}},"b_callisto":{"id":"b_callisto","en":"Callisto","ru":"Каллисто","cat":"moon","hookEn":"Jupiter's 4th Galilean moon · Dark charcoal-brown sphere speckled with bright icy impacts","hookRu":"4-й Галилеев спутник · Тёмно-бурая древняя кора, усыпанная светлыми точками кратеров","r":2410.3,"er":0.38,"g":0.13,"tilt":0.2,"col":"#78716C","selfLit":0,"orr":{"p":"b_jupiter","orb":3.7,"sz":0.2,"spd":0.76,"ph":5.5,"inc":0.3,"belt":0}},"b_titan":{"id":"b_titan","en":"Titan","ru":"Титан","cat":"moon","hookEn":"Saturn's largest moon · Solid opaque amber-orange nitrogen haze hiding the surface","hookRu":"Крупнейший спутник Сатурна · Плотная янтарно-оранжевая дымка, скрывающая поверхность","r":2574.7,"er":0.4,"g":0.14,"tilt":0.3,"col":"#D97706","selfLit":0,"orr":{"p":"b_saturn","orb":3.9,"sz":0.27,"spd":1.02,"ph":3.8,"inc":0.3,"belt":0},"halo":[0.95,0.64,0.24,0.52]},"b_enceladus":{"id":"b_enceladus","en":"Enceladus","ru":"Энцелад","cat":"moon","hookEn":"Saturn's inner icy moon · Dazzling snow-white orb scored by blue 'tiger stripes' at the south pole","hookRu":"Ледяной спутник Сатурна · Ослепительно-белый шар с синими «тигровыми полосами» на южном полюсе","r":252.1,"er":0.04,"g":0.011,"tilt":0.0,"col":"#E0F2FE","selfLit":0,"orr":{"p":"b_saturn","orb":2.95,"sz":0.17,"spd":1.95,"ph":1.2,"inc":0.0,"belt":0},"halo":[0.76,0.92,1.0,0.25]},"b_triton":{"id":"b_triton","en":"Triton","ru":"Тритон","cat":"moon","hookEn":"Neptune's largest moon · Pinkish-cream nitrogen frost with 'cantaloupe terrain' & dark geyser streaks","hookRu":"Крупнейший спутник Нептуна · Розоватый азотный иней, «дынный рельеф» и тёмные полосы гейзеров","r":1353.4,"er":0.21,"g":0.08,"tilt":157.0,"col":"#FBCFE8","selfLit":0,"orr":{"p":"b_neptune","orb":2.75,"sz":0.24,"spd":-1.4,"ph":1.9,"inc":16.0,"belt":0}},"b_phobos":{"id":"b_phobos","en":"Phobos","ru":"Фобос","cat":"moon","hookEn":"Mars's inner moon · Dark dusty potato-shaped rock dominated by giant Stickney Crater","hookRu":"Ближний спутник Марса · Тёмно-бурая глыба неправильной формы с огромным кратером Стикни","r":11.3,"er":0.002,"g":0.0006,"tilt":0.0,"col":"#A16207","selfLit":0,"orr":{"p":"b_mars","orb":2.3,"sz":0.22,"spd":2.2,"ph":2.1,"inc":1.0,"belt":0}},"b_charon":{"id":"b_charon","en":"Charon","ru":"Харон","cat":"moon","hookEn":"Pluto's giant partner · Pale grey icy sphere crowned with a rusty-red north pole (Mordor Macula)","hookRu":"Спутник-напарник Плутона · Светло-серый ледяной шар с тёмно-красной полярной шапкой «Мордор»","r":606.0,"er":0.095,"g":0.03,"tilt":0.0,"col":"#9CA3AF","selfLit":0,"orr":{"p":"b_pluto","orb":2.75,"sz":0.44,"spd":1.45,"ph":2.6,"inc":0.0,"belt":0}},"b_haumea":{"id":"b_haumea","en":"Haumea","ru":"Хаумеа","cat":"dwarf","hookEn":"Kuiper Belt · Egg-shaped fast-spinning icy dwarf planet (3.9h day!) with a faint ring & dark red spot","hookRu":"Пояс Койпера · Вытянутая быстро вращающаяся карликовая планета (сутки 3,9 ч!) с тонким кольцом и красным пятном","r":780,"er":0.12,"g":0.04,"tilt":28.2,"col":"#DCE6F2","selfLit":0,"orr":{"p":"b_sun","orb":43.6,"sz":0.23,"spd":0.076,"ph":2.85,"inc":12.5,"belt":2},"ring":{"tex":"_astra4-ring-haumea.png","inR":2.02,"outR":2.36}}};
var A4_CHILDREN = {"b_sun":["b_mercury","b_venus","b_earth","b_mars","b_jupiter","b_saturn","b_uranus","b_neptune","b_pluto","b_haumea","b_ceres","b_eris","b_makemake"],"b_earth":["b_moon"],"b_jupiter":["b_io","b_europa","b_ganymede","b_callisto"],"b_saturn":["b_titan","b_enceladus"],"b_neptune":["b_triton"],"b_mars":["b_phobos"],"b_pluto":["b_charon"]};
var A4_SURFACE = {"sf_tranquility":{"id":"sf_tranquility","body":"b_moon","en":"Sea of Tranquility (Apollo 11)","ru":"Море Спокойствия (Аполлон-11)","kind":"Mare / Landing","ll":[23.47,0.67],"rDeg":10},"sf_tycho":{"id":"sf_tycho","body":"b_moon","en":"Tycho Crater","ru":"Кратер Тихо","kind":"Impact Crater","ll":[-11.2,-43.3],"rDeg":5},"sf_copernicus":{"id":"sf_copernicus","body":"b_moon","en":"Copernicus Crater","ru":"Кратер Коперник","kind":"Impact Crater","ll":[-20.1,9.6],"rDeg":5},"sf_imbrium":{"id":"sf_imbrium","body":"b_moon","en":"Mare Imbrium (Sea of Rains)","ru":"Море Дождей","kind":"Giant Basin","ll":[-15.6,32.8],"rDeg":14},"sf_procellarum":{"id":"sf_procellarum","body":"b_moon","en":"Ocean of Storms (Oceanus Procellarum)","ru":"Океан Бурь","kind":"Lunar Ocean","ll":[-57.4,18.4],"rDeg":18},"sf_crisium":{"id":"sf_crisium","body":"b_moon","en":"Mare Crisium (Sea of Crises)","ru":"Море Кризисов","kind":"Isolated Mare","ll":[59.1,17.0],"rDeg":7},"sf_clavius":{"id":"sf_clavius","body":"b_moon","en":"Clavius Crater","ru":"Кратер Клавий","kind":"Walled Plain","ll":[-14.7,-58.4],"rDeg":6},"sf_spa":{"id":"sf_spa","body":"b_moon","en":"South Pole–Aitken Basin (Far Side)","ru":"Бассейн Южный полюс — Эйткен","kind":"Far-Side Mega Basin","ll":[180.0,-53.0],"rDeg":22},"sf_olympus":{"id":"sf_olympus","body":"b_mars","en":"Olympus Mons","ru":"Гора Олимп (Марс)","kind":"Shield Volcano","ll":[-133.8,18.65],"rDeg":9},"sf_marineris":{"id":"sf_marineris","body":"b_mars","en":"Valles Marineris","ru":"Долины Маринер","kind":"Grand Canyon System","ll":[-59.2,-13.9],"rDeg":14},"sf_hellas":{"id":"sf_hellas","body":"b_mars","en":"Hellas Planitia","ru":"Равнина Эллада","kind":"Impact Basin","ll":[70.0,-42.4],"rDeg":15},"sf_jezero":{"id":"sf_jezero","body":"b_mars","en":"Jezero Crater (Perseverance)","ru":"Кратер Езеро (Perseverance)","kind":"Ancient River Delta","ll":[77.58,18.38],"rDeg":5},"sf_gale":{"id":"sf_gale","body":"b_mars","en":"Gale Crater & Mount Sharp (Curiosity)","ru":"Кратер Гейла (Curiosity)","kind":"Rover Landing Site","ll":[137.8,-5.4],"rDeg":5},"sf_polar_n":{"id":"sf_polar_n","body":"b_mars","en":"Planum Boreum (North Polar Ice Cap)","ru":"Северная полярная шапка Марса","kind":"Water & CO₂ Ice Cap","ll":[0.0,86.0],"rDeg":11}};
var A4_SURF_BY_BODY = {"b_moon":["sf_tranquility","sf_tycho","sf_copernicus","sf_imbrium","sf_procellarum","sf_crisium","sf_clavius","sf_spa"],"b_mars":["sf_olympus","sf_marineris","sf_hellas","sf_jezero","sf_gale","sf_polar_n"]};
var A4_PHOTOS = {"b_sun":"sun","b_mercury":"mercury","b_venus":"venus","b_earth":"earth","b_mars":"mars","b_jupiter":"jupiter","b_saturn":"saturn","b_uranus":"uranus","b_neptune":"neptune","b_pluto":"pluto","b_ceres":"ceres","b_eris":"eris-46","b_makemake":"makemake","b_moon":"moon","b_io":"io","b_europa":"europa","b_ganymede":"ganymede","b_callisto":"callisto","b_titan":"titan","b_enceladus":"enceladus","b_triton":"triton","b_phobos":"phobos-44","b_charon":"charon","sf_tranquility":"sf_tranquility","sf_tycho":"sf_tycho","sf_copernicus":"sf_copernicus","sf_imbrium":"sf_imbrium","sf_procellarum":"sf_procellarum","sf_crisium":"sf_crisium","sf_clavius":"sf_clavius","sf_spa":"sf_spa","sf_olympus":"sf_olympus","sf_marineris":"sf_marineris","sf_hellas":"sf_hellas","sf_jezero":"sf_jezero","sf_gale":"sf_gale","sf_polar_n":"sf_polar_n","con_ori":"nl_orion","con_uma":"nl_ursa_major","con_cas":"nl_cassiopeia","con_sco":"nl_scorpius","con_sgr":"nl_sagittarius","con_cyg":"nl_cygnus","con_tau":"nl_taurus","con_cru":"nl_crux","con_lyr":"nl_lyra","con_leo":"nl_leo","con_gem":"nl_gemini","con_cma":"nl_canis_major","con_per":"nl_perseus","con_and":"nl_andromeda","con_car":"nl_carina","st_sirius":"ph_sirius","st_betelgeuse":"ph_betelgeuse","st_rigel":"nl_orion","st_polaris":"ph_polaris","st_alphacen":"ph_alphacen","st_vega":"nl_lyra","st_aldebaran":"nl_taurus","st_antares":"nl_scorpius","ds_m45":"ph_m45","ds_m42":"ph_m42","ds_m31":"ph_m31","ds_lmc":"ph_lmc","ds_hyades":"nl_taurus","ds_m44":"ph_m44","ds_dbl":"ph_dbl","ds_m13":"ph_m13","pr_solar_eclipse":"ph_sol_ecl","pr_lunar_eclipse":"ph_lun_ecl","pr_perseids":"ph_perseids","pr_geminids":"ph_geminids","pr_find_north":"nl_ursa_major","pr_find_south":"ph_cru","pr_ecliptic":"ph_ecliptic","st_arcturus":"nl_bootes","con_boo":"nl_bootes","st_canopus":"ph_car","st_capella":"nl_auriga","con_aur":"nl_auriga","st_procyon":"nl_canis_minor","st_achernar":"nl_eridanus","st_altair":"nl_aquila","con_aql":"nl_aquila","st_spica":"nl_virgo","con_vir":"nl_virgo","st_deneb":"nl_cygnus","con_her":"nl_hercules","con_umi":"nl_ursa_minor","con_peg":"nl_pegasus","b_haumea":"haumea","con_cmi":"nl_canis_minor","con_dra":"nl_draco","con_cen":"nl_centaurus","con_ari":"nl_aries","con_cnc":"nl_cancer","con_lib":"nl_libra","con_cap":"nl_capricornus","con_aqr":"nl_aquarius","con_psc":"nl_pisces","con_oph":"nl_ophiuchus","con_crb":"nl_corona_borealis","con_cep":"nl_cepheus","con_del":"nl_delphinus","con_psa":"nl_piscis_austrinus","con_eri":"nl_eridanus","con_hya":"nl_hydra","ds_smc":"ph_smc","ds_omega":"ph_omega","st_fomalhaut":"ph_fomalhaut","st_hadar":"nl_centaurus","st_acrux":"nl_crux","st_mimosa":"nl_crux","st_pollux":"nl_gemini","st_castor":"nl_gemini","st_regulus":"nl_leo","st_adhara":"nl_canis_major","st_shaula":"nl_scorpius","st_bellatrix":"nl_orion","pr_planet_vs_star":"ph_conjunction","pr_moon_waxing":"ph_moon_wax","pr_why_not_monthly":"ph_sol_ecl","pr_quadrantids":"ph_perseids","pr_13_zodiac":"nl_ophiuchus","pr_seasons":"earth","pr_solstice_equinox":"ph_ecliptic","pr_star_colors":"ph_star_colors","pr_magnitude":"nl_orion"};
var A4_PHOTO_META = {"b_sun":{"cap":"Extreme ultraviolet view of the Sun's scorching corona & magnetic loops","cred":"NASA / SDO"},"b_mercury":{"cap":"Enhanced-color portrait of Mercury's cratered crust from orbit","cred":"NASA / MESSENGER"},"b_venus":{"cap":"Thick sulfuric-acid cloud decks shrouding Venus in natural color","cred":"NASA / Mariner 10"},"b_earth":{"cap":"The iconic 'Blue Marble' full-disk photograph of Earth","cred":"NASA / Apollo 17"},"b_mars":{"cap":"Mars full-disk view showing Valles Marineris & polar ice","cred":"NASA / Hubble"},"b_jupiter":{"cap":"Jupiter's banded clouds & Great Red Spot captured by Hubble WFC3","cred":"NASA / ESA / Hubble"},"b_saturn":{"cap":"Natural-color Cassini mosaic of Saturn near its 2008 equinox","cred":"NASA / JPL / Cassini"},"b_uranus":{"cap":"True-color Voyager 2 portrait of Uranus's pale cyan atmosphere","cred":"NASA / Voyager 2"},"b_neptune":{"cap":"Voyager 2 view of Neptune's methane clouds & Great Dark Spot","cred":"NASA / Voyager 2"},"b_pluto":{"cap":"Pluto's nitrogen-ice heart (Tombaugh Regio) during the 2015 flyby","cred":"NASA / New Horizons"},"b_ceres":{"cap":"Ceres's cratered globe & bright salt spots imaged by Dawn","cred":"NASA / JPL / Dawn"},"b_eris":{"cap":"Hubble ACS/HRC image of Eris and its moon Dysnomia with marked orbit (Aug 30, 2006)","cred":"NASA / ESA / M. Brown (Caltech)"},"b_makemake":{"cap":"Hubble discovery view of Makemake & its tiny moon MK 2 (unvisited by spacecraft)","cred":"NASA / ESA / Hubble"},"b_moon":{"cap":"Full Moon near-side mosaic showing dark maria & ray craters","cred":"NASA / LRO"},"b_io":{"cap":"Sulfur-painted volcanic plains of Io imaged by Galileo","cred":"NASA / JPL / Galileo"},"b_europa":{"cap":"Europa's fractured water-ice shell hiding a global subsurface ocean","cred":"NASA / JPL / Galileo"},"b_ganymede":{"cap":"Ganymede's mix of dark ancient crust & bright grooved terrain","cred":"NASA / JPL / Galileo"},"b_callisto":{"cap":"Callisto's ancient dark surface speckled with bright icy impacts","cred":"NASA / JPL / Galileo"},"b_titan":{"cap":"Titan's thick golden nitrogen-methane haze photographed by Cassini","cred":"NASA / JPL / Cassini"},"b_enceladus":{"cap":"Enceladus's bright snow-white crust & south-polar ice plumes","cred":"NASA / JPL / Cassini"},"b_triton":{"cap":"Voyager 2 global mosaic of Triton's nitrogen-ice cap & cantaloupe terrain","cred":"NASA / JPL / Voyager 2"},"b_phobos":{"cap":"Mars Reconnaissance Orbiter view of Phobos & Stickney Crater","cred":"NASA / JPL / MRO"},"b_charon":{"cap":"Charon's fractured icy crust & dark red Mordor Macula pole","cred":"NASA / New Horizons"},"sf_tranquility":{"cap":"Buzz Aldrin standing on the Sea of Tranquility during Apollo 11 (1969)","cred":"NASA / Apollo 11"},"sf_tycho":{"cap":"Tycho Crater's steep terraced rim & central peak captured by LRO","cred":"NASA / LRO"},"sf_copernicus":{"cap":"Oblique view of Copernicus Crater & its 800-meter central peaks","cred":"NASA / LRO"},"sf_imbrium":{"cap":"Apollo 17 view across Mare Imbrium toward Copernicus on the horizon","cred":"NASA / Apollo 17"},"sf_procellarum":{"cap":"Lunar Reconnaissance Orbiter view of Oceanus Procellarum's vast lava plains","cred":"NASA / LRO"},"sf_crisium":{"cap":"Apollo 17 orbital mosaic of isolated oval Mare Crisium","cred":"NASA / Apollo 17"},"sf_clavius":{"cap":"Clavius Crater and its signature curving arc of smaller craters","cred":"NASA / LRO"},"sf_spa":{"cap":"Topographic view of the colossal South Pole–Aitken Basin on the lunar far side","cred":"NASA / LRO"},"sf_olympus":{"cap":"Viking 1 mosaic of Olympus Mons — 21.9 km tall & 600 km wide","cred":"NASA / Viking 1"},"sf_marineris":{"cap":"Viking 1 mosaic of the 4,000 km Valles Marineris canyon system","cred":"NASA / Viking 1"},"sf_hellas":{"cap":"Orbital view of Mars's deep 2,300 km Hellas Planitia impact basin","cred":"NASA / MGS / MOLA"},"sf_jezero":{"cap":"Ancient river delta inside Jezero Crater, landing site of Perseverance","cred":"ESA / Mars Express"},"sf_gale":{"cap":"Mount Sharp rising 5.5 km from the floor of Gale Crater","cred":"NASA / JPL / Curiosity"},"sf_polar_n":{"cap":"Swirling troughs of water & dry ice across Mars's North Polar Cap","cred":"NASA / Mars Global Surveyor"},"con_ori":{"cap":"Orion with Betelgeuse, Rigel, the Belt, Shield & Sword (North up)","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_uma":{"cap":"Wide-field photograph of Ursa Major & the Big Dipper (North up)","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_cas":{"cap":"Cassiopeia's crisp 'W' embedded in the northern Milky Way","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_sco":{"cap":"Scorpius & glowing red Antares curving along the Milky Way","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_sgr":{"cap":"Sagittarius's Teapot rising against the Milky Way core","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_cyg":{"cap":"Cygnus (Northern Cross) soaring along the Milky Way","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_tau":{"cap":"Taurus with orange Aldebaran, the Hyades V & Pleiades","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_cru":{"cap":"Crux (Southern Cross) & the dark Coalsack Nebula","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_lyr":{"cap":"Lyra anchored by blazing blue-white Vega","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_leo":{"cap":"Leo's Sickle, Regulus & Denebola in the spring sky","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_gem":{"cap":"Gemini's twins Castor & Pollux on a winter night","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_cma":{"cap":"Canis Major led by dazzling Sirius, the sky's brightest star","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_per":{"cap":"Perseus curving through the Milky Way beside the Double Cluster","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_and":{"cap":"Andromeda's twin star streams & the Andromeda Galaxy (M31)","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_car":{"cap":"Carina's Keel with #2 star Canopus & the Carina Nebula","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_sirius":{"cap":"Hubble portrait of Sirius A with tiny white dwarf companion Sirius B at lower left","cred":"NASA / ESA / Hubble"},"st_betelgeuse":{"cap":"Direct VLT image of red supergiant Betelgeuse's boiling photosphere","cred":"ESO / VLT"},"st_rigel":{"cap":"Orion's bright blue supergiant Rigel (lower right) vs red Betelgeuse (upper left)","cred":"Wikimedia / Astrophotography"},"st_polaris":{"cap":"Hubble view of Polaris (North Star) and its close faint companion","cred":"NASA / ESA / Hubble"},"st_alphacen":{"cap":"Alpha Centauri A & B blazing beside the Southern Milky Way","cred":"ESO / DSS"},"st_vega":{"cap":"Blue-white Vega anchoring Lyra in the Summer Triangle","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_aldebaran":{"cap":"Orange giant Aldebaran shining in front of the V-shaped Hyades","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_antares":{"cap":"Red supergiant Antares glowing at the heart of Scorpius","cred":"E. Slawik / NOIRLab / NSF / AURA"},"ds_m45":{"cap":"Pleiades (M45) blue reflection nebulae around hot young stars","cred":"NASA / ESA / AURA"},"ds_m42":{"cap":"Hubble mosaic of the Orion Nebula (M42), a nearby stellar nursery","cred":"NASA / ESA / Hubble"},"ds_m31":{"cap":"Andromeda Galaxy (M31) & its satellite galaxies M32 and M110","cred":"Astrophotography / H-alpha"},"ds_lmc":{"cap":"Large Magellanic Cloud (LMC) glowing in the southern sky","cred":"ESO / Astrophotography"},"ds_hyades":{"cap":"Hyades V-shaped open cluster with foreground star Aldebaran","cred":"E. Slawik / NOIRLab / NSF / AURA"},"ds_m44":{"cap":"Beehive Cluster (M44 / Praesepe) in Cancer","cred":"Wikimedia / Astrophotography"},"ds_dbl":{"cap":"Double Cluster in Perseus (NGC 869 & NGC 884)","cred":"Hunter Wilson / Astrophotography"},"ds_m13":{"cap":"Hubble portrait of the Great Hercules Globular Cluster (M13)","cred":"NASA / ESA / Hubble"},"pr_solar_eclipse":{"cap":"Total solar eclipse revealing the pearly solar corona","cred":"Luc Viatour / Astrophotography"},"pr_lunar_eclipse":{"cap":"Total 'Blood Moon' lunar eclipse lit by Earth's refracted sunset glow","cred":"Astrophotography"},"pr_perseids":{"cap":"Perseid meteors streaking across the Milky Way in August","cred":"NASA / Bill Ingalls"},"pr_geminids":{"cap":"Geminid meteors radiating from Gemini above a desert sky","cred":"ESO / Petr Horálek"},"pr_find_north":{"cap":"Big Dipper pointers (Merak → Dubhe) leading straight to Polaris","cred":"Wikimedia / Astrophotography"},"pr_find_south":{"cap":"Crux (Southern Cross) & the Pointers used to find true South","cred":"ESO / Astrophotography"},"pr_ecliptic":{"cap":"Planetary alignment tracing the Ecliptic arc above Earth's horizon","cred":"ESO / VLT"},"st_arcturus":{"cap":"Boötes & brilliant orange giant Arcturus — brightest star of the Northern Celestial Hemisphere","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_boo":{"cap":"Boötes kite constellation anchored by orange giant Arcturus","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_canopus":{"cap":"Carina & #2 star Canopus glowing along the southern Milky Way","cred":"NASA / ESA / JWST"},"st_capella":{"cap":"Auriga pentagon crowned by golden giant Capella","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_aur":{"cap":"Auriga's pentagon crowned by golden Capella & The Kids","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_procyon":{"cap":"Canis Minor & bright white-yellow Procyon in the Winter Triangle","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_achernar":{"cap":"Eridanus & fast-spinning blue star Achernar","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_altair":{"cap":"Aquila & fast-spinning Altair at the southern tip of the Summer Triangle","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_aql":{"cap":"Aquila & bright Altair soaring beside the Great Rift","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_spica":{"cap":"Virgo & blazing blue-white binary star Spica","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_vir":{"cap":"Virgo & blue-white Spica across the spring sky","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_deneb":{"cap":"Cygnus & ultra-luminous supergiant Deneb in the Milky Way","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_her":{"cap":"Hercules's Keystone, outstretched limbs & M13 cluster","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_umi":{"cap":"Ursa Minor & Polaris marking the North Celestial Pole (North up)","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_peg":{"cap":"The Great Square of Pegasus & its outstretched forelegs","cred":"E. Slawik / NOIRLab / NSF / AURA"},"b_haumea":{"cap":"Hubble Space Telescope observation of Haumea and its moons Hiʻiaka & Namaka (unvisited by spacecraft)","cred":"NASA / ESA / Hubble"},"con_cmi":{"cap":"Canis Minor with bright Procyon & Gomeisa","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_dra":{"cap":"Draco's diamond Head and long winding body around the North Pole","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_cen":{"cap":"Centaurus with Alpha & Beta Centauri framing the Southern Cross","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_ari":{"cap":"Aries led by orange Hamal, Sheratan & Mesarthim","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_cnc":{"cap":"Cancer & the sparkling Beehive Cluster (M44) at its center","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_lib":{"cap":"Libra's diamond balance between Virgo and Scorpius","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_cap":{"cap":"Capricornus's wide arrowhead silhouette in the autumn sky","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_aqr":{"cap":"Aquarius with its Water Jar Y-asterism & flowing streams","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_psc":{"cap":"Pisces's Circlet & twin ribbons meeting at Alrescha","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_oph":{"cap":"Ophiuchus rising directly north of Scorpius & Antares","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_crb":{"cap":"Corona Borealis's crisp 7-star tiara & Alphecca","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_cep":{"cap":"Cepheus's crooked house outlined in the northern Milky Way","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_del":{"cap":"Delphinus's compact jumping-dolphin diamond beside Aquila","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_psa":{"cap":"Piscis Austrinus anchored by lonely bright Fomalhaut","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_eri":{"cap":"The winding celestial river Eridanus from Cursa to Achernar","cred":"E. Slawik / NOIRLab / NSF / AURA"},"con_hya":{"cap":"Hydra's pentagonal Head & Alphard stretching across the sky","cred":"E. Slawik / NOIRLab / NSF / AURA"},"ds_smc":{"cap":"Small Magellanic Cloud (SMC) dwarf satellite galaxy in the southern sky","cred":"ESO / Digitized Sky Survey 2"},"ds_omega":{"cap":"Omega Centauri (NGC 5139) — 10 million stars packed into the Milky Way's largest globular cluster","cred":"ESO / Hubble"},"st_fomalhaut":{"cap":"Hubble coronagraph image of Fomalhaut and its icy debris ring ('Eye of Sauron')","cred":"NASA / ESA / Hubble"},"st_hadar":{"cap":"Hadar (Beta Centauri) shining right beside Alpha Centauri near the Southern Cross","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_acrux":{"cap":"Acrux (Alpha Crucis) anchoring the foot of Crux (Southern Cross)","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_mimosa":{"cap":"Mimosa (Beta Crucis) glowing blue-white on the eastern arm of Crux","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_pollux":{"cap":"Golden giant Pollux — the brighter twin head of Gemini","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_castor":{"cap":"Castor (a sextuple star system!) paired with Pollux in Gemini","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_regulus":{"cap":"Fast-spinning blue-white Regulus anchoring the base of Leo's Sickle","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_adhara":{"cap":"Ultra-bright blue giant Adhara (Epsilon Canis Majoris) below Sirius in Canis Major","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_shaula":{"cap":"Blazing blue stinger star Shaula (Lambda Scorpii) at the tip of Scorpius's tail","cred":"E. Slawik / NOIRLab / NSF / AURA"},"st_bellatrix":{"cap":"Blue-white giant Bellatrix marking Orion's western shoulder opposite red Betelgeuse","cred":"E. Slawik / NOIRLab / NSF / AURA"},"pr_planet_vs_star":{"cap":"Steady shining planets contrasted against twinkling background stars over the horizon","cred":"ESO / Astrophotography"},"pr_moon_waxing":{"cap":"Waxing Moon illuminated on the right (Northern Hemisphere) — 'DOC' mnemonic in action","cred":"Wikimedia / Astrophotography"},"pr_why_not_monthly":{"cap":"Total solar eclipse — only possible when New Moon crosses the 5° inclined lunar nodes","cred":"Luc Viatour / Astrophotography"},"pr_quadrantids":{"cap":"Bright meteor streaking across a dark starry sky during a peak annual shower","cred":"NASA / Bill Ingalls"},"pr_13_zodiac":{"cap":"Ophiuchus — the 13th constellation crossed by the Sun along the Ecliptic each December","cred":"E. Slawik / NOIRLab / NSF / AURA"},"pr_seasons":{"cap":"Earth's 23.4° axial tilt drives the seasons as our planet orbits the Sun","cred":"NASA / Apollo 17"},"pr_solstice_equinox":{"cap":"The Ecliptic arc sweeping across the night sky, governing solstices & equinoxes","cred":"ESO / VLT"},"pr_star_colors":{"cap":"Blue hot stars vs golden-orange cooler stars — temperature written directly in starlight","cred":"ESO / Astrophotography"},"pr_magnitude":{"cap":"Orion displays the full naked-eye magnitude ladder from Rigel (+0.1) down to faint mag +5 stars","cred":"E. Slawik / NOIRLab / NSF / AURA"}};
var A4_CONS = {"con_uma":{"id":"con_uma","iau":"UMa","en":"Ursa Major","ru":"Большая Медведица","z":0,"hemi":"N","best":"April","br":"Alioth (mag +1.76)","c":[164.43,52.51],"r":26.6,"s":[[165.93,61.75,1.79,5,"Dubhe"],[165.45,56.38,2.37,2,"Merak"],[178.45,53.69,2.44,2,"Phecda"],[183.85,57.03,3.31,2,"Megrez"],[193.5,55.96,1.77,2,"Alioth"],[200.97,54.93,2.23,2,"Mizar"],[206.88,49.31,1.86,1,"Alkaid"],[142.88,63.06,3.65,3,"23 UMa"],[127.57,60.72,3.35,4,"Muscida"],[147.75,59.04,3.8,3,"υ UMa"],[143.22,51.68,3.17,3,"θ UMa"],[134.8,48.04,3.14,2,"Talitha (ι)"],[135.91,47.16,3.57,2,"κ UMa"],[176.51,47.78,3.69,5,"χ UMa"],[167.42,44.5,3.01,5,"ψ UMa"],[154.27,42.91,3.45,2,"Tania Bor (λ)"],[155.58,41.5,3.05,6,"Tania Aus (μ)"],[169.62,33.09,3.48,5,"Alula Bor (ν)"],[169.55,31.53,3.79,4,"Alula Aus (ξ)"]],"l":[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6],[0,7],[7,8],[8,9],[9,1],[9,10],[10,11],[10,12],[2,13],[13,14],[14,16],[16,15],[14,17],[17,18],[16,10]],"hop":{"from":"Polaris & Arcturus","pts":[[165.45,56.38],[165.93,61.75],[37.95,89.26]],"en":"Start here! The 7-star Big Dipper is the sky's master signpost: draw a line from Merak through Dubhe ×5 to hit Polaris, or 'arc to Arcturus' along its curved handle.","ru":"Главный ориентир северного неба: две крайние звезды ковша (Мерак → Дубхе ×5) указывают прямо на Полярную звезду, а дуга ручки ведёт к Арктуру."}},"con_umi":{"id":"con_umi","iau":"UMi","en":"Ursa Minor","ru":"Малая Медведица","z":0,"hemi":"N","best":"June","br":"Polaris (mag +1.98)","c":[236.45,80.02],"r":10.7,"s":[[37.95,89.26,1.98,3,"Polaris"],[263.05,86.59,4.35,2,"Yildun"],[251.5,82.04,4.23,4,"Epsilon"],[236.02,77.79,4.32,2,"Zeta"],[222.68,74.16,2.08,5,"Kochab"],[230.18,71.83,3.05,2,"Pherkad"],[244.38,75.76,4.95,3,"Eta"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],"hop":{"from":"Big Dipper (Merak → Dubhe ×5)","pts":[[165.45,56.38],[165.93,61.75],[37.95,89.26]],"en":"Extend the front edge of the Big Dipper's bowl (Merak → Dubhe) 5 times straight up to land directly on Polaris at the tip of the Little Dipper's handle.","ru":"Продлите переднюю стенку ковша Большой Медведицы (Мерак → Дубхе) вверх в 5 раз — попадёте точно в Полярную звезду на кончике ручки Малого Ковша."}},"con_ori":{"id":"con_ori","iau":"Ori","en":"Orion","ru":"Орион","z":0,"hemi":"Eq","best":"January","br":"Rigel (mag +0.13) & Betelgeuse (mag +0.50)","c":[83.14,4.07],"r":17.1,"s":[[88.8,7.41,0.5,6,"Betelgeuse"],[81.28,6.35,1.64,1,"Bellatrix"],[83.0,-0.3,2.23,0,"Mintaka"],[84.05,-1.2,1.69,1,"Alnilam"],[85.2,-1.94,1.77,0,"Alnitak"],[78.63,-8.2,0.13,1,"Rigel"],[86.94,-9.67,2.09,1,"Saiph"],[83.78,9.93,3.39,0,"Meissa"],[83.82,-5.39,3.2,0,"Orion Nebula"],[72.46,6.96,3.19,3,"Tabit (π³)"],[73.56,2.44,3.72,1,"π⁵ Ori"],[72.65,10.15,4.35,2,"π² Ori"],[91.89,9.65,4.12,2,"μ Ori"],[92.98,14.21,4.48,1,"ξ Ori"],[88.59,20.28,4.41,4,"χ¹ Ori"]],"l":[[7,0],[7,1],[0,1],[0,4],[1,2],[2,3],[3,4],[2,5],[4,6],[3,8],[1,9],[9,11],[9,10],[0,12],[12,13],[13,14]],"hop":{"from":"Orion's Belt (Master Winter Guide)","pts":[[83.0,-0.3],[85.2,-1.94],[101.28,-16.72]],"en":"Impossible to miss in winter: spot the 3 evenly spaced Belt stars framed by fiery red Betelgeuse above and blazing blue Rigel below. The Belt points down-left to Sirius and up-right to Aldebaran & the Pleiades.","ru":"Невозможно не узнать зимой: 3 звезды Пояса Ориона в ровной линии между красной Бетельгейзе сверху и голубым Ригелем снизу. Пояс указывает вниз-влево на Сириус и вверх-вправо на Альдебаран и Плеяды."}},"con_cas":{"id":"con_cas","iau":"Cas","en":"Cassiopeia","ru":"Кассиопея","z":0,"hemi":"N","best":"November","br":"Schedar (mag +2.23)","c":[14.85,60.36],"r":7.2,"s":[[2.3,59.15,2.27,3,"Caph"],[10.13,56.54,2.23,5,"Schedar"],[14.18,60.72,2.47,1,"Gamma Cas"],[21.45,60.24,2.68,2,"Ruchbah"],[28.6,63.67,3.38,1,"Segin"]],"l":[[0,1],[1,2],[2,3],[3,4]],"hop":{"from":"Big Dipper → Polaris → Opposite Side","pts":[[183.85,57.03],[37.95,89.26],[14.18,60.72]],"en":"Look directly across Polaris from the Big Dipper to spot a crisp \"W\" (or \"M\") swimming inside the Milky Way. The deeper V of the W points straight toward the Andromeda Galaxy (M31).","ru":"Посмотрите через Полярную звезду строго напротив Большой Медведицы — увидите чёткую букву «W» (или «М») в полосе Млечного Пути. Остриё правой галочки указывает на Галактику Андромеды."}},"con_cyg":{"id":"con_cyg","iau":"Cyg","en":"Cygnus","ru":"Лебедь","z":0,"hemi":"N","best":"September","br":"Deneb (mag +1.25)","c":[302.33,40.73],"r":16.6,"s":[[310.36,45.28,1.25,2,"Deneb"],[305.56,40.26,2.23,3,"Sadr"],[292.68,27.96,3.08,5,"Albireo"],[296.24,45.13,2.87,1,"Fawaris (δ)"],[292.43,51.73,3.79,2,"ι Cyg"],[289.28,53.37,3.77,4,"κ Cyg"],[311.55,33.97,2.48,5,"Gienah (ε)"],[318.23,30.23,3.2,4,"ζ Cyg"],[299.08,35.08,3.89,5,"η Cyg"]],"l":[[0,1],[1,8],[8,2],[1,3],[3,4],[4,5],[1,6],[6,7]],"hop":{"from":"Summer Triangle (Deneb–Vega–Altair)","pts":[[279.22,38.78],[310.35,45.28],[297.7,8.87]],"en":"Find the giant Summer Triangle overhead in summer — Deneb forms its northeastern corner and the tail of the Northern Cross soaring directly down the Milky Way.","ru":"Найдите высоко в летнем небе Летний треугольник (Вега — Денеб — Альтаир): Денеб — хвост Лебедя, чей «Северный крест» летит прямо вдоль Млечного Пути."}},"con_lyr":{"id":"con_lyr","iau":"Lyr","en":"Lyra","ru":"Лира","z":0,"hemi":"N","best":"August","br":"Vega (mag +0.03)","c":[282.11,36.51],"r":4.4,"s":[[279.23,38.78,0.03,2,"Vega"],[281.08,39.67,4.7,2,"Epsilon"],[281.19,37.6,4.36,2,"Zeta"],[283.63,36.9,4.22,6,"Delta"],[284.74,32.69,3.25,2,"Sulafat (γ)"],[282.52,33.36,3.52,1,"Sheliak (β)"]],"l":[[0,1],[0,2],[1,2],[2,3],[3,4],[4,5],[5,2]],"hop":{"from":"Summer Triangle (Brightest Corner: Vega)","pts":[[310.35,45.28],[279.22,38.78]],"en":"Look straight up on summer evenings for blinding blue-white Vega (5th brightest star in the entire sky) with a tiny neat parallelogram of 4 stars hanging beside it.","ru":"Ищите в зените летними вечерами ослепительно бело-голубую Вегу (5-я по яркости звезда всего неба) и аккуратный маленький параллелограмм рядом с ней."}},"con_aql":{"id":"con_aql","iau":"Aql","en":"Aquila","ru":"Орёл","z":0,"hemi":"Eq","best":"August","br":"Altair (mag +0.76)","c":[293.79,5.22],"r":13.2,"s":[[297.7,8.87,0.76,2,"Altair"],[296.56,10.61,2.72,5,"Tarazed (γ)"],[298.83,6.41,3.71,4,"Alshain (β)"],[286.35,13.86,2.99,2,"Okab (ζ)"],[284.91,15.07,4.02,5,"ε Aql"],[291.37,3.11,3.36,3,"δ Aql"],[286.56,-4.88,3.43,1,"λ Aql"],[294.18,-1.29,4.36,1,"ι Aql"],[298.12,1.01,3.87,3,"η Aql"],[302.83,-0.82,3.24,1,"θ Aql"]],"l":[[1,0],[0,2],[1,3],[3,4],[1,5],[5,3],[5,7],[7,6],[5,8],[8,9],[2,9]],"hop":{"from":"Summer Triangle (Southern Tip: Altair)","pts":[[279.22,38.78],[297.7,8.87]],"en":"Altair forms the sharp southern point of the Summer Triangle — instantly recognized by its two symmetric flanking stars (Tarazed & Alshain) in a tight trio pointing straight at Vega.","ru":"Альтаир образует южную вершину Летнего треугольника — безошибочно узнаётся по двум симметричным звёздам-спутникам по бокам, вытянутым линией к Веге."}},"con_tau":{"id":"con_tau","iau":"Tau","en":"Taurus","ru":"Телец","z":1,"hemi":"N","best":"January","br":"Aldebaran (mag +0.86)","c":[65.52,15.83],"r":19.6,"s":[[68.98,16.51,0.86,5,"Aldebaran"],[67.15,19.18,3.53,5,"Ain (ε)"],[65.73,17.54,3.76,5,"δ Tau"],[64.95,15.63,3.65,5,"Prima (γ)"],[67.17,15.87,3.4,2,"θ Tau"],[81.57,28.61,1.65,1,"Elnath (β)"],[84.41,21.14,3.0,1,"Tianguan (ζ)"],[60.17,12.49,3.41,1,"λ Tau"],[51.79,9.73,3.73,1,"ξ Tau"],[51.2,9.03,3.6,4,"ο Tau"],[60.79,5.99,3.91,2,"ν Tau"]],"l":[[5,1],[1,2],[2,3],[3,4],[4,0],[0,6],[3,7],[7,8],[8,9],[7,10]],"hop":{"from":"Orion's Belt Up-Right → Aldebaran → Pleiades","pts":[[85.2,-1.94],[83.0,-0.3],[68.98,16.51],[56.88,24.11]],"en":"Follow Orion's Belt upward and to the right straight into orange Aldebaran (the Bull's eye in the V-shaped Hyades) — keep going a little farther to hit the sparkling Pleiades (Seven Sisters)!","ru":"Продлите Пояс Ориона вверх и вправо — сразу упрётесь в оранжевый Альдебаран (глаз Тельца в «галочке» Гиад), а чуть дальше блестит скопление Плеяды."}},"con_gem":{"id":"con_gem","iau":"Gem","en":"Gemini","ru":"Близнецы","z":1,"hemi":"N","best":"February","br":"Pollux (mag +1.14) & Castor (mag +1.58)","c":[106.51,24.28],"r":12.4,"s":[[113.65,31.89,1.58,2,"Castor"],[116.33,28.03,1.14,5,"Pollux"],[107.78,30.25,4.41,5,"τ Gem"],[100.98,25.13,2.98,4,"Mebsuta (ε)"],[95.74,22.51,2.88,6,"Tejat (μ)"],[93.72,22.51,3.31,6,"Propus (η)"],[103.2,33.96,3.6,2,"θ Gem"],[111.43,27.8,3.79,4,"ι Gem"],[113.98,26.9,4.06,6,"υ Gem"],[110.03,21.98,3.53,3,"Wasat (δ)"],[106.03,20.57,3.79,4,"Mekbuda (ζ)"],[99.43,16.4,1.93,2,"Alhena (γ)"],[109.52,16.54,3.58,2,"λ Gem"],[101.32,12.9,3.36,3,"Alzirr (ξ)"],[116.11,24.4,3.57,4,"κ Gem"]],"l":[[0,2],[2,6],[2,3],[3,4],[4,5],[2,7],[7,8],[8,1],[1,14],[8,9],[9,10],[10,11],[9,12],[12,13]],"hop":{"from":"Rigel → Betelgeuse → Castor & Pollux","pts":[[78.62,-8.2],[88.8,7.41],[113.65,31.89]],"en":"Draw a diagonal from blue Rigel through red Betelgeuse in Orion and keep going straight up-left to land right on the bright twin heads Castor and Pollux.","ru":"Проведите диагональ через Орион от Ригеля через Бетельгейзе вверх-влево — выйдете прямо на пару ярких звёзд Кастор и Поллукс."}},"con_leo":{"id":"con_leo","iau":"Leo","en":"Leo","ru":"Лев","z":1,"hemi":"N","best":"April","br":"Regulus (mag +1.35)","c":[156.77,18.5],"r":20.0,"s":[[152.09,11.97,1.35,1,"Regulus"],[151.83,16.76,3.52,2,"η Leo"],[154.99,19.84,2.08,5,"Algieba (γ)"],[154.17,23.42,3.44,3,"Adhafera (ζ)"],[148.19,26.01,3.88,5,"Rasalas (μ)"],[146.46,23.77,2.98,4,"Algenubi (ε)"],[168.53,20.52,2.56,2,"Zosma (δ)"],[168.56,15.43,3.33,2,"Chertan (θ)"],[177.26,14.57,2.14,2,"Denebola (β)"],[145.29,9.89,3.52,3,"Subra (ο)"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[6,8],[8,7],[7,0],[6,7],[0,9]],"hop":{"from":"Big Dipper Bowl Downward (Megrez → Phecda)","pts":[[183.85,57.03],[178.45,53.69],[152.1,11.97]],"en":"Use the Big Dipper's bowl pointing DOWN instead of up (\"drip water out of the Dipper onto the Lion's back\") to spot Leo's backwards question-mark Sickle and Regulus.","ru":"Опустите линию от задней стенки ковша Большой Медведицы вниз — попадёте прямо на спину Льва и его знаменитый «перевёрнутый знак вопроса» с Регулом."}},"con_sco":{"id":"con_sco","iau":"Sco","en":"Scorpius","ru":"Скорпион","z":1,"hemi":"S","best":"July","br":"Antares (mag +0.96)","c":[252.84,-33.91],"r":17.4,"s":[[241.36,-19.81,2.62,1,"Acrab (β)"],[240.08,-22.62,2.32,1,"Dschubba (δ)"],[239.71,-26.11,2.89,1,"π Sco"],[245.3,-25.59,2.89,1,"Alniyat (σ)"],[247.35,-26.43,0.96,6,"Antares (α)"],[248.97,-28.22,2.82,1,"τ Sco"],[252.54,-34.29,2.29,5,"Larawag (ε)"],[252.97,-38.05,3.04,1,"μ¹ Sco"],[253.65,-42.36,3.62,5,"ζ² Sco"],[258.04,-43.24,3.33,3,"η Sco"],[264.33,-43.0,1.87,3,"Sargas (θ)"],[266.89,-40.13,3.03,3,"ι¹ Sco"],[265.62,-39.03,2.41,1,"κ Sco"],[263.4,-37.1,1.63,1,"Shaula (λ)"],[262.69,-37.3,2.69,1,"Lesath (υ)"]],"l":[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14]],"hop":{"from":"Low Southern Summer Horizon (Red Antares)","pts":[[201.3,-11.16],[247.35,-26.43]],"en":"Look low in the south on summer nights for a dramatic J-shaped fishhook anchored by glowing red supergiant Antares (\"Rival of Mars\") with 3 fanned claw stars to its right.","ru":"Ищите низко над южным горизонтом летом огромный «рыболовный крючок» с ярко-красным Антаресом («Соперник Марса») в сердце и тройкой клешней справа."}},"con_sgr":{"id":"con_sgr","iau":"Sgr","en":"Sagittarius","ru":"Стрелец","z":1,"hemi":"S","best":"August","br":"Kaus Australis (mag +1.85)","c":[280.98,-27.73],"r":10.6,"s":[[276.04,-34.38,1.85,1,"Kaus Australis"],[275.25,-29.83,2.7,5,"Kaus Media"],[276.99,-25.42,2.81,5,"Kaus Borealis"],[271.45,-30.42,2.99,5,"Alnasl (γ)"],[283.82,-26.3,2.02,1,"Nunki (σ)"],[285.65,-29.88,2.6,2,"Ascella (ζ)"],[281.41,-26.99,3.17,1,"φ Sgr"],[286.74,-27.67,3.32,5,"τ Sgr"],[287.44,-21.02,2.89,3,"Albaldah (π)"],[286.17,-21.74,3.77,4,"ο Sgr"],[284.43,-21.11,3.51,5,"ξ² Sgr"],[274.41,-36.76,3.11,6,"η Sgr"]],"l":[[3,1],[1,0],[0,3],[1,2],[2,6],[6,4],[4,7],[7,5],[5,0],[6,5],[1,6],[4,9],[9,8],[9,10],[0,11]],"hop":{"from":"Just East (Left) of Scorpius's Stinger","pts":[[263.4,-37.1],[276.05,-34.38]],"en":"Look immediately left (east) of Scorpius's stinger to spot the iconic \"Teapot\" asterism — the glowing band of the Milky Way literally rises like steam right out of its spout!","ru":"Посмотрите сразу левее хвоста Скорпиона — увидите знаменитый «Чайник», из носика которого вверх поднимается самое яркое «облако пара» Млечного Пути."}},"con_cma":{"id":"con_cma","iau":"CMa","en":"Canis Major","ru":"Большой Пёс","z":0,"hemi":"S","best":"February","br":"Sirius (mag −1.46 — Sky #1!)","c":[102.88,-22.09],"r":10.6,"s":[[101.29,-16.72,-1.46,2,"Sirius"],[95.67,-17.96,1.98,1,"Mirzam (β)"],[105.94,-15.63,4.12,1,"Muliphein (γ)"],[103.53,-12.04,4.08,5,"θ CMa"],[105.76,-23.83,3.02,1,"ο² CMa"],[107.1,-26.39,1.84,3,"Wezen (δ)"],[104.66,-28.97,1.5,1,"Adhara (ε)"],[111.02,-29.3,2.45,1,"Aludra (η)"],[95.08,-30.06,3.02,1,"Furud (ζ)"],[99.17,-19.26,3.95,5,"ν² CMa"]],"l":[[1,0],[0,3],[3,2],[2,0],[0,4],[4,5],[5,7],[5,6],[0,9],[9,8]],"hop":{"from":"Orion's Belt Down-Left → Sirius","pts":[[83.0,-0.3],[85.2,-1.94],[101.28,-16.72]],"en":"Follow the 3 stars of Orion's Belt down and to the left — you can't miss Sirius, the single brightest star in the entire night sky, flashing rainbow colors low on the horizon.","ru":"Продлите Пояс Ориона вниз и влево — вы мгновенно упрётесь в Сириус, самую яркую звезду всего ночного неба, переливающуюся всеми цветами радуги."}},"con_cmi":{"id":"con_cmi","iau":"CMi","en":"Canis Minor","ru":"Малый Пёс","z":0,"hemi":"Eq","best":"March","br":"Procyon (mag +0.34)","c":[113.31,6.76],"r":4.0,"s":[[114.83,5.22,0.34,3,"Procyon"],[111.79,8.29,2.89,1,"Gomeisa"]],"l":[[0,1]],"hop":{"from":"Winter Triangle (Betelgeuse–Sirius–Procyon)","pts":[[88.8,7.41],[114.83,5.22],[101.28,-16.72]],"en":"Complete an almost equilateral Winter Triangle to the left of red Betelgeuse and above blazing Sirius — Procyon sits right at its eastern corner with one companion star (Gomeisa).","ru":"Достройте почти равносторонний Зимний треугольник от Бетельгейзе и Сириуса влево — в его восточной вершине сияет Процион со звездой Гомейса."}},"con_boo":{"id":"con_boo","iau":"Boo","en":"Boötes","ru":"Волопас","z":0,"hemi":"N","best":"June","br":"Arcturus (mag −0.05 — Northern Sky #1!)","c":[219.03,27.72],"r":14.0,"s":[[213.92,19.18,-0.05,5,"Arcturus"],[221.25,27.07,2.37,5,"Izar (ε)"],[228.88,33.31,3.47,4,"δ Boo"],[225.49,40.39,3.5,4,"Nekkar (β)"],[218.02,38.31,3.03,2,"Seginus (γ)"],[217.96,30.37,3.58,5,"ρ Boo"],[208.67,18.4,2.68,4,"Muphrid (η)"],[220.29,13.73,3.78,2,"ζ Boo"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,5],[0,6],[0,7]],"hop":{"from":"Big Dipper Handle (\"Arc to Arcturus!\")","pts":[[193.5,55.96],[200.97,54.93],[206.88,49.31],[213.93,19.18]],"en":"Follow the natural curve of the Big Dipper's handle downward ('Arc to Arcturus!') straight into golden-orange Arcturus at the bottom tip of Boötes's Kite shape.","ru":"Продлите плавную дугу ручки Большого Ковша вниз — вы попадёте прямо в оранжево-золотой Арктур в основании «воздушного змея» Волопаса."}},"con_aur":{"id":"con_aur","iau":"Aur","en":"Auriga","ru":"Возничий","z":0,"hemi":"N","best":"February","br":"Capella (mag +0.08)","c":[80.29,39.67],"r":11.1,"s":[[79.17,46.0,0.08,4,"Capella"],[89.88,44.95,1.9,2,"Menkalinan (β)"],[89.93,37.21,2.62,2,"Mahasim (θ)"],[81.57,28.61,1.65,1,"Elnath (β Tau)"],[74.25,33.17,2.69,5,"Hassaleh (ι)"],[75.49,43.82,2.99,3,"Almaaz (ε)"],[75.62,41.08,3.75,5,"Haedus I (ζ)"],[76.63,41.23,3.17,1,"Haedus II (η)"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[5,6],[6,7],[7,5]],"hop":{"from":"Big Dipper Bowl Top (Megrez → Dubhe → Capella)","pts":[[183.85,57.03],[165.93,61.75],[79.17,46.0]],"en":"Look straight above Orion and Taurus in winter for a bold five-sided pentagon anchored at the top by brilliant golden Capella (6th brightest star in the sky).","ru":"Поднимите взгляд прямо над Орионом и Тельцом зимой — увидите чёткий пятиугольник с ярко-жёлтой Капеллой (6-я по яркости звезда неба) в вершине."}},"con_per":{"id":"con_per","iau":"Per","en":"Perseus","ru":"Персей","z":0,"hemi":"N","best":"December","br":"Mirfak (mag +1.79)","c":[50.6,45.0],"r":14.5,"s":[[42.67,55.9,3.76,5,"η Per"],[46.2,53.51,2.93,4,"γ Per"],[51.08,49.86,1.79,3,"Mirfak (α)"],[55.73,47.79,3.01,1,"δ Per"],[59.46,40.01,2.89,1,"ε Per"],[58.53,31.88,2.85,1,"ζ Per"],[56.08,32.29,3.83,1,"Atik (ο)"],[47.04,40.96,2.12,1,"Algol (β)"],[46.3,38.84,3.39,6,"ρ Per"],[47.27,44.86,3.8,5,"κ Per"],[43.56,52.76,3.95,4,"τ Per"],[47.26,49.61,4.05,4,"ι Per"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[2,11],[11,9],[9,7],[7,8],[1,10],[10,11]],"hop":{"from":"Between Cassiopeia's W and the Pleiades","pts":[[21.45,60.24],[51.08,49.86],[56.88,24.11]],"en":"Trace a curve along the Milky Way from the left end of Cassiopeia's \"W\" straight down toward the Pleiades — bright Mirfak and blinking Algol sit right in the middle.","ru":"Спуститесь вдоль Млечного Пути от левого края буквы «W» Кассиопеи в сторону Плеяд — посередине раскинулся Персей с ярким Мирфаком и Алголем."}},"con_and":{"id":"con_and","iau":"And","en":"Andromeda","ru":"Андромеда","z":0,"hemi":"N","best":"November","br":"Alpheratz (mag +2.06)","c":[7.57,40.38],"r":17.6,"s":[[2.1,29.09,2.06,1,"Alpheratz (α)"],[9.83,30.86,3.27,5,"δ And"],[17.43,35.62,2.06,6,"Mirach (β)"],[30.97,42.33,2.1,5,"Almach (γ)"],[9.22,33.72,4.36,1,"π And"],[14.19,38.5,3.87,2,"μ And"],[12.45,41.08,4.53,1,"ν And"],[24.49,48.63,3.57,5,"51 And"],[354.56,43.27,4.29,1,"ι And"],[355.1,44.33,4.14,1,"κ And"],[354.39,46.46,3.82,4,"λ And"],[345.48,42.33,3.62,1,"ο And"]],"l":[[0,1],[1,2],[2,3],[0,4],[4,5],[5,2],[5,6],[6,7],[4,8],[8,9],[9,10],[8,11]],"hop":{"from":"Pegasus Square NE Corner → Mirach → M31","pts":[[2.1,29.09],[17.43,35.62],[10.68,41.27]],"en":"Start at Alpheratz (northeast corner of the Great Square of Pegasus) and step two stars northeast to Mirach, then jump two faint stars upward to spot the fuzzy glow of the Andromeda Galaxy!","ru":"От северо-восточного угла Квадрата Пегаса (Альферац) шагните на две звезды к Мираху, а затем поднимитесь на две слабые звёздочки вверх — увидите туманное пятно Галактики Андромеды."}},"con_peg":{"id":"con_peg","iau":"Peg","en":"Pegasus","ru":"Пегас","z":0,"hemi":"N","best":"October","br":"Enif (mag +2.39)","c":[342.02,21.31],"r":21.1,"s":[[346.19,15.21,2.49,1,"Markab (α)"],[345.94,28.08,2.42,6,"Scheat (β)"],[2.1,29.09,2.06,1,"Alpheratz"],[3.31,15.18,2.83,1,"Algenib (γ)"],[340.37,10.83,3.41,1,"Homam (ζ)"],[332.55,6.2,3.53,2,"Biham (θ)"],[326.05,9.88,2.39,5,"Enif (ε)"],[340.75,30.22,2.94,4,"Matar (η)"],[332.5,33.17,4.29,3,"π Peg"],[342.5,24.6,3.48,4,"μ Peg"],[341.63,23.57,3.95,4,"λ Peg"],[331.75,25.35,3.76,3,"ι Peg"]],"l":[[0,1],[1,2],[2,3],[3,0],[0,4],[4,5],[5,6],[1,7],[7,8],[1,9],[9,10],[10,11]],"hop":{"from":"South of Cassiopeia (Great Autumn Square)","pts":[[2.3,59.15],[2.1,29.09],[346.2,15.21]],"en":"Drop straight south from the right side of Cassiopeia's \"W\" in autumn to find the huge, unmistakably empty-looking Great Square of Pegasus.","ru":"Опуститесь строго на юг от правого края Кассиопеи осенью — сразу увидите огромный, почти пустой внутри Большой Квадрат Пегаса."}},"con_dra":{"id":"con_dra","iau":"Dra","en":"Draco","ru":"Дракон","z":0,"hemi":"N","best":"July","br":"Eltanin (mag +2.23)","c":[253.88,66.98],"r":28.0,"s":[[269.15,51.49,2.23,5,"Eltanin (γ)"],[262.61,52.3,2.79,4,"Rastaban (β)"],[263.05,55.18,4.88,2,"Kuma (ν)"],[268.38,56.87,3.75,5,"Grumium (ξ)"],[288.14,67.66,3.07,4,"Altais (δ)"],[297.04,70.27,3.83,4,"ε Dra"],[288.88,73.36,4.45,5,"τ Dra"],[275.26,72.73,3.57,3,"χ Dra"],[275.19,71.34,4.22,2,"φ Dra"],[257.2,65.71,3.17,1,"Aldhibah (ζ)"],[245.99,61.51,2.74,4,"Athebyne (η)"],[240.47,58.57,4.01,3,"θ Dra"],[231.23,58.97,3.29,5,"Edasich (ι)"],[211.1,64.38,3.65,2,"Thuban (α)"],[188.37,69.79,3.87,1,"κ Dra"],[172.85,69.33,3.84,6,"Giausar (λ)"]],"l":[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14],[14,15]],"hop":{"from":"Winds Directly Between Big & Little Dippers","pts":[[165.93,61.75],[172.85,69.33],[269.15,51.49]],"en":"Look right between the bowls of the Big and Little Dippers to catch Draco's tail, then wind along its S-curve up to the distinct 4-star diamond Head just above Vega.","ru":"Хвост Дракона пролегает точно между Большой и Малой Медведицами, а дальше созвездие извивается буквой S к чёткому ромбу «Головы Дракона» чуть севернее Веги."}},"con_cru":{"id":"con_cru","iau":"Cru","en":"Crux","ru":"Южный Крест","z":0,"hemi":"S","best":"May","br":"Acrux (mag +0.76)","c":[187.11,-59.84],"r":4.0,"s":[[186.65,-63.1,0.76,1,"Acrux (α)"],[187.79,-57.11,1.63,6,"Gacrux (γ)"],[191.93,-59.69,1.25,1,"Mimosa (β)"],[183.79,-58.75,2.8,1,"Imai (δ)"],[185.34,-60.4,3.59,5,"Ginan (ε)"]],"l":[[1,0],[3,2]],"hop":{"from":"Alpha & Beta Centauri (\"The Pointers\") → Crux → South Pole","pts":[[219.9,-60.83],[210.95,-60.37],[186.65,-63.1]],"en":"Use the two blazing Pointers (Alpha & Beta Centauri) pointing straight at Crux! Then extend the Cross's long axis (Gacrux → Acrux) 4.5× southward to locate the South Celestial Pole.","ru":"Две яркие звезды Центавра указывают прямо на Южный Крест — а если продлить длинную ось Креста в 4,5 раза вниз, найдёте Южный полюс мира без компаса."}},"con_cen":{"id":"con_cen","iau":"Cen","en":"Centaurus","ru":"Центавр","z":0,"hemi":"S","best":"May","br":"Rigil Kentaurus / Alpha Centauri (mag −0.27)","c":[206.83,-48.36],"r":16.2,"s":[[219.9,-60.83,-0.27,4,"Alpha Cen"],[210.96,-60.37,0.61,1,"Hadar (β)"],[204.97,-53.47,2.3,1,"ε Cen"],[208.88,-47.29,2.55,1,"ζ Cen"],[207.38,-41.69,3.41,1,"ν Cen"],[211.67,-36.37,2.06,5,"Menkent (θ)"],[200.15,-36.71,2.75,2,"ι Cen"],[190.38,-48.96,2.17,2,"γ Cen"],[182.09,-50.72,2.6,1,"δ Cen"],[188.68,-48.54,3.86,2,"τ Cen"],[220.48,-47.39,2.31,1,"η Cen"],[224.79,-42.1,3.13,1,"κ Cen"],[217.96,-45.22,3.99,1,"φ Cen"]],"l":[[0,2],[1,2],[2,3],[3,4],[4,5],[4,6],[6,7],[7,8],[7,2],[3,10],[10,11],[10,12],[12,4]],"hop":{"from":"Wraps Directly Around Crux (Southern Cross)","pts":[[186.65,-63.1],[210.95,-60.37],[219.9,-60.83]],"en":"Spot the dazzling pair Alpha & Beta Centauri right next to the Southern Cross — Alpha Centauri is the 3rd brightest star in the sky and our Sun's closest stellar neighbor.","ru":"Ослепительная пара Альфа и Бета Центавра сияет прямо рядом с Южным Крестом — Альфа Центавра третья по яркости звезда неба и ближайший сосед Солнца."}},"con_ari":{"id":"con_ari","iau":"Ari","en":"Aries","ru":"Овен","z":1,"hemi":"N","best":"December","br":"Hamal (mag +2.00)","c":[32.69,22.8],"r":9.9,"s":[[31.79,23.46,2.0,5,"Hamal (α)"],[28.66,20.81,2.64,2,"Sheratan (β)"],[28.38,19.29,3.88,2,"Mesarthim (γ)"],[42.49,27.26,3.63,1,"41 Ari"]],"l":[[2,1],[1,0],[0,3]],"hop":{"from":"Halfway Between the Pleiades and Pegasus Square","pts":[[56.88,24.11],[31.8,23.46],[2.1,29.09]],"en":"Look halfway between the sparkling Pleiades in Taurus and the Great Square of Pegasus for a tight bent trio of stars led by orange Hamal.","ru":"Ищите ровно посередине между Плеядами в Тельце и Квадратом Пегаса — увидите компактную изогнутую цепочку из 3 звёзд во главе с Гамалем."}},"con_cnc":{"id":"con_cnc","iau":"Cnc","en":"Cancer","ru":"Рак","z":1,"hemi":"N","best":"March","br":"Altarf (mag +3.52)","c":[130.44,17.91],"r":10.9,"s":[[124.13,9.19,3.52,5,"Altarf (β)"],[131.17,18.15,3.94,5,"Asellus Aus (δ)"],[130.82,21.47,4.66,2,"Asellus Bor (γ)"],[131.67,28.76,4.02,4,"ι Cnc"],[134.62,11.86,4.25,2,"Acubens (α)"]],"l":[[3,2],[2,1],[1,0],[1,4]],"hop":{"from":"Directly Between Gemini (Pollux) and Leo (Regulus)","pts":[[116.33,28.03],[130.1,19.67],[152.1,11.97]],"en":"Cancer is the faintest Zodiac constellation — scan the dark patch halfway between Pollux (Gemini) and Regulus (Leo) with binoculars to see the sparkling Beehive Cluster (M44) at its heart!","ru":"Самое тусклое зодиакальное созвездие: наведите бинокль ровно посередине между Поллуксом (Близнецы) и Регулом (Лев) — увидите яркое скопление Ясли (M44)."}},"con_vir":{"id":"con_vir","iau":"Vir","en":"Virgo","ru":"Дева","z":1,"hemi":"Eq","best":"May","br":"Spica (mag +0.97)","c":[200.58,-0.6],"r":23.0,"s":[[201.3,-11.16,0.97,1,"Spica (α)"],[190.42,-1.45,2.74,3,"Porrima (γ)"],[193.9,3.4,3.38,6,"Auva (δ)"],[195.54,10.96,2.83,4,"Vindemiatrix (ε)"],[184.98,-0.67,3.89,2,"Zaniah (η)"],[177.67,1.76,3.61,3,"Zavijava (β)"],[180.0,8.73,4.02,2,"ο Vir"],[203.67,-0.6,3.37,2,"Heze (ζ)"],[213.22,-10.27,4.19,5,"κ Vir"],[213.99,-6.0,4.08,3,"Syrma (ι)"],[220.77,-5.66,3.88,3,"μ Vir"],[210.41,1.54,4.26,2,"τ Vir"],[221.56,1.89,3.72,2,"109 Vir"]],"l":[[5,4],[4,1],[5,6],[6,2],[1,2],[2,3],[1,0],[0,7],[7,2],[0,8],[8,9],[9,10],[7,11],[11,12]],"hop":{"from":"Big Dipper → Arcturus → \"Speed on to Spica!\"","pts":[[206.88,49.31],[213.93,19.18],[201.3,-11.16]],"en":"Continue the famous Big Dipper rhyme: \"Arc to Arcturus, then SPEED on to Spica!\" — a crisp blue-white jewel marking the second-largest constellation in the entire sky.","ru":"Продолжите дугу от ручки Большого Ковша через Арктур дальше вниз на юг — выйдете прямо на ослепительно бело-голубую Спику, главную звезду Девы."}},"con_lib":{"id":"con_lib","iau":"Lib","en":"Libra","ru":"Весы","z":1,"hemi":"S","best":"June","br":"Zubeneschamali (mag +2.61)","c":[230.04,-20.63],"r":11.3,"s":[[229.25,-9.38,2.61,1,"Zubeneschamali (β)"],[222.72,-16.04,2.75,2,"Zubenelgenubi (α)"],[233.88,-14.79,3.91,4,"Zubenelhakrabi (γ)"],[226.02,-25.28,3.29,6,"Brachium (σ)"],[234.26,-28.14,3.6,5,"υ Lib"],[234.66,-29.78,3.66,1,"τ Lib"]],"l":[[0,1],[1,2],[2,0],[1,3],[2,4],[4,5]],"hop":{"from":"Between Spica (Virgo) and Antares (Scorpius)","pts":[[201.3,-11.16],[229.25,-9.38],[247.35,-26.43]],"en":"Look directly between blue Spica and red Scorpius to spot Libra's neat diamond-kite balance beam — its stars were originally seen by Greeks as the Scorpion's Claws!","ru":"Ищите аккуратный ромб Весов строго между Спикой (Дева) и клешнями Скорпиона — в древности эти звёзды считались клешнями самого Скорпиона."}},"con_cap":{"id":"con_cap","iau":"Cap","en":"Capricornus","ru":"Козерог","z":1,"hemi":"S","best":"September","br":"Deneb Algedi (mag +2.81)","c":[316.91,-18.98],"r":13.6,"s":[[304.51,-12.54,3.57,4,"Algedi (α)"],[305.25,-14.78,3.08,4,"Dabih (β)"],[311.55,-25.27,4.13,3,"ψ Cap"],[312.96,-26.92,4.12,6,"ω Cap"],[321.67,-22.41,3.74,4,"ζ Cap"],[324.27,-19.47,4.55,1,"ε Cap"],[325.02,-16.66,3.68,3,"Nashira (γ)"],[326.76,-16.13,2.81,2,"Deneb Algedi (δ)"],[320.56,-16.83,4.28,4,"ι Cap"],[316.49,-17.23,4.07,2,"θ Cap"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,1]],"hop":{"from":"South-East Below Altair (Aquila)","pts":[[297.7,8.87],[304.4,-12.51],[326.75,-16.13]],"en":"Drop down-left (southeast) from Altair in the Summer Triangle to spot a wide, distinctive smiling boat / arrowhead triangle pointing south.","ru":"Опуститесь вниз-влево (на юго-восток) от Альтаира — увидите характерный широкий «треугольник-лодочку» Козерога."}},"con_aqr":{"id":"con_aqr","iau":"Aqr","en":"Aquarius","ru":"Водолей","z":1,"hemi":"Eq","best":"October","br":"Sadalsuud (mag +2.90)","c":[335.23,-6.25],"r":23.3,"s":[[331.45,-0.32,2.95,4,"Sadalmelik (α)"],[322.89,-5.57,2.9,4,"Sadalsuud (β)"],[311.92,-9.5,3.77,2,"Albali (ε)"],[335.41,-1.39,3.84,2,"Sadachbia (γ)"],[337.21,-0.02,3.65,3,"ζ Aqr"],[338.84,-0.12,4.02,1,"η Aqr"],[336.32,1.38,4.66,1,"π Aqr"],[334.21,-7.78,4.17,4,"Ancha (θ)"],[331.61,-13.87,4.29,1,"ι Aqr"],[343.15,-7.58,3.74,6,"λ Aqr"],[348.58,-6.05,4.22,6,"φ Aqr"],[343.66,-15.82,3.27,2,"Skat (δ)"],[342.4,-13.59,4.01,6,"τ Aqr"]],"l":[[2,1],[1,0],[0,3],[3,4],[4,5],[4,6],[0,7],[7,8],[5,9],[9,10],[9,12],[12,11]],"hop":{"from":"South of Pegasus Square Toward Bright Fomalhaut","pts":[[346.2,15.21],[337.2,-0.02],[344.4,-29.62]],"en":"Drop straight south from Pegasus's Enif and Markab toward lonely bright Fomalhaut — right in between sits the neat 4-star \"Water Jar\" Y-asterism of Aquarius.","ru":"Опуститесь к югу от Пегаса в сторону одинокого яркого Фомальгаута — между ними лежит компактная «вилка» Кувшина Водолея."}},"con_psc":{"id":"con_psc","iau":"Psc","en":"Pisces","ru":"Рыбы","z":1,"hemi":"Eq","best":"November","br":"Eta Piscium / Alpherg (mag +3.62)","c":[11.16,10.18],"r":22.8,"s":[[30.51,2.76,3.82,2,"Alrescha (α)"],[26.35,9.16,4.26,4,"ο Psc"],[22.87,15.35,3.62,4,"Alpherg (η)"],[18.43,24.58,4.65,5,"φ Psc"],[19.87,27.26,4.76,2,"υ Psc"],[17.91,30.09,4.51,5,"τ Psc"],[28.39,3.19,4.62,4,"ξ Psc"],[25.36,5.49,4.44,5,"ν Psc"],[15.74,7.89,4.28,5,"ε Psc"],[12.17,7.59,4.43,5,"δ Psc"],[359.83,6.86,4.01,3,"ω Psc"],[354.99,5.63,4.13,3,"ι Psc"],[351.99,6.38,4.28,5,"θ Psc"],[349.29,3.28,3.7,4,"γ Psc"],[351.73,1.26,4.94,2,"κ Psc"],[355.51,1.78,4.5,2,"λ Psc"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,3],[0,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,11]],"hop":{"from":"Cradles the South & East Sides of Pegasus Square","pts":[[346.2,15.21],[354.97,5.63],[30.5,2.76]],"en":"Find the Great Square of Pegasus first — Pisces's faint \"Circlet\" (Western Fish) sits directly beneath its bottom edge, with two long ribbons meeting at Alrescha (\"The Knot\").","ru":"Сначала найдите Квадрат Пегаса: прямо под его нижней гранью лежит колечко «Западной Рыбы», от которого тянется V-образная лента к узлу Альриша."}},"con_oph":{"id":"con_oph","iau":"Oph","en":"Ophiuchus","ru":"Змееносец","z":2,"hemi":"Eq","best":"July","br":"Rasalhague (mag +2.08)","c":[257.6,-4.05],"r":21.1,"s":[[263.73,12.56,2.08,2,"Rasalhague (α)"],[265.87,4.57,2.77,5,"Cebalrai (β)"],[266.97,2.71,3.75,2,"γ Oph"],[269.76,-9.77,3.34,5,"ν Oph"],[254.42,9.38,3.2,5,"κ Oph"],[243.59,-3.69,2.74,6,"Yed Prior (δ)"],[244.58,-4.69,3.24,4,"Yed Posterior (ε)"],[249.29,-10.57,2.56,0,"ζ Oph"],[257.59,-15.72,2.43,2,"Sabik (η)"],[260.5,-25.0,3.27,1,"θ Oph"]],"l":[[0,1],[1,2],[2,3],[0,4],[4,5],[5,6],[6,7],[7,8],[8,1],[8,9]],"hop":{"from":"Giant \"House\" Sitting Directly Above Scorpius","pts":[[247.35,-26.43],[257.6,-15.72],[263.73,12.56]],"en":"Look directly north (above) red Antares in Scorpius — Ophiuchus rises like a huge barn/coffin outline topped by bright Rasalhague.","ru":"Поднимите взгляд прямо вверх от красного Антареса в Скорпионе — над ним возвышается огромный «домик» Змееносца с яркой звездой Рас Альхаге в вершине."}},"con_her":{"id":"con_her","iau":"Her","en":"Hercules","ru":"Геркулес","z":0,"hemi":"N","best":"July","br":"Kornephoros (mag +2.77)","c":[255.31,32.39],"r":18.3,"s":[[250.32,31.6,2.81,4,"ζ Her"],[250.72,38.92,3.53,4,"η Her"],[258.76,36.81,3.16,5,"π Her"],[255.07,30.93,3.92,2,"ε Her"],[247.55,21.49,2.77,4,"Kornephoros (β)"],[245.48,19.15,3.75,2,"γ Her"],[258.66,14.39,3.06,6,"Rasalgethi (α)"],[258.76,24.84,3.14,2,"Sarin (δ)"],[266.61,27.72,3.42,4,"μ Her"],[269.12,37.25,3.71,5,"θ Her"],[264.87,46.01,3.8,1,"ι Her"],[248.53,42.44,4.2,1,"σ Her"],[244.93,46.31,3.89,1,"τ Her"]],"l":[[0,1],[1,2],[2,3],[3,0],[0,4],[4,5],[3,7],[7,6],[7,8],[2,9],[9,10],[1,11],[11,12]],"hop":{"from":"Between Vega (Lyra) and Arcturus (Boötes)","pts":[[279.22,38.78],[253.75,35.0],[213.93,19.18]],"en":"Scan one-third of the way from bright Vega toward Arcturus to spot Hercules's lopsided 4-star \"Keystone\" — M13 sits one-third down its western edge!","ru":"Посмотрите на треть пути от Веги к Арктуру — увидите трапецию («Замковый камень») Геркулеса; на её правой грани в бинокль сияет скопление M13."}},"con_crb":{"id":"con_crb","iau":"CrB","en":"Corona Borealis","ru":"Северная Корона","z":0,"hemi":"N","best":"July","br":"Alphecca / Gemma (mag +2.22)","c":[235.97,28.07],"r":4.2,"s":[[233.23,31.36,4.14,1,"θ CrB"],[231.96,29.11,3.68,3,"Nusakan (β)"],[233.67,26.71,2.22,2,"Alphecca (α)"],[235.69,26.3,3.84,2,"γ CrB"],[237.4,26.07,4.63,4,"δ CrB"],[239.4,26.88,4.15,5,"ε CrB"],[240.36,29.85,4.98,2,"ι CrB"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]],"hop":{"from":"Immediately East (Left) of Boötes's Kite","pts":[[213.93,19.18],[233.68,26.71],[253.75,35.0]],"en":"Tucked neatly between Boötes and Hercules, this tiny semicircular tiara of 7 stars with bright Alphecca (\"The Gem\") at the center is one of the easiest small shapes to spot.","ru":"Зажата точно между Волопасом и Геркулесом — изящная полукруглая диадема из 7 звёзд с яркой «Жемчужиной» Геммой в центре."}},"con_cep":{"id":"con_cep","iau":"Cep","en":"Cepheus","ru":"Цефей","z":0,"hemi":"N","best":"November","br":"Alderamin (mag +2.45)","c":[333.31,65.95],"r":13.3,"s":[[354.84,77.63,3.21,5,"Errai (γ)"],[322.16,70.56,3.23,1,"Alfirk (β)"],[342.42,66.2,3.52,5,"ι Cep"],[319.64,62.59,2.45,2,"Alderamin (α)"],[332.71,58.2,3.35,5,"ζ Cep"],[337.29,58.42,4.07,3,"δ Cep"]],"l":[[0,1],[0,2],[1,2],[1,3],[3,4],[4,5],[5,2]],"hop":{"from":"Between Cassiopeia's W and Polaris","pts":[[2.3,59.15],[337.5,66.0],[37.95,89.26]],"en":"Look right next to Cassiopeia toward Polaris for a child's drawing of a house (square + pointed roof) whose rooftop star Errai points straight at Polaris.","ru":"Посмотрите между Кассиопеей и Полярной звездой — увидите «детский домик» с острой крышей, вершина которой (Эррай) указывает прямо на Полярную."}},"con_del":{"id":"con_del","iau":"Del","en":"Delphinus","ru":"Дельфин","z":0,"hemi":"N","best":"September","br":"Rotanev (mag +3.63)","c":[310.02,14.6],"r":4.0,"s":[[309.91,15.91,3.77,1,"Sualocin (α)"],[309.39,14.6,3.63,3,"Rotanev (β)"],[311.66,16.12,4.27,5,"γ Del"],[310.86,15.07,4.43,2,"δ Del"],[308.3,11.3,4.03,1,"Deneb Dulfim (ε)"]],"l":[[0,1],[1,3],[3,2],[2,0],[1,4]],"hop":{"from":"Just Northeast (Up-Left) of Altair in Aquila","pts":[[297.7,8.87],[309.9,15.91]],"en":"Look a fist-width up and left of Altair on summer nights to spot a tiny, unmistakable jumping dolphin (compact diamond + tail) — a delight in dark skies.","ru":"Отступите на ширину кулака вверх-влево от Альтаира летней ночью — увидите крошечный, но безошибочный ромбик с хвостиком, похожий на прыгающего дельфина."}},"con_psa":{"id":"con_psa","iau":"PsA","en":"Piscis Austrinus","ru":"Южная Рыба","z":0,"hemi":"S","best":"October","br":"Fomalhaut (mag +1.16)","c":[336.02,-31.4],"r":8.4,"s":[[344.41,-29.62,1.16,2,"Fomalhaut (α)"],[340.16,-27.04,4.18,1,"ε PsA"],[332.09,-32.99,4.5,2,"μ PsA"],[337.88,-32.35,4.29,2,"β PsA"],[343.99,-32.54,4.21,4,"δ PsA"],[326.23,-33.03,4.35,2,"ι PsA"],[326.93,-30.9,5.02,2,"θ PsA"]],"l":[[0,1],[1,2],[2,6],[6,5],[5,3],[3,4],[4,0]],"hop":{"from":"Drop Straight South from Pegasus Square's West Edge (Scheat → Markab)","pts":[[345.95,28.08],[346.2,15.21],[344.4,-29.62]],"en":"Follow the western edge of the Great Square of Pegasus (Scheat → Markab) straight down to the low southern horizon — you'll hit blazing lonely Fomalhaut (\"The Lonely One\").","ru":"Проведите линию вдоль правой (западной) грани Квадрата Пегаса строго вниз к южному горизонту — упрётесь в одиноко сияющий Фомальгаут."}},"con_car":{"id":"con_car","iau":"Car","en":"Carina","ru":"Киль","z":0,"hemi":"S","best":"March","br":"Canopus (mag −0.74 — Sky #2!)","c":[142.6,-63.75],"r":26.2,"s":[[95.99,-52.7,-0.74,2,"Canopus (α)"],[125.63,-59.51,1.86,5,"Avior (ε)"],[139.27,-59.28,2.21,2,"Aspidiske (ι)"],[146.78,-65.07,2.97,2,"υ Car"],[138.3,-69.72,1.67,2,"Miaplacidus (β)"],[153.43,-70.04,3.32,1,"ω Car"],[160.74,-64.39,2.74,1,"θ Car"],[158.0,-61.69,3.32,1,"p Car"],[154.27,-61.33,3.4,5,"q Car"],[161.26,-59.68,4.3,1,"η Carinae"],[146.31,-62.51,3.69,4,"l Car"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,10],[10,2],[7,9]],"hop":{"from":"Straight South Below Sirius (Canis Major)","pts":[[101.28,-16.72],[96.0,-52.7]],"en":"From latitudes below ~35°N, look straight south of Sirius for blinding Canopus — the second-brightest star in the entire night sky, used by interplanetary spacecraft to navigate!","ru":"Южнее ~35° с.ш. смотрите строго на юг от Сириуса — там сияет Канопус, вторая по яркости звезда всего неба, по которой ориентируются космические аппараты."}},"con_eri":{"id":"con_eri","iau":"Eri","en":"Eridanus","ru":"Эридан","z":0,"hemi":"S","best":"December","br":"Achernar (mag +0.46 — Sky #9!)","c":[57.16,-20.47],"r":43.9,"s":[[76.96,-5.09,2.79,2,"Cursa (β)"],[76.57,-8.75,4.27,1,"λ Eri"],[73.22,-5.45,4.39,3,"ω Eri"],[71.38,-3.25,4.02,1,"μ Eri"],[69.08,-3.35,3.93,1,"ν Eri"],[62.97,-6.84,4.04,3,"Beid (ο¹)"],[59.51,-13.51,2.95,6,"Zaurak (γ)"],[56.5,-12.1,4.42,6,"π Eri"],[55.81,-9.76,3.54,5,"Rana (δ)"],[53.23,-9.46,3.73,5,"ε Eri"],[48.96,-8.82,4.8,2,"Zibal (ζ)"],[44.11,-8.9,3.89,5,"Azha (η)"],[45.59,-23.62,4.1,2,"τ³ Eri"],[49.88,-21.76,3.7,6,"τ⁴ Eri"],[53.45,-21.63,4.28,1,"τ⁵ Eri"],[64.47,-33.8,3.55,5,"υ⁴ Eri"],[68.89,-30.56,3.82,4,"Beemim (υ²)"],[44.57,-40.3,2.91,2,"Acamar (θ)"],[36.75,-47.7,4.24,1,"κ Eri"],[28.99,-51.61,3.7,4,"χ Eri"],[24.43,-57.24,0.46,1,"Achernar (α)"]],"l":[[0,1],[0,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,16],[15,17],[17,18],[18,19],[19,20]],"hop":{"from":"Begins Right Beside Blue Rigel in Orion","pts":[[78.62,-8.2],[76.95,-5.09],[59.5,-13.51],[24.43,-57.24]],"en":"Start at Cursa just above-right of Orion's foot Rigel and follow this winding celestial river far south all the way to blazing blue Achernar (\"End of the River\").","ru":"Река Эридан берёт начало прямо у Ригеля в Орионе (звезда Курса) и петляет далеко на юг до ярчайшего голубого Ахернара («Конец Реки»)."}},"con_hya":{"id":"con_hya","iau":"Hya","en":"Hydra","ru":"Гидра","z":0,"hemi":"S","best":"April","br":"Alphard (mag +1.98)","c":[150.75,-9.71],"r":59.7,"s":[[129.41,5.7,4.14,2,"δ Hya"],[129.69,3.34,4.44,5,"σ Hya"],[130.81,3.4,4.3,1,"η Hya"],[132.11,5.84,4.35,2,"ρ Hya"],[131.69,6.42,3.38,4,"Ashlesha (ε)"],[133.85,5.95,3.11,5,"ζ Hya"],[138.59,2.31,3.88,1,"θ Hya"],[144.96,-1.14,3.91,5,"ι Hya"],[141.9,-8.66,1.98,5,"Alphard (α)"],[147.87,-14.85,4.11,4,"υ¹ Hya"],[152.65,-12.35,3.61,5,"λ Hya"],[156.52,-16.84,3.81,5,"μ Hya"],[162.41,-16.19,3.11,5,"ν Hya"],[173.25,-31.86,3.54,4,"ξ Hya"],[178.23,-33.91,4.29,1,"β Hya"],[199.73,-23.17,3.0,4,"γ Hya"],[211.59,-26.68,3.27,5,"π Hya"]],"l":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14],[13,15],[15,16]],"hop":{"from":"Head Just Below Cancer · Orange Alphard Below Regulus (Leo)","pts":[[152.1,11.97],[141.9,-8.66]],"en":"Drop southwest below Regulus in Leo to find lonely orange Alphard (\"The Solitary One\") — Hydra's tiny loop Head sits below Cancer while its tail stretches over 100° east all the way past Virgo!","ru":"Опуститесь к юго-западу от Регула (Лев), чтобы увидеть одинокий оранжевый Альфард — голова Гидры лежит под Раком, а хвост тянется на 100° вплоть до Весов."}}};
var A4_STARS = {"st_sirius":{"id":"st_sirius","rk":1,"en":"Sirius","ru":"Сириус","con":"Canis Major","cid":"con_cma","ra":101.28,"dec":-16.72,"mag":-1.46,"sp":2,"dist":"8.6 ly"},"st_canopus":{"id":"st_canopus","rk":2,"en":"Canopus","ru":"Канопус","con":"Carina","cid":"con_car","ra":96.0,"dec":-52.7,"mag":-0.74,"sp":2,"dist":"310 ly"},"st_alphacen":{"id":"st_alphacen","rk":3,"en":"Alpha Centauri (Rigil Kentaurus)","ru":"Альфа Центавра","con":"Centaurus","cid":"con_cen","ra":219.9,"dec":-60.83,"mag":-0.27,"sp":4,"dist":"4.37 ly"},"st_arcturus":{"id":"st_arcturus","rk":4,"en":"Arcturus","ru":"Арктур","con":"Boötes","cid":"con_boo","ra":213.93,"dec":19.18,"mag":-0.05,"sp":5,"dist":"36.7 ly"},"st_vega":{"id":"st_vega","rk":5,"en":"Vega","ru":"Вега","con":"Lyra","cid":"con_lyr","ra":279.22,"dec":38.78,"mag":0.03,"sp":2,"dist":"25.0 ly"},"st_capella":{"id":"st_capella","rk":6,"en":"Capella","ru":"Капелла","con":"Auriga","cid":"con_aur","ra":79.17,"dec":46.0,"mag":0.08,"sp":4,"dist":"42.9 ly"},"st_rigel":{"id":"st_rigel","rk":7,"en":"Rigel","ru":"Ригель","con":"Orion","cid":"con_ori","ra":78.62,"dec":-8.2,"mag":0.13,"sp":1,"dist":"860 ly"},"st_procyon":{"id":"st_procyon","rk":8,"en":"Procyon","ru":"Процион","con":"Canis Minor","cid":"con_cmi","ra":114.83,"dec":5.22,"mag":0.34,"sp":3,"dist":"11.5 ly"},"st_achernar":{"id":"st_achernar","rk":9,"en":"Achernar","ru":"Ахернар","con":"Eridanus","cid":"con_eri","ra":24.43,"dec":-57.24,"mag":0.46,"sp":1,"dist":"139 ly"},"st_betelgeuse":{"id":"st_betelgeuse","rk":10,"en":"Betelgeuse","ru":"Бетельгейзе","con":"Orion","cid":"con_ori","ra":88.8,"dec":7.41,"mag":0.5,"sp":6,"dist":"~550 ly"},"st_hadar":{"id":"st_hadar","rk":11,"en":"Hadar (Beta Centauri)","ru":"Хадар (Бета Центавра)","con":"Centaurus","cid":"con_cen","ra":210.95,"dec":-60.37,"mag":0.61,"sp":1,"dist":"390 ly"},"st_altair":{"id":"st_altair","rk":12,"en":"Altair","ru":"Альтаир","con":"Aquila","cid":"con_aql","ra":297.7,"dec":8.87,"mag":0.76,"sp":2,"dist":"16.7 ly"},"st_acrux":{"id":"st_acrux","rk":13,"en":"Acrux","ru":"Акрукс","con":"Crux","cid":"con_cru","ra":186.65,"dec":-63.1,"mag":0.76,"sp":1,"dist":"320 ly"},"st_aldebaran":{"id":"st_aldebaran","rk":14,"en":"Aldebaran","ru":"Альдебаран","con":"Taurus","cid":"con_tau","ra":68.98,"dec":16.51,"mag":0.86,"sp":5,"dist":"65 ly"},"st_antares":{"id":"st_antares","rk":15,"en":"Antares","ru":"Антарес","con":"Scorpius","cid":"con_sco","ra":247.35,"dec":-26.43,"mag":0.96,"sp":6,"dist":"550 ly"},"st_spica":{"id":"st_spica","rk":16,"en":"Spica","ru":"Спика","con":"Virgo","cid":"con_vir","ra":201.3,"dec":-11.16,"mag":0.97,"sp":1,"dist":"250 ly"},"st_pollux":{"id":"st_pollux","rk":17,"en":"Pollux","ru":"Поллукс","con":"Gemini","cid":"con_gem","ra":116.33,"dec":28.03,"mag":1.14,"sp":5,"dist":"33.8 ly"},"st_fomalhaut":{"id":"st_fomalhaut","rk":18,"en":"Fomalhaut","ru":"Фомальгаут","con":"Piscis Austrinus","cid":"con_psa","ra":344.4,"dec":-29.62,"mag":1.16,"sp":2,"dist":"25.1 ly"},"st_deneb":{"id":"st_deneb","rk":19,"en":"Deneb","ru":"Денеб","con":"Cygnus","cid":"con_cyg","ra":310.35,"dec":45.28,"mag":1.25,"sp":2,"dist":"~2,600 ly"},"st_mimosa":{"id":"st_mimosa","rk":20,"en":"Mimosa (Becrux)","ru":"Мимоза (Бета Южного Креста)","con":"Crux","cid":"con_cru","ra":191.93,"dec":-59.69,"mag":1.25,"sp":1,"dist":"280 ly"},"st_regulus":{"id":"st_regulus","rk":21,"en":"Regulus","ru":"Регул","con":"Leo","cid":"con_leo","ra":152.1,"dec":11.97,"mag":1.35,"sp":1,"dist":"79 ly"},"st_adhara":{"id":"st_adhara","rk":22,"en":"Adhara","ru":"Адара","con":"Canis Major","cid":"con_cma","ra":104.65,"dec":-28.97,"mag":1.5,"sp":1,"dist":"430 ly"},"st_castor":{"id":"st_castor","rk":23,"en":"Castor","ru":"Кастор","con":"Gemini","cid":"con_gem","ra":113.65,"dec":31.89,"mag":1.58,"sp":2,"dist":"51 ly"},"st_shaula":{"id":"st_shaula","rk":24,"en":"Shaula","ru":"Шаула","con":"Scorpius","cid":"con_sco","ra":263.4,"dec":-37.1,"mag":1.63,"sp":1,"dist":"570 ly"},"st_bellatrix":{"id":"st_bellatrix","rk":25,"en":"Bellatrix","ru":"Беллатрикс","con":"Orion","cid":"con_ori","ra":81.27,"dec":6.35,"mag":1.64,"sp":1,"dist":"250 ly"},"st_polaris":{"id":"st_polaris","rk":46,"en":"Polaris (North Star)","ru":"Полярная звезда","con":"Ursa Minor","cid":"con_umi","ra":37.95,"dec":89.26,"mag":1.98,"sp":3,"dist":"433 ly"}};
var A4_DEEPSKY = {"ds_m45":{"id":"ds_m45","code":"M45","en":"Pleiades (Seven Sisters)","ru":"Плеяды (Семь Сестёр)","tp":"Open Star Cluster","con":"Taurus","cid":"con_tau","ra":56.85,"dec":24.12,"mag":1.6,"dist":"444 ly","vis":"Naked eye (mini dipper of 6–7 blue stars!)"},"ds_m42":{"id":"ds_m42","code":"M42","en":"Orion Nebula","ru":"Туманность Ориона","tp":"Diffuse Emission Nebula","con":"Orion","cid":"con_ori","ra":83.82,"dec":-5.39,"mag":4.0,"dist":"1,344 ly","vis":"Naked eye (fuzzy middle 'star' of Orion's Sword!)"},"ds_m31":{"id":"ds_m31","code":"M31","en":"Andromeda Galaxy","ru":"Галактика Андромеды","tp":"Spiral Galaxy","con":"Andromeda","cid":"con_and","ra":10.68,"dec":41.27,"mag":3.4,"dist":"2.54M ly","vis":"Naked eye (elongated misty smudge in dark skies)"},"ds_lmc":{"id":"ds_lmc","code":"LMC","en":"Large Magellanic Cloud","ru":"Большое Магелланово Облако","tp":"Dwarf Satellite Galaxy","con":"Dorado / Mensa","cid":"con_car","ra":80.9,"dec":-69.76,"mag":0.9,"dist":"163,000 ly","vis":"Naked eye (looks like a detached piece of Milky Way!)"},"ds_smc":{"id":"ds_smc","code":"SMC","en":"Small Magellanic Cloud","ru":"Малое Магелланово Облако","tp":"Dwarf Satellite Galaxy","con":"Tucana","cid":"con_eri","ra":13.18,"dec":-72.8,"mag":2.7,"dist":"200,000 ly","vis":"Naked eye (Southern Hemisphere)"},"ds_hyades":{"id":"ds_hyades","code":"C41","en":"Hyades Cluster","ru":"Скопление Гиады","tp":"Open Star Cluster","con":"Taurus","cid":"con_tau","ra":66.75,"dec":15.87,"mag":0.5,"dist":"153 ly","vis":"Naked eye (V-shaped face of Taurus!)"},"ds_m44":{"id":"ds_m44","code":"M44","en":"Beehive Cluster (Praesepe)","ru":"Скопление Ясли (M44)","tp":"Open Star Cluster","con":"Cancer","cid":"con_cnc","ra":130.1,"dec":19.67,"mag":3.7,"dist":"577 ly","vis":"Naked eye fuzz · dazzling swarm in binoculars!"},"ds_dbl":{"id":"ds_dbl","code":"NGC 869/884","en":"Double Cluster in Perseus","ru":"Двойное скопление Персея","tp":"Twin Open Clusters","con":"Perseus","cid":"con_per","ra":35.0,"dec":57.13,"mag":3.7,"dist":"7,500 ly","vis":"Naked eye patch · jaw-dropping twin jewels in binoculars!"},"ds_omega":{"id":"ds_omega","code":"NGC 5139","en":"Omega Centauri","ru":"Омега Центавра","tp":"Globular Star Cluster","con":"Centaurus","cid":"con_cen","ra":201.7,"dec":-47.48,"mag":3.9,"dist":"17,000 ly","vis":"Naked eye (\"fuzzy star\" in Southern Sky)"},"ds_m13":{"id":"ds_m13","code":"M13","en":"Great Hercules Cluster","ru":"Большое скопление Геркулеса (M13)","tp":"Globular Star Cluster","con":"Hercules","cid":"con_her","ra":250.43,"dec":36.46,"mag":5.8,"dist":"22,200 ly","vis":"Binoculars (bright cotton ball on Hercules's Keystone)"}};
var A4_MW = [[266.4,-28.9],[269.3,-24.6],[271.9,-20.3],[274.5,-15.9],[276.9,-11.5],[279.2,-7.1],[281.5,-2.6],[283.8,1.8],[286.1,6.3],[288.4,10.7],[290.8,15.1],[293.3,19.5],[296.0,23.9],[298.8,28.2],[301.9,32.4],[305.2,36.6],[309.0,40.7],[313.2,44.6],[318.0,48.3],[323.6,51.8],[330.0,55.0],[337.5,57.9],[346.1,60.2],[355.9,61.8],[6.5,62.7],[17.4,62.8],[28.1,62.0],[38.0,60.5],[46.8,58.3],[54.5,55.6],[61.1,52.4],[66.8,49.0],[71.7,45.2],[76.1,41.4],[79.9,37.3],[83.3,33.2],[86.4,28.9],[89.3,24.6],[91.9,20.3],[94.5,15.9],[96.9,11.5],[99.2,7.1],[101.5,2.6],[103.8,-1.8],[106.1,-6.3],[108.4,-10.7],[110.8,-15.1],[113.3,-19.5],[116.0,-23.9],[118.8,-28.2],[121.9,-32.4],[125.2,-36.6],[129.0,-40.7],[133.2,-44.6],[138.0,-48.3],[143.6,-51.8],[150.0,-55.0],[157.5,-57.9],[166.1,-60.2],[175.9,-61.8],[186.5,-62.7],[197.4,-62.8],[208.1,-62.0],[218.0,-60.5],[226.8,-58.3],[234.5,-55.6],[241.1,-52.4],[246.8,-49.0],[251.7,-45.2],[256.1,-41.4],[259.9,-37.3],[263.3,-33.2]];
var A4_BG_STARS = [[20.8,48.8,5.0,4],[111.3,-13.3,4.1,2],[194.0,-67.7,4.4,2],[124.9,-38.9,5.2,5],[62.3,36.5,5.2,1],[87.0,18.3,4.4,4],[37.4,45.3,4.1,4],[38.2,71.5,4.9,2],[99.5,20.5,5.0,2],[357.2,49.3,5.0,5],[131.8,-34.9,3.9,5],[18.3,62.2,4.4,4],[292.2,-27.0,5.3,5],[124.1,-13.1,4.5,2],[64.1,42.1,5.0,4],[344.1,48.3,4.7,3],[108.8,-58.2,4.0,2],[129.7,71.8,5.0,5],[303.4,36.9,5.4,5],[222.9,-59.0,4.6,6],[148.3,-35.0,4.8,1],[251.1,-53.3,5.0,1],[313.4,51.5,4.2,3],[98.9,14.6,5.0,4],[15.5,51.3,4.6,1],[330.2,49.6,5.3,6],[72.2,29.5,5.1,3],[93.8,33.8,5.3,6],[261.9,-27.9,5.4,4],[135.7,-5.5,4.9,2],[27.9,66.5,4.5,3],[26.4,23.1,4.7,5],[135.8,-49.0,4.3,4],[345.7,74.3,3.9,5],[272.0,35.7,3.9,2],[9.2,54.8,5.5,5],[131.3,-38.6,4.7,6],[290.8,0.3,4.8,5],[310.2,39.9,3.7,5],[60.8,16.1,5.0,3],[94.3,-3.0,4.6,3],[60.0,34.3,4.0,2],[321.2,51.0,4.7,6],[257.6,-31.7,4.6,3],[269.4,23.4,4.9,5],[209.7,-50.7,5.2,1],[135.0,-64.1,5.0,2],[282.7,-7.9,4.9,1],[135.9,-64.5,5.4,4],[52.8,39.2,5.1,2],[285.8,39.1,4.8,4],[197.1,-50.1,5.3,5],[129.5,-15.7,4.7,2],[118.2,-14.1,4.3,2],[308.6,28.0,4.7,2],[267.6,-53.0,5.5,1],[148.6,-58.8,5.3,2],[262.1,-31.3,5.3,6],[332.0,52.8,5.3,3],[109.8,-1.6,4.4,2],[126.6,-55.0,5.3,3],[272.2,-44.2,4.5,1],[261.1,-11.0,5.2,2],[72.6,40.3,4.1,3],[275.7,-15.9,4.7,5],[109.6,1.7,5.4,5],[55.6,64.4,5.3,5],[165.2,-43.2,4.9,5],[338.1,54.3,4.8,5],[148.2,-55.7,5.2,4],[309.5,75.3,5.1,1],[217.9,-53.3,4.2,3],[316.0,51.2,4.7,5],[285.4,8.2,5.0,4],[330.6,45.6,4.3,2],[40.9,57.6,4.8,1],[276.0,-18.3,5.5,3],[151.1,-50.8,5.5,4],[261.6,22.5,5.2,1],[127.0,-53.2,5.0,1],[108.0,27.2,4.8,5],[32.7,37.9,4.2,1],[71.1,10.8,4.5,6],[47.8,57.9,3.7,4],[55.6,45.0,5.1,1],[266.2,-14.3,4.1,5],[145.3,-41.6,4.7,1],[290.2,6.3,5.3,5],[91.3,14.6,4.7,4],[299.5,25.4,5.1,1],[92.8,11.6,4.9,1],[230.5,-56.3,5.1,3],[104.6,19.2,5.3,2],[254.5,-48.5,5.5,1],[221.3,-40.3,5.4,5],[323.9,37.2,4.5,1],[29.3,57.6,5.5,2],[122.0,-22.2,4.6,5],[287.7,12.0,4.4,5],[252.0,-27.8,5.5,4],[316.4,48.4,5.4,3],[276.0,-19.9,5.1,2],[208.8,-55.9,4.9,4],[173.5,-40.0,4.6,2],[128.7,-52.0,4.9,1],[195.9,-58.9,5.3,6],[107.6,-3.1,5.3,2],[295.0,-11.9,4.9,5],[300.7,40.2,4.5,6],[142.9,-27.0,4.2,2],[259.5,-69.3,4.5,2],[135.1,-31.5,4.3,2],[58.6,53.4,5.0,4],[123.2,-21.6,5.2,2],[359.6,47.1,4.0,5],[56.3,69.5,4.9,3],[320.6,30.2,5.5,4],[96.5,9.9,3.8,5],[307.5,33.7,5.4,2],[33.9,45.9,5.5,2],[352.0,55.3,5.5,2],[83.0,-4.0,3.7,3],[108.2,23.5,3.9,2],[207.0,-71.6,3.8,6],[95.9,12.8,5.3,5],[66.6,42.2,5.0,5],[4.6,68.3,4.3,3],[278.2,-34.5,3.9,1],[256.7,-36.5,5.2,6],[81.3,52.2,4.0,1],[311.4,18.3,5.4,3],[284.0,-11.6,4.2,5],[261.4,-48.7,4.5,2],[103.7,-12.4,4.9,4],[282.3,14.6,5.4,3],[199.9,-49.6,4.1,2],[205.4,-64.8,5.4,3],[97.5,-3.5,4.2,3],[57.7,54.7,4.5,5],[157.6,-50.3,4.3,2],[61.6,58.6,5.2,4],[93.5,37.9,4.6,1],[95.5,3.4,5.0,2],[309.8,36.3,5.0,5],[261.7,49.3,4.0,5],[103.0,11.6,5.0,2],[212.1,-50.3,4.8,2],[0.4,65.4,5.1,5],[80.5,13.0,4.2,5],[67.7,45.1,5.5,1],[153.6,-36.9,4.4,1],[234.6,-50.4,5.3,1],[274.9,-22.5,5.2,5],[45.8,70.3,5.4,3],[277.3,-55.7,3.7,2],[140.9,-33.3,5.0,1],[95.9,33.2,3.8,2],[271.9,3.6,4.7,3],[238.1,-56.1,5.1,2],[151.2,-22.4,4.6,3],[86.7,27.8,4.7,1],[82.3,32.9,5.4,4],[163.9,-36.0,5.1,1],[89.2,2.7,4.3,4],[94.1,23.1,4.9,4],[280.3,-21.4,4.0,5],[101.5,-4.8,4.1,3],[98.9,4.0,3.8,5],[334.7,55.5,3.9,6],[30.6,52.5,5.2,6],[337.2,78.1,5.0,6],[303.1,47.0,5.0,6],[301.9,50.8,4.9,2],[292.6,8.5,5.2,3],[270.7,-4.4,3.9,3],[86.9,21.2,4.0,2],[113.2,-11.6,4.5,3],[81.3,-11.3,5.0,2],[263.3,-50.7,5.3,3],[288.8,-24.1,3.6,5],[165.4,-70.7,4.3,4],[283.0,-0.1,5.1,3],[305.7,20.6,4.6,5],[281.9,-15.3,4.7,5],[230.4,-53.6,5.4,4],[335.5,45.7,4.5,3],[110.3,-19.1,4.2,1],[341.9,47.7,3.9,5],[108.4,-14.1,5.0,3],[286.3,22.1,5.0,2],[95.8,15.3,4.7,5],[139.5,-76.5,4.6,2],[303.9,19.9,5.3,3],[181.8,-61.8,3.8,3],[301.5,68.9,4.4,5],[230.9,-61.2,4.8,2],[109.6,11.6,4.3,1],[273.3,-20.2,4.7,5],[296.0,-1.8,4.0,3],[301.6,22.3,4.2,1],[165.6,-59.5,4.0,2],[227.6,-46.2,4.9,2],[325.7,50.8,5.5,2],[320.4,46.2,5.0,4],[104.1,32.8,4.3,2],[95.8,5.3,4.2,2],[277.2,12.1,4.5,1],[76.7,28.8,5.0,5],[138.7,-38.3,5.1,2],[239.7,-71.2,5.0,2],[255.7,-22.0,4.4,1],[63.5,46.9,3.7,6],[349.6,46.9,4.7,4],[291.1,-26.4,4.6,6],[316.1,56.2,5.4,4],[170.4,-49.0,5.2,2],[308.8,43.6,4.6,6],[72.9,44.6,3.9,5],[175.2,-54.2,5.2,4],[117.3,-9.1,4.9,1],[94.4,-25.7,4.5,1],[273.9,-8.4,4.9,2],[111.7,-72.9,3.8,1],[110.7,-9.1,5.1,4],[10.5,60.8,4.6,1],[237.0,-57.7,3.8,5],[291.3,-23.2,5.5,2],[198.8,-71.1,5.4,2],[89.3,27.8,4.4,5],[93.2,44.0,5.2,2],[275.3,-28.1,5.2,4],[84.0,56.2,5.1,2],[126.8,-37.8,5.2,4],[321.0,43.9,4.8,5],[266.4,13.1,3.7,6],[251.6,-37.6,5.4,1],[246.8,-52.1,4.4,5],[112.9,-23.4,4.2,5],[277.6,2.1,5.2,2],[37.3,42.0,4.2,3],[97.2,13.5,4.9,6],[37.0,67.7,5.4,6],[293.1,23.4,5.1,2],[82.5,-2.0,4.8,5],[121.6,8.9,3.8,1],[78.5,25.9,4.8,4],[307.2,1.6,5.4,4],[258.3,-47.1,5.3,2],[41.9,36.1,4.6,5],[299.6,-21.1,4.1,5],[342.2,76.3,4.3,2],[312.2,53.7,5.2,5],[21.1,65.3,4.2,2],[89.1,46.8,4.9,5],[275.7,8.5,5.0,2],[97.5,13.2,5.0,2],[16.0,66.4,4.8,3],[156.0,-43.6,5.1,4],[119.7,-44.6,4.8,2],[154.6,-54.0,4.8,1],[260.2,-32.5,5.2,5],[130.3,-41.1,4.2,1],[60.5,43.3,4.9,2],[298.9,13.3,4.2,2],[178.8,-58.5,4.7,2],[282.1,-20.6,5.5,2],[307.1,29.0,5.0,5],[150.5,-64.5,3.8,1],[96.3,-23.5,4.7,4],[117.6,-47.4,5.3,4],[123.4,-34.8,4.7,2],[111.8,-21.2,3.8,2],[106.2,-50.3,4.9,3],[300.4,70.3,5.1,3],[115.1,-34.0,5.0,1],[304.3,28.5,4.0,5],[156.4,-50.4,5.4,2],[262.9,20.7,4.9,5],[273.8,-18.0,5.2,5],[262.9,-34.5,4.8,2],[141.3,-5.7,4.7,5],[160.8,-76.4,5.4,6],[1.4,69.6,3.7,4],[324.9,44.2,4.8,6],[67.8,22.8,5.2,2],[240.8,-57.6,5.4,5],[22.8,63.6,4.4,2],[164.7,-43.1,4.7,4],[116.3,-15.0,5.2,1],[95.7,2.2,4.9,2],[183.5,-44.6,4.4,1],[137.1,-32.9,4.8,6],[14.4,50.1,4.7,4],[267.2,-16.3,5.5,1],[274.7,-14.6,5.2,5],[289.9,8.6,4.7,5],[117.3,-18.4,4.0,3],[325.6,35.7,5.3,2],[253.2,-37.8,4.1,1],[248.1,-53.1,5.1,3],[315.6,27.3,4.3,5],[81.0,21.3,4.8,5],[334.2,55.1,5.1,1],[111.8,-20.0,3.8,1],[7.5,46.2,5.2,3],[184.7,-48.0,5.0,1],[274.1,4.0,4.3,6],[90.2,0.4,5.5,1],[114.7,55.7,3.9,2],[111.4,0.2,4.6,5],[276.1,-18.4,4.0,3],[277.8,-26.8,4.1,2],[272.4,4.5,4.5,3],[67.6,29.6,4.6,2],[271.0,-4.2,4.4,1],[284.8,-0.8,5.3,2],[306.5,30.0,3.7,5],[85.5,64.5,5.3,4],[52.8,55.9,5.1,1],[252.7,-13.0,5.0,6],[124.9,-8.9,4.6,4],[274.2,-46.0,5.2,4],[107.2,-0.6,4.7,5],[89.9,-3.8,4.8,5],[213.6,-63.9,5.4,3],[144.9,-60.7,4.5,1],[57.9,9.2,5.4,2],[102.4,-37.0,4.4,1],[105.3,-12.9,5.1,1],[175.9,-74.4,5.0,1],[307.5,16.8,4.9,5],[90.4,16.8,4.5,5],[109.9,35.5,5.0,2],[235.8,-46.0,4.7,2],[78.3,38.7,4.3,4],[213.5,-47.6,4.6,1],[61.2,48.5,3.9,2],[133.6,-11.5,5.3,1],[160.7,-52.3,5.4,2],[190.6,-68.5,4.8,4],[64.3,38.9,4.2,5],[234.4,-69.4,5.3,2],[102.4,-8.0,5.1,2],[167.0,-71.0,5.4,2],[117.7,15.3,5.4,3],[149.1,-62.5,4.5,3],[235.2,-70.6,4.7,5],[281.4,-40.3,5.2,5],[87.2,75.6,5.4,4],[53.5,41.8,5.0,2],[74.5,55.4,5.1,4],[308.1,57.6,5.0,6],[267.8,-46.6,4.2,4],[146.1,-32.3,4.5,2],[122.7,-28.9,5.0,4],[294.4,-1.6,4.7,4],[269.6,-72.0,4.0,2],[221.8,-23.2,5.5,6],[258.5,-31.9,4.3,1],[273.7,-8.3,4.8,2],[33.2,38.3,3.8,3],[49.4,43.8,5.1,2],[94.4,11.9,5.2,4],[88.0,53.5,5.2,2],[258.9,-35.7,5.4,2],[221.3,-63.1,5.3,5],[310.0,22.6,4.2,2],[291.1,20.3,3.6,2],[67.4,28.9,5.1,1],[266.1,-48.3,4.5,5],[108.6,-32.0,5.3,1],[85.0,58.1,4.4,4],[89.5,23.8,5.4,3],[117.4,-38.9,4.7,4],[273.1,-19.3,5.3,2],[90.7,9.5,4.5,3],[114.9,0.3,4.2,2],[256.6,-11.1,5.1,3],[121.7,-28.1,3.7,3],[279.6,-11.2,4.8,2],[60.8,68.0,5.2,3],[254.6,-23.5,4.6,2],[70.9,49.8,4.9,2],[84.7,6.6,4.0,2],[175.3,-70.9,4.6,2],[105.2,3.1,4.6,4],[111.4,-7.0,5.0,5],[238.8,-39.9,4.6,5],[97.8,11.2,5.3,5],[310.3,23.5,4.8,4],[70.9,53.1,4.9,5],[272.7,-14.4,5.0,2],[290.6,44.0,5.2,1],[198.4,-60.4,4.5,3],[259.0,-52.3,4.6,4],[253.5,-0.6,4.4,5],[75.4,45.1,5.1,5],[129.7,-9.5,4.4,5],[99.7,20.8,5.4,2],[261.4,-22.0,5.4,5],[98.3,3.1,5.5,4],[141.2,-40.1,4.8,3],[106.2,22.3,5.2,1],[134.8,-26.8,4.7,2],[272.6,5.1,4.4,3],[15.9,57.6,5.1,6],[290.3,-8.2,4.6,5],[130.9,-38.9,4.4,5],[135.2,-61.4,4.6,5],[39.9,75.1,3.9,6],[116.2,-30.1,5.1,3],[97.1,-5.2,4.1,6],[231.4,-70.1,4.9,1],[331.7,63.9,5.1,3],[292.7,-21.5,5.3,2],[324.4,59.6,5.0,3],[123.0,-11.0,4.8,4],[43.4,32.1,3.7,5],[274.2,-9.8,4.1,2],[113.1,-60.4,5.4,2],[338.6,42.9,4.1,1],[274.7,8.6,4.6,1],[15.4,41.4,4.2,1],[188.6,-53.7,5.5,1],[141.9,9.8,4.2,5],[157.5,6.7,5.5,3],[223.1,-2.5,5.3,5],[39.1,16.9,4.7,5],[14.9,-30.4,5.2,5],[296.1,-34.3,5.4,4],[336.5,-49.0,5.1,3],[130.8,13.3,5.3,1],[22.6,45.7,4.5,5],[0.1,-51.0,4.7,2],[137.1,46.2,4.3,4],[10.9,15.5,5.3,5],[358.0,-40.2,4.9,2],[216.5,11.2,5.3,1],[31.3,-16.2,4.2,1],[301.5,-23.0,4.9,4],[333.3,37.4,4.9,5],[197.6,-13.1,5.3,4],[214.4,31.3,5.3,3],[236.6,3.8,5.5,3],[149.5,-31.9,5.2,6],[35.6,40.5,5.5,5],[155.5,75.6,5.3,2],[198.4,-64.2,5.5,2],[291.4,-44.8,4.7,3],[193.1,-47.6,4.1,1],[213.9,25.1,5.0,5],[292.9,-51.1,4.4,2],[206.7,68.6,4.0,5],[264.9,-0.5,4.9,5],[192.9,29.2,4.2,5],[324.8,-0.3,5.2,2],[209.5,22.0,5.2,5],[333.2,71.6,5.1,3],[124.4,-20.7,4.0,2],[255.0,72.7,5.4,4],[228.3,41.1,5.0,2],[101.0,-35.8,5.4,5],[157.3,23.0,4.0,5],[11.2,26.0,4.7,5],[234.7,-8.4,5.3,3],[293.9,54.7,5.4,3],[62.4,-3.7,4.4,5],[273.9,-38.1,5.2,2],[250.3,-73.1,5.3,3],[51.4,45.7,3.9,1],[56.9,-84.7,4.0,5],[247.4,-56.7,5.5,3],[46.7,-21.2,5.5,2],[339.7,54.8,5.0,2],[269.8,31.0,5.1,5],[243.6,-0.8,4.1,5],[116.1,-6.3,5.3,5],[289.6,-15.6,5.3,5],[106.8,24.4,4.9,2],[144.9,-6.1,5.5,5],[107.3,-19.2,5.3,4],[153.2,-68.3,4.5,3],[309.3,-84.0,4.9,4],[124.2,14.9,5.4,2],[263.2,-49.7,4.4,2],[103.6,-70.1,4.1,2],[244.4,-20.5,5.2,1],[45.4,4.7,4.6,2],[317.4,-59.7,4.4,2],[45.1,6.8,4.3,1],[269.3,-39.9,5.1,5],[297.3,-44.4,4.3,5],[303.7,-51.6,4.6,2],[69.9,-20.9,4.1,3],[316.5,-46.4,4.3,2],[131.3,-34.5,4.0,4],[65.4,-82.0,4.8,1],[282.7,-77.7,4.6,5],[273.8,14.4,4.9,4],[66.8,-74.2,4.0,4],[132.9,-4.2,5.4,1],[315.7,43.9,4.7,3],[156.4,-20.2,5.3,3],[92.2,42.4,4.6,4],[314.4,13.8,4.0,3],[287.7,34.5,4.9,1],[334.7,67.0,5.2,2],[90.7,-41.8,5.1,2],[4.3,-54.8,5.4,6],[77.6,64.1,4.9,5],[333.3,-23.1,5.5,2],[109.8,-38.2,5.1,5],[317.8,-7.3,5.1,1],[21.1,3.2,4.4,3],[342.6,-8.6,5.2,1],[257.5,-6.1,4.2,2],[57.5,3.6,4.3,2],[111.3,-27.5,5.1,2],[50.1,78.5,5.3,5],[170.4,24.8,3.7,5],[265.0,-78.2,4.8,5],[2.1,-27.6,5.3,5],[170.5,-60.2,4.3,1],[307.5,-64.4,5.2,5],[114.0,15.3,5.2,1],[224.4,-20.5,5.3,2],[246.7,-64.7,5.5,1],[160.2,-49.8,4.3,5],[105.6,-39.0,5.1,5],[330.0,56.5,5.4,5],[21.3,29.3,5.0,6],[77.6,-87.7,5.3,1],[245.6,32.6,5.1,4],[106.2,-55.0,5.0,2],[105.3,-30.8,5.0,4],[192.9,44.3,4.7,5],[278.8,64.9,4.6,2],[78.2,-11.8,4.0,5],[170.7,23.2,5.2,2],[109.6,11.3,4.5,5],[92.9,15.1,4.3,3],[282.1,-54.0,4.4,4],[330.3,-41.7,5.2,3],[67.9,-74.4,4.0,1],[145.9,12.3,5.1,3],[359.7,-74.9,5.1,5],[66.5,-45.2,5.1,6],[48.9,-6.2,4.5,3],[359.4,-15.4,5.0,5],[168.4,-34.3,3.6,6],[83.7,32.5,4.9,1],[273.1,45.5,5.4,2],[325.1,12.8,4.8,5],[287.7,-62.2,5.2,2],[49.5,-64.2,5.2,3],[180.9,27.8,5.2,4],[63.2,18.8,5.2,5],[282.4,83.8,4.9,1],[315.9,-30.1,3.8,5],[318.2,23.5,5.2,2],[223.4,-65.3,4.4,4],[163.0,-48.8,4.9,1],[148.2,15.9,4.7,1],[126.7,70.1,5.1,1],[36.3,-17.7,5.5,5],[256.8,6.6,4.9,5],[22.7,-46.2,5.5,1],[65.7,1.6,5.2,2],[28.7,33.6,5.4,5],[16.8,17.9,5.3,3],[120.9,-20.4,5.2,3],[295.5,-36.8,4.2,3],[351.1,61.3,3.8,1],[230.1,-46.4,4.3,1],[355.3,-23.3,5.3,4],[236.4,18.9,5.2,4],[131.7,1.3,4.1,4],[309.2,-6.5,5.4,6],[190.8,40.2,4.7,2],[69.8,-3.4,4.6,4],[290.8,27.8,5.2,5],[151.1,-26.6,4.7,4],[16.4,-39.1,5.1,6],[109.1,-26.8,5.4,3],[147.8,67.5,3.9,2],[173.8,42.6,4.9,4],[157.4,23.8,5.1,5],[147.1,44.3,3.8,1],[202.1,-39.1,5.1,2],[252.9,34.2,4.6,1],[301.8,-26.0,4.6,2],[64.4,58.9,5.2,2],[290.7,-77.0,4.3,4],[183.4,69.7,5.3,5],[235.6,16.3,4.3,5],[227.8,-39.2,5.2,4],[272.5,58.8,5.0,5],[167.5,25.4,4.5,3],[326.8,-13.4,4.0,1],[287.6,-57.1,5.2,4],[7.4,-29.2,4.5,2],[274.0,-32.4,5.4,1],[174.5,-21.7,4.8,3],[345.0,9.5,4.2,1],[233.2,-41.9,4.0,6],[319.9,-20.8,5.2,5],[20.7,-2.7,4.7,1],[263.3,-14.6,4.6,5],[234.0,-21.1,5.2,5],[97.3,-30.2,5.3,1],[59.8,22.7,4.4,5],[202.4,60.3,4.2,5],[114.2,-50.5,5.0,6],[170.1,25.1,3.7,3],[228.1,-17.2,4.2,4],[319.9,47.7,4.2,1],[92.7,-4.7,4.8,2],[64.7,-9.8,5.4,3],[97.9,44.9,4.8,2],[165.9,-61.2,5.4,1],[193.7,11.2,4.0,5],[7.0,35.9,4.4,5],[357.7,-38.0,4.5,4],[61.2,11.1,3.7,5],[154.7,-17.5,4.6,6],[265.3,-34.0,5.2,2],[102.1,-60.0,5.1,2],[206.2,-60.2,3.8,5],[349.1,9.8,5.0,4],[38.5,15.6,4.9,5],[142.9,16.4,4.6,3],[275.8,-17.1,4.2,1],[93.9,-30.3,5.4,2],[338.7,-5.5,4.7,2],[254.5,46.8,4.4,2],[282.4,-5.8,4.8,4],[166.9,-8.1,5.1,1],[359.6,-15.5,5.1,3],[31.7,-49.7,5.0,6],[180.6,19.6,3.9,5],[87.9,22.7,5.4,3],[21.4,-49.8,4.4,5],[137.6,10.6,3.9,1],[165.5,65.7,4.6,5],[257.8,63.3,5.3,4],[269.5,-73.4,5.4,4],[212.7,-42.9,4.9,3],[154.4,43.7,5.4,5],[66.5,-42.6,3.8,2],[34.6,13.7,5.5,2],[248.8,68.5,5.1,4],[244.5,-8.0,4.3,3],[226.8,-42.9,4.8,6],[106.9,0.3,5.0,5],[327.4,36.7,5.4,5],[289.1,15.1,4.3,4],[320.9,10.1,5.1,4],[342.3,36.4,4.0,4],[257.8,-52.1,5.1,3],[3.4,41.6,4.8,4],[314.7,26.7,4.3,4],[79.6,-11.2,4.5,4],[343.7,25.6,5.4,3],[342.5,-37.5,3.9,6],[122.6,52.7,4.8,1],[343.9,-24.1,4.8,1],[208.8,26.7,5.4,5],[69.4,-64.1,5.1,6],[110.5,78.0,4.5,1],[301.9,-20.3,5.4,4],[261.3,68.9,5.1,1],[16.1,-46.5,5.4,5],[215.2,-22.9,4.3,5],[113.4,-3.9,3.6,2],[181.4,19.1,4.5,5],[99.9,35.7,5.3,2],[235.9,-20.0,4.6,5],[275.1,-15.3,4.8,6],[350.1,5.1,4.1,5],[68.2,-18.2,4.3,2],[207.7,78.9,4.1,3],[314.6,62.1,5.3,1],[295.5,37.5,4.4,1],[312.2,4.9,4.2,3],[8.4,0.2,4.2,4],[108.1,37.9,4.2,5],[4.9,17.5,4.6,2],[181.2,23.5,4.7,2],[46.8,-69.9,4.1,4],[352.0,38.1,5.3,1],[353.3,37.0,4.8,3],[292.2,10.2,5.2,5],[21.1,33.5,5.5,5],[333.6,51.8,5.2,2],[205.7,55.7,4.7,3],[100.1,-13.6,4.7,3],[178.6,63.7,5.1,2],[98.7,-19.2,5.0,2],[317.8,-40.9,4.3,2],[113.5,10.3,4.6,1],[216.0,33.7,4.5,2],[78.1,25.9,4.5,4],[267.5,-26.5,4.7,1],[17.5,-23.2,4.2,4],[180.0,32.5,5.0,1],[148.7,-11.8,4.1,5],[83.0,14.8,5.2,2],[197.6,28.1,5.1,1],[294.4,27.5,3.9,6],[14.9,-7.4,4.5,5],[234.0,2.9,5.1,1],[116.3,-8.4,5.4,2],[303.6,-61.9,4.8,5],[338.9,-15.8,5.2,2],[187.7,10.3,5.3,4],[325.0,-35.4,4.5,3],[301.4,-24.5,5.1,1],[126.0,-41.7,5.3,3],[244.9,-67.7,5.1,2],[257.5,17.9,3.5,1],[105.8,-69.0,5.5,5],[227.7,12.1,4.2,4],[316.4,-63.3,5.1,1],[182.4,14.0,5.3,5],[126.7,56.0,4.1,5],[126.3,-14.8,4.8,4],[174.9,-19.3,5.3,4],[91.0,-47.4,5.1,2],[91.3,0.4,4.9,4],[33.2,-56.1,4.0,2],[207.0,-29.6,5.5,2],[70.3,17.5,5.4,3],[69.6,-63.1,5.4,2],[313.5,-20.4,4.6,5],[19.6,-50.1,4.3,5],[19.5,-8.5,4.9,2],[215.5,11.4,5.0,4],[347.1,-64.6,4.6,5],[115.5,19.7,5.3,2],[334.6,-19.5,5.4,4],[350.9,-42.3,3.9,3],[179.5,-55.7,4.5,4],[166.8,70.7,4.3,2],[65.5,23.1,4.4,2],[245.4,53.0,4.8,5],[212.8,-40.0,3.7,4],[315.3,30.6,3.7,5],[320.2,53.1,5.2,4],[136.0,15.8,3.8,1],[311.1,-2.7,4.8,4],[313.1,7.7,4.0,1],[142.9,4.7,4.9,1],[74.2,17.0,5.3,2],[287.8,-35.5,4.6,3],[219.3,71.4,4.7,4],[325.2,73.8,4.3,2],[16.9,41.8,4.8,3],[62.1,53.6,3.7,2],[191.2,-37.4,5.4,4],[40.5,-20.6,5.0,2],[107.5,49.4,5.1,5],[100.3,-20.3,5.0,1],[152.6,34.3,4.6,4],[117.2,75.0,4.3,1],[285.7,-41.1,4.6,3],[82.8,48.1,3.8,1],[52.6,33.1,5.3,2],[63.6,-2.9,4.8,4],[139.0,46.0,4.9,4],[110.8,78.6,4.7,2],[22.1,50.3,3.9,4],[186.8,-18.1,5.4,3],[59.7,-31.2,5.0,6],[182.6,41.6,4.5,5],[222.4,-55.0,4.8,1],[172.7,51.4,5.4,3],[218.5,-35.5,4.6,2],[71.2,-34.5,5.0,1],[158.0,31.9,5.5,2],[218.5,-12.7,5.4,2],[136.3,37.6,5.2,4],[254.0,46.1,4.7,3],[150.6,37.0,4.4,5],[349.2,-27.1,3.8,1],[158.6,-37.8,5.1,2],[277.6,-44.7,5.3,2],[79.4,-39.7,4.7,3],[356.5,-75.8,5.3,2],[355.0,36.8,4.0,2],[226.7,-33.8,3.8,1],[352.5,-14.7,5.3,5],[294.1,38.8,5.2,2],[218.3,0.8,4.8,2],[224.6,-5.6,5.4,5],[91.0,-68.7,5.2,2],[235.4,-16.9,5.4,5],[125.9,-10.6,4.7,1],[201.8,2.7,5.5,2],[97.1,38.9,5.0,4],[74.3,28.4,5.3,4],[146.6,36.0,4.7,6],[96.5,-38.7,4.6,2],[138.9,-72.1,4.5,1],[31.3,36.9,5.2,1],[98.9,55.8,4.1,2],[221.1,34.0,3.6,5],[209.0,-8.0,4.1,6],[154.1,21.2,4.4,1],[87.1,-11.4,5.3,4],[259.3,-12.0,5.0,2],[226.5,14.7,3.9,4],[73.6,-27.9,4.9,2],[174.4,5.1,4.4,3],[194.7,-46.0,4.6,2],[302.4,-63.3,5.2,5],[298.1,54.9,5.4,6],[22.4,40.6,5.3,3],[61.1,-59.6,5.3,2],[107.8,-17.6,4.4,2],[357.7,4.0,4.2,2],[231.6,-11.7,5.1,2],[69.9,-11.9,3.8,5],[214.1,-1.6,4.4,3],[45.0,-62.2,5.5,3],[17.8,-14.3,4.9,5],[322.7,29.1,4.9,6],[324.5,3.9,4.4,3],[31.7,-66.9,5.0,1],[15.5,-0.1,5.3,2],[145.6,43.6,5.1,3],[124.8,18.3,5.2,4],[356.4,42.9,5.1,5],[52.9,-4.6,4.5,1],[246.8,-85.1,4.3,3],[358.8,55.9,4.4,4],[130.4,-34.0,4.9,1],[40.2,64.8,3.9,4],[96.7,-67.0,4.3,5],[100.1,21.8,4.9,5],[136.7,-7.9,4.5,2],[355.6,-6.6,4.7,2],[137.9,-18.6,5.4,2],[84.6,-9.1,5.4,3],[212.2,-30.1,5.1,1],[236.6,-24.1,5.5,5],[176.2,-66.9,4.8,3],[250.7,-47.3,4.3,1],[43.3,-29.2,5.4,2],[96.0,-7.3,5.4,5],[356.2,-63.0,4.2,2],[110.1,6.0,4.4,5],[310.5,-65.1,4.8,6],[101.5,-3.6,4.0,3],[161.9,-28.5,4.8,3],[331.0,56.5,4.9,1],[236.3,-23.1,4.5,1],[185.9,2.8,5.1,2],[190.2,67.9,3.8,2],[223.8,9.4,4.5,5],[161.4,-32.5,4.6,2],[158.5,1.0,3.7,2],[11.7,-34.4,5.0,1],[348.7,-17.0,4.0,3],[273.9,69.1,4.0,1],[318.5,42.0,4.0,2],[98.8,-46.7,4.2,6],[21.4,8.2,5.2,6],[72.1,5.9,4.9,5],[330.6,-60.2,5.3,5],[339.7,33.7,4.3,2],[264.7,28.5,5.1,4],[174.6,4.2,4.2,3],[299.4,27.0,4.3,1],[20.2,-3.5,5.4,2],[242.6,49.1,4.9,3],[300.1,-4.7,4.8,5],[356.6,1.1,4.1,5],[115.8,-56.3,4.7,2],[163.8,70.5,3.8,4],[21.4,9.5,5.3,2],[23.6,55.3,4.2,5],[317.3,26.9,4.9,5],[299.0,30.8,4.9,2],[58.0,17.3,3.8,2],[242.4,27.2,3.9,4],[171.4,48.9,5.3,3],[241.4,-26.7,5.0,2],[117.3,-21.8,5.2,1],[146.4,-25.4,5.1,5],[76.1,-28.3,4.4,5],[50.2,20.7,4.6,3],[16.2,76.4,5.1,3],[194.2,-38.1,4.5,5],[79.6,35.2,4.7,4],[289.3,-47.2,5.5,2],[241.6,46.6,3.6,4],[211.1,31.4,4.2,2],[75.9,-42.5,4.4,4],[226.0,-41.6,3.7,5],[188.5,1.4,4.6,4],[320.9,-7.2,4.6,5],[187.3,16.1,4.0,6],[64.3,-34.1,5.3,2],[215.9,26.0,4.3,4],[55.8,32.1,4.8,4],[15.9,27.5,4.7,6],[267.7,4.9,5.3,1],[100.1,-27.5,4.8,2],[278.1,-13.9,5.1,3],[191.1,52.1,4.7,2],[298.2,-75.3,3.8,2],[125.3,-15.9,4.5,3],[219.5,63.1,4.8,6],[350.3,-23.0,5.0,2],[280.3,-22.8,5.4,2],[55.5,56.1,5.3,1],[273.8,-45.9,5.1,2],[163.7,-54.6,5.5,5],[34.9,13.6,5.0,4],[239.5,-32.6,4.5,5]];
;
/* Astra 4.0 — Bulletproof WebGL 1.0 3D Engine: Backface Culling, Mipmap+Aniso HD Textures, Zero-Clip Orrery */
(function (root) {
  'use strict';

  var RAD = Math.PI / 180;
  var DEG = 180 / Math.PI;
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function nowMs() { return (root.performance && root.performance.now) ? root.performance.now() : Date.now(); }
  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\x22/g, '&quot;');
  }
  function isPow2(v) { return (v & (v - 1)) === 0 && v > 0; }
  function nextPow2(v) { var p = 1; while (p < v && p < 2048) p <<= 1; return p; }

  // --- 4x4 COLUMN-MAJOR MATRIX MATH ---
  function m4Mul(a, b) {
    var o = new Array(16);
    for (var c = 0; c < 4; c++) {
      var b0 = b[c*4], b1 = b[c*4+1], b2 = b[c*4+2], b3 = b[c*4+3];
      o[c*4]   = a[0]*b0 + a[4]*b1 + a[8]*b2  + a[12]*b3;
      o[c*4+1] = a[1]*b0 + a[5]*b1 + a[9]*b2  + a[13]*b3;
      o[c*4+2] = a[2]*b0 + a[6]*b1 + a[10]*b2 + a[14]*b3;
      o[c*4+3] = a[3]*b0 + a[7]*b1 + a[11]*b2 + a[15]*b3;
    }
    return o;
  }
  function m4Persp(fovRad, aspect, near, far) {
    var f = 1.0 / Math.tan(fovRad * 0.5);
    var nf = 1.0 / (near - far);
    return [f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0];
  }
  function m4LookAt(eye, ctr, up) {
    var zx = eye[0]-ctr[0], zy = eye[1]-ctr[1], zz = eye[2]-ctr[2];
    var zl = Math.sqrt(zx*zx+zy*zy+zz*zz) || 1; zx/=zl; zy/=zl; zz/=zl;
    var xx = up[1]*zz - up[2]*zy, xy = up[2]*zx - up[0]*zz, xz = up[0]*zy - up[1]*zx;
    var xl = Math.sqrt(xx*xx+xy*xy+xz*xz) || 1; xx/=xl; xy/=xl; xz/=xl;
    var yx = zy*xz - zz*xy, yy = zz*xx - zx*xz, yz = zx*xy - zy*xx;
    return [
      xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
      -(xx*eye[0]+xy*eye[1]+xz*eye[2]),
      -(yx*eye[0]+yy*eye[1]+yz*eye[2]),
      -(zx*eye[0]+zy*eye[1]+zz*eye[2]), 1
    ];
  }
  function m4Trans(x, y, z) { return [1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1]; }
  function m4Scale(sx, sy, sz) { return [sx,0,0,0, 0,sy,0,0, 0,0,sz,0, 0,0,0,1]; }
  function m4RotX(a) { var c=Math.cos(a),s=Math.sin(a); return [1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]; }
  function m4RotY(a) { var c=Math.cos(a),s=Math.sin(a); return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]; }
  function m4RotZ(a) { var c=Math.cos(a),s=Math.sin(a); return [c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]; }
  function m4TransformPt(m, p) {
    var x = p[0], y = p[1], z = p[2];
    var w = m[3]*x + m[7]*y + m[11]*z + m[15];
    if (Math.abs(w) < 1e-6) return null;
    return [(m[0]*x+m[4]*y+m[8]*z+m[12])/w, (m[1]*x+m[5]*y+m[9]*z+m[13])/w, (m[2]*x+m[6]*y+m[10]*z+m[14])/w, w];
  }
  function v3Norm(v) { var l = Math.sqrt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2]) || 1; return [v[0]/l, v[1]/l, v[2]/l]; }
  function hexToRgb01(hex) {
    if (!hex || hex.length < 7) return [0.6, 0.7, 0.85];
    return [(parseInt(hex.slice(1,3),16)||128)/255, (parseInt(hex.slice(3,5),16)||140)/255, (parseInt(hex.slice(5,7),16)||160)/255];
  }

  function llToLocal3D(lonDeg, latDeg) {
    var rl = lonDeg * RAD, rp = latDeg * RAD, cp = Math.cos(rp);
    return [cp * Math.cos(rl), Math.sin(rp), -cp * Math.sin(rl)];
  }
  function local3DToLL(v) { return [Math.atan2(-v[2], v[0]) * DEG, Math.asin(clamp(v[1], -1, 1)) * DEG]; }
  function sphereAngleDeg(ll1, ll2) {
    var a = llToLocal3D(ll1[0], ll1[1]), b = llToLocal3D(ll2[0], ll2[1]);
    return Math.acos(clamp(a[0]*b[0]+a[1]*b[1]+a[2]*b[2], -1, 1)) * DEG;
  }
  function moveOnSphere(ll, brgRad, distDeg) {
    var lat1 = ll[1]*RAD, lon1 = ll[0]*RAD, d = distDeg*RAD;
    var lat2 = Math.asin(clamp(Math.sin(lat1)*Math.cos(d) + Math.cos(lat1)*Math.sin(d)*Math.cos(brgRad), -1, 1));
    var y = Math.sin(brgRad)*Math.sin(d)*Math.cos(lat1);
    var x = Math.cos(d) - Math.sin(lat1)*Math.sin(lat2);
    return [((lon1 + Math.atan2(y, x))*DEG + 540)%360 - 180, lat2*DEG];
  }
  function compassDir(a, b) {
    var f1 = a[1]*RAD, f2 = b[1]*RAD, dl = (b[0]-a[0])*RAD;
    var brg = (Math.atan2(Math.sin(dl)*Math.cos(f2), Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl))*DEG + 360)%360;
    return a4Dirs()[Math.round(brg/45)%8];
  }

  // --- GLSL SHADERS (HIGHP FOR ZERO Z-FIGHTING OR BANDING) ---
  var PLANET_VS =
    'precision highp float;' +
    'attribute vec3 aPos; attribute vec3 aNorm; attribute vec2 aUv;' +
    'uniform mat4 uMVP; uniform mat4 uModel;' +
    'varying vec2 vUv; varying vec3 vWPos; varying vec3 vWNorm; varying vec3 vLPos;' +
    'void main(){' +
    '  vUv = aUv; vLPos = aPos;' +
    '  vec4 wp = uModel * vec4(aPos, 1.0);' +
    '  vWPos = wp.xyz;' +
    '  vWNorm = normalize((uModel * vec4(aNorm, 0.0)).xyz);' +
    '  gl_Position = uMVP * vec4(aPos, 1.0);' +
    '}';

  var PLANET_FS =
    'precision highp float;' +
    'uniform sampler2D uTex; uniform float uHasTex; uniform vec3 uFallback;' +
    'uniform vec3 uLightDir; uniform vec3 uCamPos; uniform float uAmb;' +
    'uniform float uSelfLit; uniform float uSpec; uniform vec4 uHalo;' +
    'uniform float uHasRingSh; uniform vec2 uRingBounds; uniform vec3 uLocalLight;' +
    'uniform float uTime; uniform float uEffect;' +
    'varying vec2 vUv; varying vec3 vWPos; varying vec3 vWNorm; varying vec3 vLPos;' +
    'float a4Hash3(vec3 p){' +
    '  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));' +
    '  p *= 17.0;' +
    '  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));' +
    '}' +
    'float a4Noise3(vec3 x){' +
    '  vec3 i = floor(x); vec3 f = fract(x);' +
    '  f = f * f * (3.0 - 2.0 * f);' +
    '  return mix(' +
    '    mix(mix(a4Hash3(i+vec3(0.0,0.0,0.0)), a4Hash3(i+vec3(1.0,0.0,0.0)), f.x),' +
    '        mix(a4Hash3(i+vec3(0.0,1.0,0.0)), a4Hash3(i+vec3(1.0,1.0,0.0)), f.x), f.y),' +
    '    mix(mix(a4Hash3(i+vec3(0.0,0.0,1.0)), a4Hash3(i+vec3(1.0,0.0,1.0)), f.x),' +
    '        mix(a4Hash3(i+vec3(0.0,1.0,1.0)), a4Hash3(i+vec3(1.0,1.0,1.0)), f.x), f.y), f.z);' +
    '}' +
    'float a4Fbm3(vec3 p){' +
    '  float v = 0.0; float a = 0.5;' +
    '  for (int i = 0; i < 4; i++) {' +
    '    v += a * a4Noise3(p);' +
    '    p = p * 2.07 + vec3(1.7, -1.3, 0.9);' +
    '    a *= 0.5;' +
    '  }' +
    '  return v;' +
    '}' +
    'void main(){' +
    '  vec3 N = normalize(vWNorm);' +
    '  vec3 V = normalize(uCamPos - vWPos);' +
    '  vec3 sp = normalize(vLPos);' +
    '  float ndv = max(dot(N, V), 0.0);' +
    // --- EFFECT 1: LIVING SUN (BOILING SOLAR PLASMA + GRANULES + CHROMOSPHERE) ---
    '  if (uSelfLit > 0.5) {' +
    '    float t = uTime * 0.34;' +
    '    vec3 q = vec3(' +
    '      a4Fbm3(sp * 3.4 + vec3(t * 0.48, -t * 0.31, t * 0.22)),' +
    '      a4Fbm3(sp * 3.4 + vec3(-t * 0.35, t * 0.44, -t * 0.27) + vec3(5.2, 1.3, 2.8)),' +
    '      a4Fbm3(sp * 3.4 + vec3(t * 0.24, t * 0.29, -t * 0.46) + vec3(2.1, 6.4, 3.7))' +
    '    );' +
    '    float boiling = a4Fbm3(sp * 5.8 + (q - 0.5) * 2.6 + vec3(0.0, t * 0.55, -t * 0.36));' +
    '    float granules = a4Fbm3(sp * 15.0 + (q - 0.5) * 1.9 - vec3(t * 0.65, -t * 0.42, t * 0.38));' +
    '    float poleMask = smoothstep(0.03, 0.20, sin(vUv.y * 3.14159265));' +
    '    vec2 flowVec = vec2(q.x - 0.5, (q.y - 0.5) * 0.55) * 0.032 * poleMask;' +
    '    float ph0 = fract(uTime * 0.14);' +
    '    float ph1 = fract(ph0 + 0.5);' +
    '    float phBlend = abs(2.0 * ph0 - 1.0);' +
    '    vec2 uv0 = vec2(fract(vUv.x + flowVec.x * ph0 + uTime * 0.003), clamp(vUv.y + flowVec.y * ph0, 0.003, 0.997));' +
    '    vec2 uv1 = vec2(fract(vUv.x + flowVec.x * ph1 + uTime * 0.003), clamp(vUv.y + flowVec.y * ph1, 0.003, 0.997));' +
    '    vec3 texBase = uFallback;' +
    '    if (uHasTex > 0.5) {' +
    '      texBase = mix(texture2D(uTex, uv0).rgb, texture2D(uTex, uv1).rgb, phBlend);' +
    '    }' +
    '    float plasma = clamp(boiling * 0.68 + granules * 0.32, 0.0, 1.0);' +
    '    vec3 deepMagma = vec3(0.62, 0.11, 0.01);' +
    '    vec3 midFire   = vec3(0.98, 0.46, 0.05);' +
    '    vec3 hotCore   = vec3(1.00, 0.91, 0.54);' +
    '    vec3 procCol = mix(deepMagma, midFire, smoothstep(0.24, 0.56, plasma));' +
    '    procCol = mix(procCol, hotCore, smoothstep(0.56, 0.84, plasma));' +
    '    float erupt = smoothstep(0.66, 0.86, boiling * granules * 1.45);' +
    '    vec3 sunCol = mix(texBase * (0.78 + 0.44 * plasma), procCol, 0.42);' +
    '    sunCol += vec3(1.0, 0.96, 0.78) * erupt * 0.55;' +
    '    float darkCell = smoothstep(0.36, 0.18, boiling) * smoothstep(0.50, 0.28, granules);' +
    '    sunCol *= (1.0 - 0.38 * darkCell);' +
    '    float limb = 0.72 + 0.36 * pow(ndv, 0.48);' +
    '    float rimPulse = 0.85 + 0.35 * sin(uTime * 1.8 + boiling * 9.0);' +
    '    vec3 chromo = vec3(1.0, 0.36, 0.04) * pow(1.0 - ndv, 2.2) * 0.72 * rimPulse;' +
    '    gl_FragColor = vec4(clamp(sunCol * limb + chromo, 0.0, 1.0), 1.0);' +
    '    return;' +
    '  }' +
    // --- BASE TEXTURE SAMPLING (WITH OPTIONAL ATMOSPHERIC FLOW FOR JUPITER & VENUS) ---
    '  vec3 base = uFallback;' +
    '  if (uHasTex > 0.5) {' +
    // --- EFFECT 3: JUPITER ZONAL WIND SHEAR ---
    '    if (uEffect > 2.5 && uEffect < 3.5) {' +
    '      float lat = (vUv.y - 0.5) * 3.14159265;' +
    '      float pMask = smoothstep(0.06, 0.28, cos(lat));' +
    '      float jet = (sin(lat * 11.0) * 0.65 + sin(lat * 23.0 + 0.7) * 0.35) * pMask;' +
    '      float eddy = (a4Fbm3(sp * 8.5 + vec3(uTime * 0.09, -uTime * 0.05, 0.0)) - 0.5) * 0.0045 * pMask;' +
    '      float jPh0 = fract(uTime * 0.075);' +
    '      float jPh1 = fract(jPh0 + 0.5);' +
    '      float jBld = abs(2.0 * jPh0 - 1.0);' +
    '      vec2 juv0 = vec2(fract(vUv.x + jet * 0.015 * jPh0 + eddy), clamp(vUv.y + eddy * 0.45, 0.002, 0.998));' +
    '      vec2 juv1 = vec2(fract(vUv.x + jet * 0.015 * jPh1 + eddy), clamp(vUv.y + eddy * 0.45, 0.002, 0.998));' +
    '      base = mix(texture2D(uTex, juv0).rgb, texture2D(uTex, juv1).rgb, jBld);' +
    // --- EFFECT 5: VENUS SUPER-ROTATING ACID CLOUDS ---
    '    } else if (uEffect > 4.5 && uEffect < 5.5) {' +
    '      float vLat = (vUv.y - 0.5) * 3.14159265;' +
    '      float vEq = 0.45 + 0.55 * pow(max(cos(vLat), 0.0), 1.3);' +
    '      float vSwirl = (a4Fbm3(sp * 4.2 + vec3(uTime * 0.06, 0.0, -uTime * 0.05)) - 0.5) * 0.012;' +
    '      float vPh0 = fract(uTime * 0.085);' +
    '      float vPh1 = fract(vPh0 + 0.5);' +
    '      float vBld = abs(2.0 * vPh0 - 1.0);' +
    '      float drift = uTime * 0.0065;' +
    '      vec2 vuv0 = vec2(fract(vUv.x + drift + vEq * 0.022 * vPh0 + vSwirl), clamp(vUv.y + vSwirl * 0.35, 0.003, 0.997));' +
    '      vec2 vuv1 = vec2(fract(vUv.x + drift + vEq * 0.022 * vPh1 + vSwirl), clamp(vUv.y + vSwirl * 0.35, 0.003, 0.997));' +
    '      base = mix(texture2D(uTex, vuv0).rgb, texture2D(uTex, vuv1).rgb, vBld);' +
    '      float vWisp = a4Fbm3(vec3(sp.x * 5.0 + uTime * 0.08, sp.y * 9.5, sp.z * 5.0 - uTime * 0.06));' +
    '      base = mix(base, base * (0.88 + 0.24 * vWisp) + vec3(0.05, 0.035, 0.01) * vWisp, 0.32);' +
    '    } else {' +
    '      base = texture2D(uTex, vUv).rgb;' +
    '    }' +
    '  }' +
    '  vec3 L = normalize(uLightDir);' +
    '  float ndl = dot(N, L);' +
    '  float diff = smoothstep(-0.10, 0.96, ndl);' +
    '  float ringSh = 1.0;' +
    '  if (uHasRingSh > 0.5 && ndl > -0.04 && abs(uLocalLight.y) > 0.02) {' +
    '    float t = -vLPos.y / uLocalLight.y;' +
    '    if (t > 0.0) {' +
    '      vec3 hit = vLPos + uLocalLight * t;' +
    '      float r = length(hit.xz);' +
    '      if (r > uRingBounds.x && r < uRingBounds.y) {' +
    '        float gap = smoothstep(1.94, 1.97, r) * (1.0 - smoothstep(1.99, 2.02, r));' +
    '        ringSh = 0.44 + 0.52 * gap;' +
    '      }' +
    '    }' +
    '  }' +
    '  float shade = uAmb + (1.0 - uAmb) * diff * ringSh;' +
    '  vec3 col = base * shade;' +
    // --- EFFECT 2: LIVING EARTH (DRIFTING 3D CLOUDS + OCEAN SPECULAR + NIGHT CITY LIGHTS) ---
    '  if (uEffect > 1.5 && uEffect < 2.5) {' +
    '    float ca = uTime * 0.028;' +
    '    float cca = cos(ca), sca = sin(ca);' +
    '    vec3 cPos = vec3(sp.x * cca - sp.z * sca, sp.y, sp.x * sca + sp.z * cca);' +
    '    vec3 cWarp = vec3(a4Fbm3(cPos * 3.1 + vec3(1.2, 0.0, 2.4)), 0.0, a4Fbm3(cPos * 3.1 + vec3(4.1, 1.7, 0.6)));' +
    '    float cloudN = a4Fbm3(cPos * 4.6 + (cWarp - 0.5) * 1.45 + vec3(0.0, cPos.y * 1.1, 0.0));' +
    '    float clouds = smoothstep(0.50, 0.77, cloudN) * 0.78;' +
    '    float blueMask = clamp((base.b - max(base.r, base.g)) * 3.0, 0.0, 1.0);' +
    '    if (ndl > 0.0) {' +
    '      vec3 H = normalize(L + V);' +
    '      float spSpec = pow(max(dot(N, H), 0.0), 32.0) * blueMask * (1.0 - clouds) * 0.42;' +
    '      col += vec3(0.88, 0.95, 1.0) * spSpec;' +
    '    }' +
    '    col *= (1.0 - clouds * 0.24 * diff);' +
    '    float cloudLit = uAmb * 0.72 + (1.0 - uAmb * 0.72) * smoothstep(-0.14, 0.92, ndl);' +
    '    col = mix(col, vec3(0.95, 0.97, 1.0) * cloudLit, clouds);' +
    '    float nightMask = smoothstep(0.14, -0.24, ndl);' +
    '    if (nightMask > 0.01) {' +
    '      float landMask = 1.0 - smoothstep(0.015, 0.11, base.b - max(base.r, base.g));' +
    '      float nonIce = smoothstep(0.76, 0.52, min(base.r, min(base.g, base.b)));' +
    '      float latBand = smoothstep(0.88, 0.62, abs(sp.y));' +
    '      float cMacro = a4Fbm3(sp * 9.5 + vec3(2.3, 0.7, 1.1));' +
    '      float cWeb = a4Fbm3(sp * 28.0 + vec3(0.4, 3.2, 5.1));' +
    '      float cNode = a4Noise3(sp * 64.0);' +
    '      float cities = smoothstep(0.47, 0.72, cMacro) * smoothstep(0.52, 0.76, cWeb) * (0.45 + 0.75 * smoothstep(0.58, 0.85, cNode));' +
    '      float twinkle = 0.88 + 0.12 * sin(uTime * 2.4 + cNode * 18.0);' +
    '      vec3 cityCol = mix(vec3(1.0, 0.62, 0.20), vec3(1.0, 0.90, 0.62), smoothstep(0.55, 0.85, cNode));' +
    '      col += cityCol * cities * landMask * nonIce * latBand * nightMask * (1.0 - clouds * 0.68) * twinkle * 1.15;' +
    '    }' +
    '  } else if (uSpec > 0.5 && ndl > 0.0) {' +
    '    float blueMask = clamp((base.b - max(base.r, base.g)) * 3.0, 0.0, 1.0);' +
    '    vec3 H = normalize(L + V);' +
    '    float spSpec = pow(max(dot(N, H), 0.0), 32.0) * blueMask * 0.40;' +
    '    col += vec3(0.88, 0.95, 1.0) * spSpec;' +
    '  }' +
    // --- EFFECT 4: IO GLOWING VOLCANIC CALDERAS ON NIGHT SIDE ---
    '  if (uEffect > 3.5 && uEffect < 4.5) {' +
    '    float maxC = max(base.r, max(base.g, base.b));' +
    '    float ioPole = smoothstep(0.08, 0.26, sin(vUv.y * 3.14159265));' +
    '    float caldera = smoothstep(0.24, 0.08, maxC) * ioPole;' +
    '    float vNight = smoothstep(0.20, -0.22, ndl);' +
    '    float lavaN = a4Fbm3(sp * 22.0 + vec3(0.0, uTime * 0.42, -uTime * 0.25));' +
    '    float pulse = 0.62 + 0.38 * sin(uTime * 2.3 + a4Noise3(sp * 11.0) * 14.0);' +
    '    float hot = caldera * smoothstep(0.28, 0.72, lavaN) * pulse;' +
    '    vec3 lavaCol = mix(vec3(1.0, 0.26, 0.02), vec3(1.0, 0.86, 0.32), smoothstep(0.45, 0.82, lavaN));' +
    '    col += lavaCol * hot * (0.24 + 1.45 * vNight);' +
    '  }' +
    // --- EFFECT 6: ENCELADUS SOUTH-POLAR TIGER STRIPE SHIMMER ---
    '  if (uEffect > 5.5 && uEffect < 6.5) {' +
    '    float southMask = smoothstep(0.76, 0.95, vUv.y);' +
    '    float blueVein = smoothstep(0.015, 0.085, base.b - base.r);' +
    '    float gPulse = 0.72 + 0.28 * sin(uTime * 2.0 + sp.x * 14.0 + sp.z * 14.0);' +
    '    col += vec3(0.38, 0.84, 1.0) * southMask * blueVein * gPulse * (0.35 + 0.35 * diff);' +
    '  }' +
    '  if (uHalo.a > 0.01) {' +
    '    float fres = pow(1.0 - ndv, 2.8) * smoothstep(-0.20, 0.48, ndl) * uHalo.a;' +
    '    col += uHalo.rgb * fres * 0.85;' +
    '  }' +
    '  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);' +
    '}';
  var RING_VS =
    'precision highp float;' +
    'attribute vec3 aPos; attribute vec2 aUv; uniform mat4 uMVP;' +
    'varying vec2 vUv; varying vec3 vLPos;' +
    'void main(){ vUv = aUv; vLPos = aPos; gl_Position = uMVP * vec4(aPos, 1.0); }';

  var RING_FS =
    'precision highp float;' +
    'uniform sampler2D uTex; uniform vec3 uLocalLight; uniform float uAmb;' +
    'varying vec2 vUv; varying vec3 vLPos;' +
    'void main(){' +
    '  vec4 c = texture2D(uTex, vUv);' +
    '  if (c.a < 0.02) discard;' +
    '  vec3 L = normalize(uLocalLight);' +
    '  float proj = dot(vLPos, L);' +
    '  float sh = 1.0;' +
    '  if (proj < 0.0) {' +
    '    vec3 perp = vLPos - L * proj;' +
    '    sh = mix(uAmb + 0.08, 1.0, smoothstep(0.95, 1.04, length(perp)));' +
    '  }' +
    '  gl_FragColor = vec4(c.rgb * sh, c.a);' +
    '}';

  var LINE_VS =
    'precision highp float;' +
    'attribute vec3 aPos; uniform mat4 uMVP; uniform float uPtSize;' +
    'void main(){ gl_Position = uMVP * vec4(aPos, 1.0); gl_PointSize = uPtSize; }';

  var LINE_FS =
    'precision mediump float;' +
    'uniform vec4 uCol; uniform float uIsPt;' +
    'void main(){' +
    '  if (uIsPt > 0.5) {' +
    '    float d = length(gl_PointCoord - vec2(0.5));' +
    '    if (d > 0.5) discard;' +
    '    gl_FragColor = vec4(uCol.rgb, smoothstep(0.5, 0.08, d) * uCol.a);' +
    '  } else { gl_FragColor = uCol; }' +
    '}';

  var GLOW_VS =
    'precision highp float;' +
    'attribute vec2 aQuad; uniform mat4 uMVP; uniform vec3 uRight; uniform vec3 uUp; uniform vec3 uCenter; uniform float uRadius;' +
    'varying vec2 vQ;' +
    'void main(){ vQ = aQuad; gl_Position = uMVP * vec4(uCenter + (uRight*aQuad.x + uUp*aQuad.y)*uRadius, 1.0); }';

  var GLOW_FS =
    'precision mediump float;' +
    'uniform vec4 uCol; uniform float uInner; varying vec2 vQ;' +
    'void main(){' +
    '  float d = length(vQ); if (d > 1.0) discard;' +
    '  float g = pow(clamp((1.0 - d) / max(0.05, 1.0 - uInner), 0.0, 1.0), 2.5);' +
    '  gl_FragColor = vec4(uCol.rgb, g * uCol.a);' +
    '}';


  var PLUME_VS =
    'precision highp float;' +
    'attribute vec3 aPos; attribute vec2 aUv;' +
    'uniform mat4 uMVP;' +
    'varying vec2 vUv;' +
    'void main(){ vUv = aUv; gl_Position = uMVP * vec4(aPos, 1.0); }';

  var PLUME_FS =
    'precision mediump float;' +
    'uniform float uTime;' +
    'varying vec2 vUv;' +
    'float pHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }' +
    'float pNoise(vec2 p){' +
    '  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);' +
    '  return mix(mix(pHash(i), pHash(i+vec2(1.0,0.0)), f.x), mix(pHash(i+vec2(0.0,1.0)), pHash(i+vec2(1.0,1.0)), f.x), f.y);' +
    '}' +
    'void main(){' +
    '  float center = 1.0 - abs(vUv.x * 2.0 - 1.0);' +
    '  float envX = smoothstep(0.0, 0.62, center);' +
    '  float envY = smoothstep(0.0, 0.14, vUv.y) * pow(max(0.0, 1.0 - vUv.y), 1.75);' +
    '  float jets = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(vUv.x * 20.0 + vUv.y * 1.6), 2.2);' +
    '  float mist = pNoise(vec2(vUv.x * 8.5, vUv.y * 5.0 - uTime * 0.72)) * 0.65' +
    '             + pNoise(vec2(vUv.x * 19.0 + 2.3, vUv.y * 12.0 - uTime * 1.35)) * 0.35;' +
    '  float alpha = envX * envY * jets * (0.35 + 0.85 * mist) * 0.52;' +
    '  if (alpha < 0.01) discard;' +
    '  vec3 col = mix(vec3(0.55, 0.86, 1.0), vec3(0.92, 0.98, 1.0), clamp(mist + (1.0 - vUv.y) * 0.4, 0.0, 1.0));' +
    '  gl_FragColor = vec4(col, alpha);' +
    '}';

  function makeProg(gl, vsS, fsS) {
    var vs = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vs, vsS); gl.compileShader(vs);
    var fs = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(fs, fsS); gl.compileShader(fs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS) || !gl.getShaderParameter(fs, gl.COMPILE_STATUS)) return null;
    var p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }

  // Sphere mesh with STRICT CCW outward winding (verified with CULL_FACE BACK!)
  function buildSphereMesh(gl, stacks, slices) {
    var pos = [], norm = [], uv = [], idx = [];
    for (var i = 0; i <= stacks; i++) {
      var v = i / stacks, lat = (0.5 - v) * Math.PI, cp = Math.cos(lat), sp = Math.sin(lat);
      for (var j = 0; j <= slices; j++) {
        var u = j / slices, lon = (u - 0.5) * Math.PI * 2;
        var x = cp * Math.cos(lon), y = sp, z = -cp * Math.sin(lon);
        pos.push(x, y, z); norm.push(x, y, z); uv.push(u, v);
      }
    }
    var stride = slices + 1;
    for (var i2 = 0; i2 < stacks; i2++) {
      for (var j2 = 0; j2 < slices; j2++) {
        var a = i2 * stride + j2, b = a + stride;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    var pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    var nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(norm), gl.STATIC_DRAW);
    var ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { pb: pb, nb: nb, ub: ub, ib: ib, count: idx.length };
  }


  // Authentic irregular 3D Phobos mesh (26.8 x 22.4 x 18.4 km triaxial potato + Stickney & major craters aligned to UV map!)
  function buildPhobosMesh(gl, stacks, slices) {
    var pos = [], uv = [], idx = [];
    // Major craters aligned to equirectangular UV coords (u -> lon=(u-0.5)*2pi, v -> lat=(0.5-v)*pi):
    // [lonDeg, latDeg, radDeg, depth, rimHeight]
    var craters = [
      [-57.6,   0.9, 27.5, 0.175, 0.034], // Giant Stickney Crater
      [-60.5, -11.2,  8.5, 0.048, 0.010], // Limtoc inside Stickney
      [-115.0, 61.0, 16.5, 0.068, 0.014], // Large northern crater
      [-108.0, 38.0, 14.5, 0.056, 0.012], // Mid-northern crater
      [-46.8,  46.8, 13.0, 0.050, 0.011], // Twin upper crater
      [ 93.6, -77.4, 21.0, 0.075, 0.015], // Deep southern Hall Crater
      [130.0,  68.0, 14.0, 0.048, 0.010], // Far-side northern basin
      [ 18.0, -45.0, 12.0, 0.042, 0.009]  // Southern depression
    ];
    var cVecs = [];
    for (var ci = 0; ci < craters.length; ci++) {
      var cr = craters[ci], cl = cr[0]*RAD, cp0 = cr[1]*RAD;
      cVecs.push([Math.cos(cp0)*Math.cos(cl), Math.sin(cp0), -Math.cos(cp0)*Math.sin(cl), cr[2]*RAD, cr[3], cr[4]]);
    }

    for (var i = 0; i <= stacks; i++) {
      var v = i / stacks, lat = (0.5 - v) * Math.PI, cp = Math.cos(lat), sp = Math.sin(lat);
      for (var j = 0; j <= slices; j++) {
        var u = j / slices, lon = (u - 0.5) * Math.PI * 2;
        var ux = cp * Math.cos(lon), uy = sp, uz = -cp * Math.sin(lon);

        // 1. Triaxial potato axes (26.8 x 22.4 x 18.4 km ratio -> 1.13 : 0.96 : 0.79)
        var px = ux * 1.13, py = uy * 0.79, pz = uz * 0.96;

        // 2. Asymmetric asteroid lumpiness (flattened southern flank, Kepler ridge, bulges)
        var lump = 1.0
          + 0.058 * (ux * ux - 0.45 * uy * uy) * (ux > 0 ? 1.15 : 0.82)
          + 0.044 * Math.sin(lon * 2.0 + 0.55) * cp * cp
          + 0.036 * Math.cos(lon * 3.0 - 0.85) * cp * cp * cp
          - 0.048 * Math.max(0, -uy) * (0.6 + 0.4 * Math.cos(lon - 0.9))
          + 0.030 * Math.sin(lat * 3.0 + lon * 1.0) * cp
          + 0.022 * Math.cos(lon * 4.0 + lat * 2.0) * cp * cp;
        px *= lump; py *= lump; pz *= lump;

        // 3. Carve real 3D crater bowls & raised rims (especially Stickney!)
        var radMod = 0.0;
        for (var k = 0; k < cVecs.length; k++) {
          var cv = cVecs[k];
          var dot = clamp(ux*cv[0] + uy*cv[1] + uz*cv[2], -1, 1);
          var ang = Math.acos(dot);
          var r0 = cv[3];
          if (ang < r0 * 1.38) {
            var q = ang / r0;
            if (q < 1.0) {
              // Smooth bowl depression
              var bowl = Math.pow(1.0 - q * q, 1.35);
              radMod -= cv[4] * bowl;
              // Slight raised collar right near rim (q ~ 0.92..1.0)
              var rimIn = Math.exp(-Math.pow((q - 0.96) / 0.16, 2.0));
              radMod += cv[5] * rimIn;
            } else {
              // Outer ejecta rim slope fading cleanly to 0
              var rimOut = Math.exp(-Math.pow((q - 0.96) / 0.22, 2.0));
              radMod += cv[5] * rimOut;
            }
          }
        }
        px += ux * radMod;
        py += uy * radMod;
        pz += uz * radMod;

        pos.push(px, py, pz);
        uv.push(u, v);
      }
    }

    var stride = slices + 1;
    var norm = new Float32Array(pos.length);
    for (var i2 = 0; i2 < stacks; i2++) {
      for (var j2 = 0; j2 < slices; j2++) {
        var a = i2 * stride + j2, b = a + stride, c = a + 1, d = b + 1;
        idx.push(a, b, c, b, d, c);
        // Accumulate smooth face normals for both triangles (a,b,c) and (b,d,c)
        var tris = [[a, b, c], [b, d, c]];
        for (var ti = 0; ti < 2; ti++) {
          var i0 = tris[ti][0]*3, i1 = tris[ti][1]*3, i2v = tris[ti][2]*3;
          var e1x = pos[i1]-pos[i0], e1y = pos[i1+1]-pos[i0+1], e1z = pos[i1+2]-pos[i0+2];
          var e2x = pos[i2v]-pos[i0], e2y = pos[i2v+1]-pos[i0+1], e2z = pos[i2v+2]-pos[i0+2];
          var nx = e1y*e2z - e1z*e2y, ny = e1z*e2x - e1x*e2z, nz = e1x*e2y - e1y*e2x;
          norm[i0]+=nx; norm[i0+1]+=ny; norm[i0+2]+=nz;
          norm[i1]+=nx; norm[i1+1]+=ny; norm[i1+2]+=nz;
          norm[i2v]+=nx; norm[i2v+1]+=ny; norm[i2v+2]+=nz;
        }
      }
    }
    // Weld normals across the longitude wrap seam (j=0 and j=slices) so there is ZERO shading seam!
    for (var row = 0; row <= stacks; row++) {
      var k0 = (row * stride) * 3, k1 = (row * stride + slices) * 3;
      var sx = norm[k0] + norm[k1], sy = norm[k0+1] + norm[k1+1], sz = norm[k0+2] + norm[k1+2];
      norm[k0] = norm[k1] = sx; norm[k0+1] = norm[k1+1] = sy; norm[k0+2] = norm[k1+2] = sz;
    }
    for (var ni = 0; ni < norm.length; ni += 3) {
      var nl = Math.sqrt(norm[ni]*norm[ni] + norm[ni+1]*norm[ni+1] + norm[ni+2]*norm[ni+2]) || 1;
      norm[ni] /= nl; norm[ni+1] /= nl; norm[ni+2] /= nl;
    }

    var pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    var nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferData(gl.ARRAY_BUFFER, norm, gl.STATIC_DRAW);
    var ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { pb: pb, nb: nb, ub: ub, ib: ib, count: idx.length };
  }


  // Authentic fast-spinning triaxial ellipsoid 3D mesh for Haumea (2100 x 1680 x 1074 km -> 1.28 : 1.02 : 0.66)
  function buildHaumeaMesh(gl, stacks, slices) {
    var pos = [], norm = [], uv = [], idx = [];
    var rx = 1.28, ry = 0.66, rz = 1.02;
    for (var i = 0; i <= stacks; i++) {
      var v = i / stacks, lat = (0.5 - v) * Math.PI, cp = Math.cos(lat), sp = Math.sin(lat);
      for (var j = 0; j <= slices; j++) {
        var u = j / slices, lon = (u - 0.5) * Math.PI * 2;
        var ux = cp * Math.cos(lon), uy = sp, uz = -cp * Math.sin(lon);
        var px = ux * rx, py = uy * ry, pz = uz * rz;
        // Exact analytical ellipsoid normal: grad((x/rx)^2 + (y/ry)^2 + (z/rz)^2) ~ (ux/rx, uy/ry, uz/rz)
        var nx = ux / rx, ny = uy / ry, nz = uz / rz;
        var nl = Math.sqrt(nx*nx + ny*ny + nz*nz) || 1;
        pos.push(px, py, pz); norm.push(nx/nl, ny/nl, nz/nl); uv.push(u, v);
      }
    }
    var stride = slices + 1;
    for (var i2 = 0; i2 < stacks; i2++) {
      for (var j2 = 0; j2 < slices; j2++) {
        var a = i2 * stride + j2, b = a + stride;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    var pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    var nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(norm), gl.STATIC_DRAW);
    var ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { pb: pb, nb: nb, ub: ub, ib: ib, count: idx.length };
  }

  function buildRingMesh(gl, inR, outR, segs) {
    var pos = [], uv = [], idx = [];
    for (var i = 0; i <= segs; i++) {
      var a = (i / segs) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      pos.push(ca * inR, 0, sa * inR); uv.push(0, 0.5);
      pos.push(ca * outR, 0, sa * outR); uv.push(1, 0.5);
      if (i < segs) { var k = i * 2; idx.push(k, k+1, k+2, k+1, k+3, k+2); }
    }
    var pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    var ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { pb: pb, ub: ub, ib: ib, count: idx.length };
  }

  function buildCircleLine(gl, segs) {
    var pos = [];
    for (var i = 0; i < segs; i++) { var a = (i/segs)*Math.PI*2; pos.push(Math.cos(a), 0, Math.sin(a)); }
    var pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    return { pb: pb, count: segs };
  }

  function buildQuad(gl) {
    var pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    return pb;
  }


  // 3 crossed fan planes at Enceladus's south pole (local Y = -0.94 -> -1.78) for volumetric 3D ice geysers
  function buildPlumeMesh(gl) {
    var pos = [], uv = [], idx = [];
    var angles = [0, Math.PI / 3, 2 * Math.PI / 3];
    for (var k = 0; k < angles.length; k++) {
      var ca = Math.cos(angles[k]), sa = Math.sin(angles[k]);
      var base = k * 4;
      var w0 = 0.22, w1 = 0.58, y0 = -0.93, y1 = -1.76;
      pos.push(-w0*ca, y0, -w0*sa,  w0*ca, y0, w0*sa,  -w1*ca, y1, -w1*sa,  w1*ca, y1, w1*sa);
      uv.push(0, 0,  1, 0,  0, 1,  1, 1);
      idx.push(base, base+1, base+2,  base+1, base+3, base+2);
    }
    var pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    var ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { pb: pb, ub: ub, ib: ib, count: idx.length };
  }

  // --- HD MIPMAP + ANISOTROPIC TEXTURE LOADER ---
  var IMG_CACHE = root.__A4_IMG_CACHE = root.__A4_IMG_CACHE || {};
  function loadImageCached(url, cb) {
    var e = IMG_CACHE[url];
    if (e && e.done) { cb(e.img); return; }
    if (e && e.cbs) { e.cbs.push(cb); return; }
    e = IMG_CACHE[url] = { done: false, img: null, cbs: [cb] };
    var img = new Image();
    img.onload = function () { e.done = true; e.img = img; var l = e.cbs; e.cbs = null; for (var i = 0; i < l.length; i++) l[i](img); };
    img.onerror = function () { e.done = true; e.img = null; var l = e.cbs; e.cbs = null; for (var i = 0; i < l.length; i++) l[i](null); };
    img.src = url;
  }

  function getGLTexture(gl, R, url) {
    if (R.texMap[url]) return R.texMap[url];
    var rec = R.texMap[url] = { tex: null, ready: false };
    loadImageCached(url, function (img) {
      if (!img) return;
      try {
        var isRing = url.indexOf('ring') !== -1;
        var src = img;
        var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        // Guarantee Power-Of-Two so WebGL 1.0 ALWAYS builds full trilinear mipmaps + anisotropic filtering!
        if (!isPow2(w) || !isPow2(h)) {
          var pw = nextPow2(Math.min(2048, w)), ph = nextPow2(Math.min(1024, h));
          var c = document.createElement('canvas'); c.width = pw; c.height = ph;
          c.getContext('2d').drawImage(img, 0, 0, pw, ph);
          src = c;
        }
        var t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, isRing ? gl.CLAMP_TO_EDGE : gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.generateMipmap(gl.TEXTURE_2D);
        if (R.anisoExt) {
          gl.texParameterf(gl.TEXTURE_2D, R.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, R.maxAniso || 4));
        }
        rec.tex = t; rec.ready = true;
      } catch (err) {}
    });
    return rec;
  }

  function initGLResources(gl) {
    var pPlanet = makeProg(gl, PLANET_VS, PLANET_FS);
    var pRing = makeProg(gl, RING_VS, RING_FS);
    var pLine = makeProg(gl, LINE_VS, LINE_FS);
    var pGlow = makeProg(gl, GLOW_VS, GLOW_FS);
    var pPlume = makeProg(gl, PLUME_VS, PLUME_FS);
    if (!pPlanet || !pRing || !pLine || !pGlow) return null;

    var anisoExt = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    var maxAniso = anisoExt ? gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 1;

    var stPos = [], beltPos = [], kpPos = [], seed = 918273;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    for (var i = 0; i < 720; i++) {
      var u = rnd()*2 - 1, th = rnd()*Math.PI*2, r = Math.sqrt(1 - u*u);
      stPos.push(r*Math.cos(th)*180, u*180, r*Math.sin(th)*180);
    }
    // Asteroid Belt cleanly tucked between Mars (10.0+0.9=10.9) and Jupiter's outer moon (17.6-3.6=14.0) -> 11.4..13.4!
    for (var bi = 0; bi < 360; bi++) {
      var ba = rnd()*Math.PI*2, br = 11.5 + rnd()*1.9, by = (rnd()-0.5)*0.36;
      beltPos.push(Math.cos(ba)*br, by, Math.sin(ba)*br);
    }
    // Kuiper Belt cleanly outside Neptune's moon (36.6+1.6=38.2) -> 39.8..48.8!
    for (var ki = 0; ki < 280; ki++) {
      var ka = rnd()*Math.PI*2, kr = 39.8 + rnd()*10.6, ky = (rnd()-0.5)*2.0;
      kpPos.push(Math.cos(ka)*kr, ky, Math.sin(ka)*kr);
    }

    function mkBuf(arr) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW); return b; }

    return {
      pPlanet: pPlanet, pRing: pRing, pLine: pLine, pGlow: pGlow, pPlume: pPlume,
      anisoExt: anisoExt, maxAniso: maxAniso,
      sphere: buildSphereMesh(gl, 48, 64),
      phobos: buildPhobosMesh(gl, 56, 80),
      haumea: buildHaumeaMesh(gl, 48, 64),
      ringSat: buildRingMesh(gl, 1.20, 2.32, 108),
      ringUra: buildRingMesh(gl, 1.45, 2.10, 88),
      ringHau: buildRingMesh(gl, 2.02, 2.36, 96),
      circle: buildCircleLine(gl, 192),
      quad: buildQuad(gl),
      plume: buildPlumeMesh(gl),
      stars: { pb: mkBuf(stPos), count: 720 },
      belt: { pb: mkBuf(beltPos), count: 360 },
      kuiper: { pb: mkBuf(kpPos), count: 280 },
      texMap: {}
    };
  }

  function drawGlow(gl, R, vp, right, up, center, radius, col, inner) {
    gl.useProgram(R.pGlow);
    gl.disable(gl.CULL_FACE);
    gl.depthMask(false);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    var aQ = gl.getAttribLocation(R.pGlow, 'aQuad');
    gl.bindBuffer(gl.ARRAY_BUFFER, R.quad);
    gl.enableVertexAttribArray(aQ);
    gl.vertexAttribPointer(aQ, 2, gl.FLOAT, false, 0, 0);
    gl.uniformMatrix4fv(gl.getUniformLocation(R.pGlow, 'uMVP'), false, new Float32Array(vp));
    gl.uniform3fv(gl.getUniformLocation(R.pGlow, 'uRight'), right);
    gl.uniform3fv(gl.getUniformLocation(R.pGlow, 'uUp'), up);
    gl.uniform3fv(gl.getUniformLocation(R.pGlow, 'uCenter'), center);
    gl.uniform1f(gl.getUniformLocation(R.pGlow, 'uRadius'), radius);
    gl.uniform4fv(gl.getUniformLocation(R.pGlow, 'uCol'), col);
    gl.uniform1f(gl.getUniformLocation(R.pGlow, 'uInner'), inner);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.disableVertexAttribArray(aQ);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
  }

  function drawPlanetSphere(gl, R, vp, modelMat, body, lightDirW, camPos, amb, timeSec) {
    var prog = R.pPlanet;
    gl.useProgram(prog);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);

    var mvp = m4Mul(vp, modelMat);
    var TEX_OVR = {
      b_phobos: '_astra4-tex-b_phobos-44.jpg',
      b_callisto: '_astra4-tex-b_callisto-45.jpg',
      b_ganymede: '_astra4-tex-b_ganymede-45.jpg',
      b_europa: '_astra4-tex-b_europa-45.jpg',
      b_io: '_astra4-tex-b_io-45.jpg',
      b_enceladus: '_astra4-tex-b_enceladus-45.jpg',
      b_charon: '_astra4-tex-b_charon-45.jpg',
      b_triton: '_astra4-tex-b_triton-45.jpg',
      b_haumea: '_astra4-tex-b_haumea-46.jpg'
    };
    var texRec = getGLTexture(gl, R, TEX_OVR[body.id] || ('_astra4-tex-' + body.id + '.jpg'));

    var aPos = gl.getAttribLocation(prog, 'aPos');
    var aNorm = gl.getAttribLocation(prog, 'aNorm');
    var aUv = gl.getAttribLocation(prog, 'aUv');
    var mesh = (body.id === 'b_phobos' && R.phobos) ? R.phobos : ((body.id === 'b_haumea' && R.haumea) ? R.haumea : R.sphere);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.pb); gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.nb); gl.enableVertexAttribArray(aNorm); gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.ub); gl.enableVertexAttribArray(aUv); gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.ib);

    gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'uMVP'), false, new Float32Array(mvp));
    gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'uModel'), false, new Float32Array(modelMat));
    gl.uniform3fv(gl.getUniformLocation(prog, 'uLightDir'), lightDirW);
    gl.uniform3fv(gl.getUniformLocation(prog, 'uCamPos'), camPos);
    gl.uniform1f(gl.getUniformLocation(prog, 'uAmb'), amb);
    gl.uniform1f(gl.getUniformLocation(prog, 'uSelfLit'), body.selfLit ? 1.0 : 0.0);
    gl.uniform1f(gl.getUniformLocation(prog, 'uTime'), timeSec || 0.0);
    var fxId = body.selfLit ? 1.0 : (body.id === 'b_earth' ? 2.0 : (body.id === 'b_jupiter' ? 3.0 : (body.id === 'b_io' ? 4.0 : (body.id === 'b_venus' ? 5.0 : (body.id === 'b_enceladus' ? 6.0 : 0.0)))));
    gl.uniform1f(gl.getUniformLocation(prog, 'uEffect'), fxId);
    gl.uniform1f(gl.getUniformLocation(prog, 'uSpec'), body.id === 'b_earth' ? 1.0 : 0.0);
    gl.uniform4fv(gl.getUniformLocation(prog, 'uHalo'), body.halo || [0,0,0,0]);
    gl.uniform3fv(gl.getUniformLocation(prog, 'uFallback'), hexToRgb01(body.col));

    var sLen = Math.sqrt(modelMat[0]*modelMat[0] + modelMat[1]*modelMat[1] + modelMat[2]*modelMat[2]) || 1;
    var locL = [
      (lightDirW[0]*modelMat[0] + lightDirW[1]*modelMat[1] + lightDirW[2]*modelMat[2]) / sLen,
      (lightDirW[0]*modelMat[4] + lightDirW[1]*modelMat[5] + lightDirW[2]*modelMat[6]) / sLen,
      (lightDirW[0]*modelMat[8] + lightDirW[1]*modelMat[9] + lightDirW[2]*modelMat[10]) / sLen
    ];
    gl.uniform1f(gl.getUniformLocation(prog, 'uHasRingSh'), body.id === 'b_saturn' ? 1.0 : 0.0);
    gl.uniform2fv(gl.getUniformLocation(prog, 'uRingBounds'), body.ring ? [body.ring.inR, body.ring.outR] : [0, 0]);
    gl.uniform3fv(gl.getUniformLocation(prog, 'uLocalLight'), locL);

    if (texRec && texRec.ready && texRec.tex) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texRec.tex);
      gl.uniform1i(gl.getUniformLocation(prog, 'uTex'), 0);
      gl.uniform1f(gl.getUniformLocation(prog, 'uHasTex'), 1.0);
    } else {
      gl.uniform1f(gl.getUniformLocation(prog, 'uHasTex'), 0.0);
    }

    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
    gl.disableVertexAttribArray(aPos);
    gl.disableVertexAttribArray(aNorm);
    gl.disableVertexAttribArray(aUv);
    return locL;
  }

  function drawPlanetRingOnly(gl, R, vp, modelMat, body, locL, amb) {
    if (!body.ring) return;
    var rTexRec = getGLTexture(gl, R, body.ring.tex);
    if (!rTexRec || !rTexRec.ready || !rTexRec.tex) return;
    var rMesh = body.id === 'b_saturn' ? R.ringSat : (body.id === 'b_haumea' ? R.ringHau : R.ringUra);
    var rp = R.pRing;
    gl.useProgram(rp);
    gl.disable(gl.CULL_FACE); // double-sided translucent rings!
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    var raP = gl.getAttribLocation(rp, 'aPos'), raU = gl.getAttribLocation(rp, 'aUv');
    gl.bindBuffer(gl.ARRAY_BUFFER, rMesh.pb); gl.enableVertexAttribArray(raP); gl.vertexAttribPointer(raP, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, rMesh.ub); gl.enableVertexAttribArray(raU); gl.vertexAttribPointer(raU, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, rMesh.ib);
    gl.uniformMatrix4fv(gl.getUniformLocation(rp, 'uMVP'), false, new Float32Array(m4Mul(vp, modelMat)));
    gl.uniform3fv(gl.getUniformLocation(rp, 'uLocalLight'), locL);
    gl.uniform1f(gl.getUniformLocation(rp, 'uAmb'), amb);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, rTexRec.tex);
    gl.uniform1i(gl.getUniformLocation(rp, 'uTex'), 0);
    gl.drawElements(gl.TRIANGLES, rMesh.count, gl.UNSIGNED_SHORT, 0);
    gl.disableVertexAttribArray(raP);
    gl.disableVertexAttribArray(raU);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
  }


  function drawEnceladusPlumes(gl, R, vp, modelMat, timeSec) {
    if (!R.pPlume || !R.plume) return;
    var pp = R.pPlume;
    gl.useProgram(pp);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    var aP = gl.getAttribLocation(pp, 'aPos'), aU = gl.getAttribLocation(pp, 'aUv');
    gl.bindBuffer(gl.ARRAY_BUFFER, R.plume.pb); gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, R.plume.ub); gl.enableVertexAttribArray(aU); gl.vertexAttribPointer(aU, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, R.plume.ib);
    gl.uniformMatrix4fv(gl.getUniformLocation(pp, 'uMVP'), false, new Float32Array(m4Mul(vp, modelMat)));
    gl.uniform1f(gl.getUniformLocation(pp, 'uTime'), timeSec || 0.0);
    gl.drawElements(gl.TRIANGLES, R.plume.count, gl.UNSIGNED_SHORT, 0);
    gl.disableVertexAttribArray(aP);
    gl.disableVertexAttribArray(aU);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
  }

  // =========================================================================
  // 1. SINGLE PLANET / MOON 3D WEBGL VIEWER + SURFACE PINPOINT
  // =========================================================================
  var LIGHT_PRESETS = [[[-0.52, 0.28, 0.81], 0.16], [[0.0, 0.05, 1.0], 0.44], [[-0.88, 0.14, 0.45], 0.08]];

  function AstraPlanetGL(el) {
    this.el = el;
    this.bodyId = (el.getAttribute('data-body') || 'b_earth').trim();
    this.body = (typeof A4_BODIES !== 'undefined' && A4_BODIES[this.bodyId]) || { id: this.bodyId, en: this.bodyId, ru: '', r: 6371, tilt: 0, col: '#38BDF8', selfLit: 0 };
    this.mode = (el.getAttribute('data-mode') || 'view').trim();
    this.targetFid = (el.getAttribute('data-feature') || '').trim();
    this.showFeatures = el.getAttribute('data-show-features') === '1' || !!this.targetFid;
    this.hideLabel = el.getAttribute('data-hide-label') === '1';
    this.lightIdx = this.mode === 'pinpoint' ? 1 : (parseInt(el.getAttribute('data-light') || '0', 10) || 0);
    this.showGrid = false;

    this.minDist = this.body.ring ? 3.1 : 2.15;
    this.yaw = 0.35;
    this.pitch = this.body.ring ? 0.36 : 0.15;
    this.dist = this.body.ring ? 4.45 : 3.05;
    if (this.body.id === 'b_uranus') { this.pitch = 0.22; this.yaw = 0.55; }
    if (this.body.id === 'b_phobos') { this.yaw = -0.82; this.pitch = 0.12; this.dist = 3.25; }
    if (this.body.id === 'b_enceladus') { this.pitch = -0.22; this.dist = 3.35; }
    if (this.body.id === 'b_haumea') { this.yaw = 0.45; this.pitch = 0.34; this.dist = 4.65; }
    this.spinAngle = 0;
    var spinPref = !(root.Astra4 && root.Astra4.isAutoRotate && !root.Astra4.isAutoRotate());
    this.autoSpin = spinPref && el.getAttribute('data-spin') !== '0' && this.mode !== 'pinpoint' && !this.targetFid;
    this.tiltRad = (this.mode === 'pinpoint' || this.targetFid) ? 0 : (clamp(this.body.tilt || 0, 0, 180) > 100 ? (180 - this.body.tilt) : (this.body.tilt || 0)) * RAD;
    if (this.body.id === 'b_uranus') this.tiltRad = 97.8 * RAD;
    if (this.body.id === 'b_saturn') this.tiltRad = 26.7 * RAD;

    if (this.mode === 'view' && this.targetFid && A4_SURFACE[this.targetFid]) {
      var tf = A4_SURFACE[this.targetFid];
      this.yaw = tf.ll[0] * RAD; this.pitch = tf.ll[1] * RAD; this.dist = 2.55; this.selectedFid = this.targetFid;
    } else this.selectedFid = null;

    if (this.mode === 'pinpoint') {
      this.yaw = (this.bodyId === 'b_moon') ? (Math.random() - 0.5) * 0.9 : (Math.random() * Math.PI * 2 - Math.PI);
      this.pitch = (Math.random() - 0.5) * 0.5;
      this.pp = { locked: false, gaveUp: false, guessLL: null, distKm: null, distDeg: null, score: null, hints: 0, radarCenter: null, radarDeg: 0 };
    }

    this.pointers = {}; this.vx = 0; this.vy = 0;
    this.destroyed = false; this.rafId = 0; this.anim = null; this.lastT = nowMs();

    this.buildDOM();
    this.initGL();
    this.bindEvents();
    this.resize();
    this.startLoop();
  }

  AstraPlanetGL.prototype.buildDOM = function () {
    var el = this.el; el.innerHTML = ''; el.classList.add('a4-stage');
    if (this.mode === 'pinpoint') el.classList.add('a4-pp-stage');
    var glCv = document.createElement('canvas'); glCv.className = 'a4-gl-cv';
    var hudCv = document.createElement('canvas'); hudCv.className = 'a4-hud-cv';
    el.appendChild(glCv); el.appendChild(hudCv);
    this.glCv = glCv; this.hudCv = hudCv; this.hudCtx = hudCv.getContext('2d');

    var ctrls = document.createElement('div'); ctrls.className = 'a4-ctrls';
    var self = this;
    function mkB(txt, title, fn, act) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'a4-cbtn' + (act ? ' active' : '');
      b.title = title; b.innerHTML = txt;
      b.addEventListener('click', function (e) { e.stopPropagation(); fn(b); });
      ctrls.appendChild(b); return b;
    }
    mkB('+', T('tt_zoom_in','Zoom in'), function () { self.flyTo(self.yaw, self.pitch, clamp(self.dist * 0.80, self.minDist, 7.8), 240); });
    mkB('&minus;', T('tt_zoom_out','Zoom out'), function () { self.flyTo(self.yaw, self.pitch, clamp(self.dist / 0.80, self.minDist, 7.8), 240); });
    if (!this.body.selfLit) mkB('&#9680;', T('tt_sun_phase','Sun phase'), function () { self.lightIdx = (self.lightIdx + 1) % LIGHT_PRESETS.length; });
    mkB('#', T('tt_coord_grid','Coordinate grid'), function (b) { self.showGrid = !self.showGrid; b.classList.toggle('active', self.showGrid); });
    if (this.mode !== 'pinpoint') {
      this.btnSpin = mkB('&#8635;', T('tt_auto_spin','Auto-spin'), function (b) { self.autoSpin = !self.autoSpin; b.classList.toggle('active', self.autoSpin); }, this.autoSpin);
    }
    el.appendChild(ctrls);

    var tip = document.createElement('div'); tip.className = 'a4-tip'; tip.style.display = 'none';
    el.appendChild(tip); this.tipEl = tip;
  };

  AstraPlanetGL.prototype.initGL = function () {
    var gl = null;
    try { gl = this.glCv.getContext('webgl', { antialias: true, alpha: false }) || this.glCv.getContext('experimental-webgl', { antialias: true, alpha: false }); } catch (e) {}
    this.gl = gl;
    if (gl) {
      this.R = initGLResources(gl);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
      gl.clearColor(0.024, 0.036, 0.072, 1.0);
    }
  };

  AstraPlanetGL.prototype.resize = function () {
    var rect = this.el.getBoundingClientRect();
    var w = Math.max(240, Math.round(rect.width || 360)), h = Math.max(260, Math.round(rect.height || 360));
    var dpr = Math.min(2, root.devicePixelRatio || 1);
    this.w = w; this.h = h; this.dpr = dpr;
    this.glCv.width = Math.round(w*dpr); this.glCv.height = Math.round(h*dpr);
    this.hudCv.width = Math.round(w*dpr); this.hudCv.height = Math.round(h*dpr);
    if (this.gl) this.gl.viewport(0, 0, this.glCv.width, this.glCv.height);
  };

  AstraPlanetGL.prototype.flyTo = function (tY, tP, tD, dur) {
    this.anim = {
      sY: this.yaw, dY: ((tY - this.yaw + Math.PI*3) % (Math.PI*2)) - Math.PI,
      sP: this.pitch, dP: clamp(tP, -1.45, 1.45) - this.pitch,
      sD: this.dist, dD: clamp(tD, this.minDist, 7.8) - this.dist, t0: nowMs(), dur: dur || 420
    };
    this.vx = this.vy = 0;
  };

  AstraPlanetGL.prototype.focusFeature = function (fid) {
    if (!A4_SURFACE[fid]) return;
    var f = A4_SURFACE[fid];
    this.autoSpin = false; if (this.btnSpin) this.btnSpin.classList.remove('active');
    this.spinAngle = 0; this.selectedFid = fid; this.showTip(f);
    this.flyTo(f.ll[0]*RAD, f.ll[1]*RAD, 2.4, 460);
  };

  AstraPlanetGL.prototype.showTip = function (f) {
    if (!this.tipEl) return;
    if (!f) { this.tipEl.style.display = 'none'; return; }
    var ru = !document.body.classList.contains('a4-hide-ru') && !(this.el && this.el.closest && this.el.closest('.a4-ru-off'));
    this.tipEl.innerHTML = '<div class="a4-tip-en">' + escHtml(f.en) + '</div>' +
      (ru && f.ru ? '<div class="a4-tip-ru">' + escHtml(f.ru) + '</div>' : '') +
      '<div class="a4-tip-k">' + escHtml(f.kind) + '</div>';
    this.tipEl.style.display = 'block';
  };

  AstraPlanetGL.prototype.renderFrame = function () {
    if (this.destroyed || !this.w) return;
    var t = nowMs(), dt = Math.min(50, t - this.lastT); this.lastT = t;
    if (this.anim) {
      var p = clamp((t - this.anim.t0) / this.anim.dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      this.yaw = this.anim.sY + this.anim.dY*e; this.pitch = this.anim.sP + this.anim.dP*e; this.dist = this.anim.sD + this.anim.dD*e;
      if (p >= 1) this.anim = null;
    } else if (!Object.keys(this.pointers).length) {
      if (Math.abs(this.vx) > 1e-4 || Math.abs(this.vy) > 1e-4) {
        this.yaw += this.vx * dt; this.pitch = clamp(this.pitch + this.vy * dt, -1.45, 1.45);
        var dc = Math.pow(0.92, dt/16); this.vx *= dc; this.vy *= dc;
      } else if (this.autoSpin) this.spinAngle += dt * (this.body.id === 'b_haumea' ? 0.00105 : 0.00026);
    }

    var cp = Math.cos(this.pitch), sp = Math.sin(this.pitch), cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    var eye = [this.dist*cp*cy, this.dist*sp, -this.dist*cp*sy];
    var proj = m4Persp(40*RAD, this.w/this.h, Math.max(0.06, this.dist * 0.04), 300);
    var view = m4LookAt(eye, [0,0,0], [0,1,0]);
    var vp = m4Mul(proj, view);
    var model = m4Mul(m4RotZ(-this.tiltRad), m4RotY(this.spinAngle));
    var cam = { eye: eye, view: view, vp: vp, model: model };
    this.lastCam = cam;

    var gl = this.gl, R = this.R;
    if (gl && R) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      // Background stars
      gl.useProgram(R.pLine); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      var aP = gl.getAttribLocation(R.pLine, 'aPos');
      gl.bindBuffer(gl.ARRAY_BUFFER, R.stars.pb); gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(gl.getUniformLocation(R.pLine, 'uMVP'), false, new Float32Array(vp));
      gl.uniform1f(gl.getUniformLocation(R.pLine, 'uPtSize'), 1.7 * this.dpr);
      gl.uniform1f(gl.getUniformLocation(R.pLine, 'uIsPt'), 1.0);
      gl.uniform4fv(gl.getUniformLocation(R.pLine, 'uCol'), [0.85, 0.90, 1.0, 0.50]);
      gl.drawArrays(gl.POINTS, 0, R.stars.count);
      gl.disableVertexAttribArray(aP); gl.disable(gl.BLEND); gl.depthMask(true);

      var right = [view[0], view[4], view[8]], up = [view[1], view[5], view[9]];
      if (this.body.halo) {
        var h = this.body.halo;
        var sunPulse = this.body.selfLit ? (1.0 + 0.032 * Math.sin(t * 0.0022) + 0.018 * Math.cos(t * 0.0051)) : 1.0;
        drawGlow(gl, R, vp, right, up, [0,0,0], (this.body.selfLit ? 1.54 : 1.16) * sunPulse, [h[0], h[1], h[2], this.body.selfLit ? (0.86 + 0.08 * Math.sin(t * 0.0031)) : h[3]*0.6], 0.54);
      }

      var lp = LIGHT_PRESETS[this.lightIdx] || LIGHT_PRESETS[0];
      var fwd = v3Norm([-eye[0], -eye[1], -eye[2]]);
      var lW = v3Norm([right[0]*lp[0][0]+up[0]*lp[0][1]-fwd[0]*lp[0][2], right[1]*lp[0][0]+up[1]*lp[0][1]-fwd[1]*lp[0][2], right[2]*lp[0][0]+up[2]*lp[0][1]-fwd[2]*lp[0][2]]);
      var locL = drawPlanetSphere(gl, R, vp, model, this.body, lW, eye, lp[1], t * 0.001);
      if (this.body.ring) drawPlanetRingOnly(gl, R, vp, model, this.body, locL, lp[1]);
      if (this.body.id === 'b_enceladus') drawEnceladusPlumes(gl, R, vp, model, t * 0.001);
    }
    this.paintHUD(cam);
  };

  AstraPlanetGL.prototype.projectLocal = function (pt3, cam) {
    var wp = [cam.model[0]*pt3[0]+cam.model[4]*pt3[1]+cam.model[8]*pt3[2], cam.model[1]*pt3[0]+cam.model[5]*pt3[1]+cam.model[9]*pt3[2], cam.model[2]*pt3[0]+cam.model[6]*pt3[1]+cam.model[10]*pt3[2]];
    if (wp[0]*(cam.eye[0]-wp[0]) + wp[1]*(cam.eye[1]-wp[1]) + wp[2]*(cam.eye[2]-wp[2]) <= 0.06) return null;
    var ndc = m4TransformPt(cam.vp, wp); if (!ndc) return null;
    return [(ndc[0]*0.5+0.5)*this.w, (0.5-ndc[1]*0.5)*this.h];
  };

  AstraPlanetGL.prototype.paintHUD = function (cam) {
    var ctx = this.hudCtx, dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, this.w, this.h);
    if (!this.gl) {
      var cx2 = this.w * 0.5, cy2 = this.h * 0.5, r2 = Math.min(this.w, this.h) * 0.34;
      ctx.fillStyle = '#070b14'; ctx.fillRect(0, 0, this.w, this.h);
      var g2 = ctx.createRadialGradient(cx2 - r2*0.32, cy2 - r2*0.28, r2*0.08, cx2, cy2, r2);
      g2.addColorStop(0, '#ffffff'); g2.addColorStop(0.22, (this.body && this.body.col) || '#60a5fa'); g2.addColorStop(1, '#090e1c');
      ctx.beginPath(); ctx.arc(cx2, cy2, r2, 0, Math.PI * 2); ctx.fillStyle = g2; ctx.fill();
      if (this.body && this.body.ring) {
        ctx.save(); ctx.translate(cx2, cy2); ctx.rotate(-0.26); ctx.scale(1, 0.32);
        ctx.beginPath(); ctx.arc(0, 0, r2 * 1.65, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(226,210,175,0.55)'; ctx.lineWidth = r2 * 0.24; ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = 'rgba(148,163,184,0.75)'; ctx.font = '600 10px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(T('fallback_2d', '2D Fallback (WebGL unavailable)'), 10, this.h - 10);
    }
    if (this.showGrid) {
      ctx.lineWidth = 0.75; var latG, lonG, p, st;
      for (latG = -60; latG <= 60; latG += 30) {
        ctx.strokeStyle = latG === 0 ? 'rgba(56,189,248,0.42)' : 'rgba(148,163,184,0.18)';
        ctx.beginPath(); st = false;
        for (lonG = -180; lonG <= 180; lonG += 6) { p = this.projectLocal(llToLocal3D(lonG, latG), cam); if (p) { if (!st) { ctx.moveTo(p[0],p[1]); st=true; } else ctx.lineTo(p[0],p[1]); } else st=false; }
        ctx.stroke();
      }
      for (lonG = -150; lonG <= 180; lonG += 30) {
        ctx.strokeStyle = lonG === 0 ? 'rgba(56,189,248,0.36)' : 'rgba(148,163,184,0.16)';
        ctx.beginPath(); st = false;
        for (latG = -84; latG <= 84; latG += 6) { p = this.projectLocal(llToLocal3D(lonG, latG), cam); if (p) { if (!st) { ctx.moveTo(p[0],p[1]); st=true; } else ctx.lineTo(p[0],p[1]); } else st=false; }
        ctx.stroke();
      }
    }
    if (this.mode === 'pinpoint' && this.pp) {
      var pp = this.pp;
      if (pp.radarCenter && pp.radarDeg > 0) {
        ctx.save(); ctx.strokeStyle = 'rgba(56,189,248,0.85)'; ctx.lineWidth = 2;
        if (ctx.setLineDash) ctx.setLineDash([5, 4]);
        ctx.beginPath(); var s0 = false;
        for (var ri = 0; ri <= 48; ri++) {
          var rp = moveOnSphere(pp.radarCenter, (ri/48)*Math.PI*2, pp.radarDeg), sp = this.projectLocal(llToLocal3D(rp[0], rp[1]), cam);
          if (sp) { if (!s0) { ctx.moveTo(sp[0],sp[1]); s0=true; } else ctx.lineTo(sp[0],sp[1]); } else s0=false;
        }
        ctx.stroke(); ctx.restore();
      }
      if (pp.guessLL) this.drawHudPin(ctx, pp.guessLL, cam, '#F59E0B', 'Your Pin', true);
      if (pp.locked && this.targetFid && A4_SURFACE[this.targetFid]) {
        var tf = A4_SURFACE[this.targetFid];
        this.drawHudPin(ctx, tf.ll, cam, pp.gaveUp ? '#F43F5E' : '#22C55E', tf.en, true);
      }
    } else if (this.showFeatures && A4_SURF_BY_BODY[this.bodyId]) {
      var fids = A4_SURF_BY_BODY[this.bodyId]; this.visPins = [];
      for (var i = 0; i < fids.length; i++) {
        var f = A4_SURFACE[fids[i]], pt = this.projectLocal(llToLocal3D(f.ll[0], f.ll[1]), cam);
        if (pt) {
          var isSel = (fids[i] === this.selectedFid);
          this.visPins.push({ fid: fids[i], feat: f, x: pt[0], y: pt[1] });
          this.drawHudPin(ctx, f.ll, cam, isSel ? '#38BDF8' : '#E2E8F0', (isSel && !this.hideLabel) ? f.en : '', isSel);
        }
      }
    }
  };

  AstraPlanetGL.prototype.drawHudPin = function (ctx, ll, cam, col, label, hi) {
    var pt = this.projectLocal(llToLocal3D(ll[0], ll[1]), cam); if (!pt) return;
    ctx.save();
    if (hi) { ctx.beginPath(); ctx.arc(pt[0], pt[1], 11, 0, Math.PI*2); ctx.fillStyle = col; ctx.globalAlpha = 0.28; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.beginPath(); ctx.arc(pt[0], pt[1], hi ? 5 : 3.5, 0, Math.PI*2); ctx.fillStyle = col; ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = '#050812'; ctx.stroke();
    if (label) {
      ctx.font = '600 11px system-ui, -apple-system, sans-serif';
      var tw = ctx.measureText(label).width;
      var bx = clamp(pt[0]+10, 8, this.w-tw-18), by = clamp(pt[1]-11, 8, this.h-26);
      ctx.fillStyle = 'rgba(7,12,24,0.88)'; ctx.strokeStyle = col; ctx.lineWidth = 1;
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(bx, by, tw+12, 20, 6); else ctx.rect(bx, by, tw+12, 20);
      ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F8FAFC'; ctx.fillText(label, bx+6, by+14);
    }
    ctx.restore();
  };

  AstraPlanetGL.prototype.screenRayHitSphere = function (clientX, clientY) {
    if (!this.lastCam) return null;
    var rect = this.hudCv.getBoundingClientRect();
    var nx = ((clientX - rect.left)/rect.width)*2 - 1, ny = 1 - ((clientY - rect.top)/rect.height)*2;
    var tanH = Math.tan(20*RAD), asp = this.w/this.h, cam = this.lastCam;
    var right = [cam.view[0],cam.view[4],cam.view[8]], up = [cam.view[1],cam.view[5],cam.view[9]], fwd = v3Norm([-cam.eye[0],-cam.eye[1],-cam.eye[2]]);
    var rd = v3Norm([fwd[0]+right[0]*nx*tanH*asp+up[0]*ny*tanH, fwd[1]+right[1]*nx*tanH*asp+up[1]*ny*tanH, fwd[2]+right[2]*nx*tanH*asp+up[2]*ny*tanH]);
    var o = cam.eye, b = o[0]*rd[0]+o[1]*rd[1]+o[2]*rd[2], c = o[0]*o[0]+o[1]*o[1]+o[2]*o[2] - 1.0, disc = b*b - c;
    if (disc < 0) return null;
    var t = -b - Math.sqrt(disc); if (t < 0) return null;
    return local3DToLL([o[0]+rd[0]*t, o[1]+rd[1]*t, o[2]+rd[2]*t]);
  };

  AstraPlanetGL.prototype.pinpointTap = function (cx, cy) {
    if (this.mode !== 'pinpoint' || !this.pp || this.pp.locked) return;
    var target = A4_SURFACE[this.targetFid]; if (!target) return;
    var ll = this.screenRayHitSphere(cx, cy); if (!ll) return;
    var rawDeg = sphereAngleDeg(ll, target.ll), effDeg = Math.max(0, rawDeg - (target.rDeg||4)*0.65);
    var km = Math.round(effDeg*RAD*(this.body.r||1737.4));
    var score = effDeg <= 1.5 ? 1000 : Math.max(0, Math.round(1000*Math.exp(-effDeg/26)));
    var tier = effDeg <= 3 ? T('pp_bullseye','Bullseye!') : (effDeg <= 12 ? T('pp_great','Great Shot!') : (effDeg <= 28 ? T('pp_close','Close!') : T('pp_miss','Keep Looking')));
    var col = effDeg <= 3 ? '#22C55E' : (effDeg <= 14 ? '#38BDF8' : (effDeg <= 32 ? '#F59E0B' : '#F43F5E'));
    this.pp.locked = true; this.pp.guessLL = ll; this.pp.distDeg = Math.round(rawDeg*10)/10;
    this.pp.distKm = km; this.pp.score = score; this.pp.tier = tier; this.pp.dir = compassDir(ll, target.ll);
    this.pp.color = col; this.pp.radarCenter = null; this.selectedFid = this.targetFid;
    this.flyTo(target.ll[0]*RAD, target.ll[1]*RAD, 2.5, 480); this.showTip(target);
    try { this.el.dispatchEvent(new CustomEvent('astra-pinpoint-update', { detail: this.pp, bubbles: true })); } catch (e) {}
  };
  AstraPlanetGL.prototype.pinpointHint = function () {
    if (this.mode !== 'pinpoint' || !this.pp || this.pp.locked || this.pp.hints >= 2) return;
    var target = A4_SURFACE[this.targetFid]; if (!target) return;
    this.pp.hints += 1; var rad = this.pp.hints === 1 ? 26 : 13;
    var rc = moveOnSphere(target.ll, Math.random()*Math.PI*2, rad*0.42);
    this.pp.radarCenter = rc; this.pp.radarDeg = rad;
    this.flyTo(rc[0]*RAD, rc[1]*RAD, 2.9, 420);
    try { this.el.dispatchEvent(new CustomEvent('astra-pinpoint-update', { detail: this.pp, bubbles: true })); } catch (e) {}
  };
  AstraPlanetGL.prototype.pinpointGiveUp = function () {
    if (this.mode !== 'pinpoint' || !this.pp || this.pp.locked) return;
    var target = A4_SURFACE[this.targetFid]; if (!target) return;
    this.pp.locked = true; this.pp.gaveUp = true; this.pp.score = 0; this.pp.tier = T('pp_revealed', 'Revealed');
    this.pp.color = '#F43F5E'; this.pp.radarCenter = null; this.selectedFid = this.targetFid;
    this.flyTo(target.ll[0]*RAD, target.ll[1]*RAD, 2.5, 460); this.showTip(target);
    try { this.el.dispatchEvent(new CustomEvent('astra-pinpoint-update', { detail: this.pp, bubbles: true })); } catch (e) {}
  };

  AstraPlanetGL.prototype.bindEvents = function () {
    var cv = this.hudCv, self = this;
    var downX = 0, downY = 0, lastX = 0, lastY = 0, lastT = 0, moved = false, pDist0 = 0, dist0 = 3;
    function pinchD() { var ks = Object.keys(self.pointers); if (ks.length < 2) return 0; var a = self.pointers[ks[0]], b = self.pointers[ks[1]]; return Math.hypot(a.x-b.x, a.y-b.y); }
    cv.addEventListener('pointerdown', function (e) {
      if (e.button && e.button !== 0) return;
      self.anim = null; self.vx = self.vy = 0; self.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (er) {} }
      var n = Object.keys(self.pointers).length;
      if (n === 1) { downX = lastX = e.clientX; downY = lastY = e.clientY; lastT = nowMs(); moved = false; }
      else if (n === 2) { pDist0 = pinchD(); dist0 = self.dist; moved = true; }
    });
    cv.addEventListener('pointermove', function (e) {
      if (!self.pointers[e.pointerId]) return;
      self.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ks = Object.keys(self.pointers);
      if (ks.length === 2 && pDist0 > 10) { self.dist = clamp(dist0*(pDist0/pinchD()), self.minDist, 7.8); return; }
      if (ks.length === 1) {
        var dx = e.clientX - lastX, dy = e.clientY - lastY;
        if (!moved && (Math.abs(e.clientX-downX)>5 || Math.abs(e.clientY-downY)>5)) {
          moved = true; if (self.autoSpin) { self.autoSpin = false; if (self.btnSpin) self.btnSpin.classList.remove('active'); }
        }
        if (moved) {
          var s = 0.0062 * (self.dist / 3.0), dY = -dx*s, dP = dy*s;
          self.yaw += dY; self.pitch = clamp(self.pitch + dP, -1.45, 1.45);
          var t = nowMs(), dt = Math.max(8, t - lastT); self.vx = dY/dt; self.vy = dP/dt;
          lastX = e.clientX; lastY = e.clientY; lastT = t;
        }
      }
    });
    function onUp(e) {
      if (!self.pointers[e.pointerId]) return; delete self.pointers[e.pointerId];
      if (Object.keys(self.pointers).length > 0) return;
      if (!moved) {
        if (self.mode === 'pinpoint') { self.pinpointTap(e.clientX, e.clientY); return; }
        if (!self.hideLabel && self.visPins) {
          var rect = cv.getBoundingClientRect(), x = e.clientX-rect.left, y = e.clientY-rect.top;
          for (var i = 0; i < self.visPins.length; i++) {
            var vp = self.visPins[i];
            if (Math.hypot(vp.x-x, vp.y-y) < 22) { self.selectedFid = vp.fid; self.showTip(vp.feat); return; }
          }
        }
        self.showTip(null);
      }
    }
    cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp);
    cv.addEventListener('wheel', function (e) {
      e.preventDefault(); self.anim = null;
      self.dist = clamp(self.dist * (e.deltaY < 0 ? 0.88 : 1.14), self.minDist, 7.8);
    }, { passive: false });
  };

  AstraPlanetGL.prototype.startLoop = function () {
    var self = this;
    function loop() { if (self.destroyed) return; self.renderFrame(); self.rafId = root.requestAnimationFrame(loop); }
    this.rafId = root.requestAnimationFrame(loop);
  };
  AstraPlanetGL.prototype.destroy = function () { this.destroyed = true; if (this.rafId) root.cancelAnimationFrame(this.rafId); };

  // =========================================================================
  // 2. FULL 3D SOLAR SYSTEM ORRERY (ZERO-COLLISION, ZERO-CLIP, 2-PASS OPAQUE+RING)
  // =========================================================================
  function AstraOrreryGL(el) {
    this.el = el;
    this.mode = (el.getAttribute('data-mode') || 'explore').trim();
    this.targetId = (el.getAttribute('data-target') || '').trim();
    this.showLabels = (this.mode === 'explore');

    this.focusId = 'b_sun';
    this.expandedHostId = null;
    this.selectedId = null;
    this.camCenter = [0, 0, 0];
    this.yaw = 0.62;
    this.pitch = 0.56;
    this.dist = 48.5;
    this.simTime = 0;
    this.speedMode = 1;
    this.locked = false;
    this.anim = null;
    this.pointers = {}; this.vx = 0; this.vy = 0;
    this.destroyed = false; this.lastT = nowMs();

    if (this.mode === 'explore' && this.targetId && A4_BODIES[this.targetId]) {
      var tb = A4_BODIES[this.targetId];
      if (tb.orr.p && tb.orr.p !== 'b_sun') { this.expandedHostId = tb.orr.p; this.focusId = this.targetId; this.dist = 1.8; this.pitch = 0.34; }
      else if (this.targetId !== 'b_sun') { this.focusId = this.targetId; if (A4_CHILDREN[this.targetId]) this.expandedHostId = this.targetId; this.dist = A4_CHILDREN[this.targetId] ? 6.2 : 3.2; this.pitch = 0.38; }
    }

    this.buildDOM();
    this.initGL();
    this.bindEvents();
    this.resize();
    this.updateWorldPositions(0);
    if (this.focusId !== 'b_sun' && this.worldPos[this.focusId]) {
      var fp = this.worldPos[this.focusId]; this.camCenter = [fp[0], fp[1], fp[2]];
    }
    this.updateCrumbs();
    this.startLoop();
  }

  // Dynamic safe minimum distance per focused body -> NEVER clips into any planet or ring!
  AstraOrreryGL.prototype.safeMinDist = function () {
    var b = A4_BODIES[this.focusId];
    if (!b || !this.worldRad || !this.worldRad[this.focusId]) return 3.6;
    var r = this.worldRad[this.focusId];
    var ringMul = b.ring ? b.ring.outR : 1.0;
    return Math.max(r * 2.55, r * ringMul * 1.48);
  };

  AstraOrreryGL.prototype.buildDOM = function () {
    var el = this.el; el.innerHTML = ''; el.classList.add('a4-stage', 'a4-orr-stage');
    var glCv = document.createElement('canvas'); glCv.className = 'a4-gl-cv';
    var hudCv = document.createElement('canvas'); hudCv.className = 'a4-hud-cv';
    el.appendChild(glCv); el.appendChild(hudCv);
    this.glCv = glCv; this.hudCv = hudCv; this.hudCtx = hudCv.getContext('2d');

    var crumbs = document.createElement('div'); crumbs.className = 'a4-crumbs';
    el.appendChild(crumbs); this.crumbsEl = crumbs;

    var ctrls = document.createElement('div'); ctrls.className = 'a4-ctrls';
    var self = this;
    function mkB(txt, title, fn, act) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'a4-cbtn' + (act ? ' active' : '');
      b.title = title; b.innerHTML = txt;
      b.addEventListener('click', function (e) { e.stopPropagation(); fn(b); });
      ctrls.appendChild(b); return b;
    }
    mkB('+', T('tt_zoom_in','Zoom in'), function () { self.flyCam(self.yaw, self.pitch, clamp(self.dist * 0.72, self.safeMinDist(), 105), 260); });
    mkB('&minus;', T('tt_zoom_out','Zoom out'), function () {
      var nd = clamp(self.dist / 0.72, self.safeMinDist(), 105);
      if (self.focusId !== 'b_sun' && nd > 16.0) self.zoomToSystem();
      else self.flyCam(self.yaw, self.pitch, nd, 260);
    });
    mkB('1&times;', T('tt_orbit_speed','Orbit speed'), function (b) {
      self.speedMode = (self.speedMode + 1) % 3;
      b.innerHTML = self.speedMode === 0 ? '&#9646;&#9646;' : (self.speedMode === 1 ? '1&times;' : '4&times;');
    });
    if (this.mode === 'explore') mkB('Aa', T('tt_labels','Labels'), function (b) { self.showLabels = !self.showLabels; b.classList.toggle('active', self.showLabels); }, true);
    mkB('&#10226;', T('tt_whole_sys','Whole Solar System'), function () { self.zoomToSystem(); });
    el.appendChild(ctrls);

    var bar = document.createElement('div'); bar.className = 'a4-orr-bar'; bar.style.display = 'none';
    el.appendChild(bar); this.barEl = bar;

    // Top-right Search / Quick-Jump Dropdown Navigator (explore mode & unlocked post-quiz)
    var nav = document.createElement('div'); nav.className = 'a4-orr-nav';
    nav.innerHTML =
      '<button type="button" class="a4-orr-nav-btn" title="' + escHtml(T('tt_search_jump','Search & jump to any planet or moon')) + '">' +
        '<svg class="a4-orr-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
        '<span>' + escHtml(T('orr_worlds_btn','Worlds')) + '</span><span class="a4-orr-caret">&#9662;</span>' +
      '</button>' +
      '<div class="a4-orr-drop" style="display:none">' +
        '<div class="a4-orr-sbox">' +
          '<input type="text" class="a4-orr-search" placeholder="' + escHtml(T('orr_search_ph','Search worlds...')) + '" autocomplete="off" spellcheck="false">' +
        '</div>' +
        '<div class="a4-orr-list"></div>' +
      '</div>';
    el.appendChild(nav);
    this.navEl = nav;
    this.navBtn = nav.querySelector('.a4-orr-nav-btn');
    this.navDrop = nav.querySelector('.a4-orr-drop');
    this.navInput = nav.querySelector('.a4-orr-search');
    this.navList = nav.querySelector('.a4-orr-list');
    this.navOpen = false;

    // Prevent stage drag/zoom or Anki keyboard shortcuts while interacting with search dropdown
    var stopEvs = ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'touchstart', 'touchmove', 'click'];
    for (var si = 0; si < stopEvs.length; si++) {
      nav.addEventListener(stopEvs[si], function (e) { e.stopPropagation(); });
    }
    this.navBtn.addEventListener('click', function () {
      if (root.Astra4 && root.Astra4.playSfx) root.Astra4.playSfx('tap');
      self.toggleNav(!self.navOpen);
    });
    this.navInput.addEventListener('input', function () { self.renderNavList(this.value); });
    this.navInput.addEventListener('keyup', function (e) { e.stopPropagation(); });
    this.navInput.addEventListener('keypress', function (e) { e.stopPropagation(); });
    this.navInput.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (e.key === 'Escape') { self.toggleNav(false); return; }
      if (e.key === 'Enter') {
        e.preventDefault();
        var first = self.navList.querySelector('.a4-orr-item');
        if (first) first.click();
      }
    });
    this.updateNavVisibility();
  };

  AstraOrreryGL.prototype.updateNavVisibility = function () {
    if (!this.navEl) return;
    var show = (this.mode === 'explore' || this.locked);
    this.navEl.style.display = show ? 'block' : 'none';
    if (!show && this.navOpen) this.toggleNav(false);
  };

  AstraOrreryGL.prototype.toggleNav = function (open) {
    if (!this.navDrop) return;
    this.navOpen = !!open;
    this.navDrop.style.display = this.navOpen ? 'flex' : 'none';
    this.navBtn.classList.toggle('active', this.navOpen);
    if (this.navOpen) {
      this.navInput.value = '';
      this.renderNavList('');
      var inp = this.navInput;
      setTimeout(function () { try { inp.focus(); } catch (e) {} }, 25);
    }
  };

  AstraOrreryGL.prototype.renderNavList = function (query) {
    if (!this.navList || typeof A4_BODIES === 'undefined') return;
    var self = this;
    var q = a4NormSearch(query);
    var ruOn = !document.body.classList.contains('a4-hide-ru') && !(this.el && this.el.closest && this.el.closest('.a4-ru-off'));

    var GROUPS = [
      { key: 'star',   title: T('grp_star', 'Star'),          ids: ['b_sun'] },
      { key: 'planet', title: T('grp_planet', 'Planets'),       ids: ['b_mercury','b_venus','b_earth','b_mars','b_jupiter','b_saturn','b_uranus','b_neptune'] },
      { key: 'dwarf',  title: T('grp_dwarf', 'Dwarf Planets'), ids: ['b_ceres','b_pluto','b_haumea','b_makemake','b_eris'] },
      { key: 'moon',   title: T('grp_moon', 'Moons'),         ids: ['b_moon','b_phobos','b_io','b_europa','b_ganymede','b_callisto','b_titan','b_enceladus','b_triton','b_charon'] }
    ];

    var html = '';
    if (!q) {
      html += '<button type="button" class="a4-orr-item a4-orr-sys' + (this.focusId === 'b_sun' && !this.expandedHostId && this.dist > 15 ? ' is-cur' : '') + '" data-bid="__sys__">' +
        '<span class="a4-orr-dot" style="background:linear-gradient(135deg,#F59E0B,#38BDF8)"></span>' +
        '<span class="a4-orr-nm"><b>' + escHtml(T('whole_sys', 'Whole Solar System')) + '</b>' + (ruOn && typeof A4_LOC !== 'undefined' && A4_LOC && A4_LOC.wholeSys ? ' <small>' + escHtml(A4_LOC.wholeSys) + '</small>' : '') + '</span>' +
      '</button>';
    }

    var hits = 0;
    for (var gi = 0; gi < GROUPS.length; gi++) {
      var g = GROUPS[gi], grpHtml = '';
      for (var ii = 0; ii < g.ids.length; ii++) {
        var bid = g.ids[ii], b = A4_BODIES[bid];
        if (!b) continue;
        var par = (b.orr && b.orr.p && b.orr.p !== 'b_sun' && A4_BODIES[b.orr.p]) ? A4_BODIES[b.orr.p] : null;
        if (q) {
          var hay = a4NormSearch(b.en + ' ' + (b.ru || '') + ' ' + g.title + ' ' + (par ? (par.en + ' ' + par.ru) : ''));
          if (hay.indexOf(q) === -1) continue;
        }
        hits++;
        var isCur = (bid === this.focusId);
        grpHtml +=
          '<button type="button" class="a4-orr-item' + (isCur ? ' is-cur' : '') + '" data-bid="' + bid + '">' +
            '<span class="a4-orr-dot" style="background:' + escHtml(b.col || '#38BDF8') + '"></span>' +
            '<span class="a4-orr-nm"><b>' + escHtml(b.en) + '</b>' + (ruOn && b.ru ? ' <small>' + escHtml(b.ru) + '</small>' : '') + '</span>' +
            (par ? '<span class="a4-orr-par">' + escHtml(par.en) + '</span>' : '') +
          '</button>';
      }
      if (grpHtml) {
        if (!q) html += '<div class="a4-orr-grp">' + g.title + '</div>';
        html += grpHtml;
      }
    }
    if (!hits) html = '<div class="a4-orr-empty">No matching worlds</div>';
    this.navList.innerHTML = html;

    var btns = this.navList.querySelectorAll('.a4-orr-item');
    for (var bi = 0; bi < btns.length; bi++) {
      btns[bi].addEventListener('click', function () {
        var bid = this.getAttribute('data-bid');
        if (root.Astra4 && root.Astra4.playSfx) root.Astra4.playSfx('tap');
        if (bid === '__sys__') self.zoomToSystem();
        else self.focusBody(bid);
        self.toggleNav(false);
      });
    }
  };

  AstraOrreryGL.prototype.initGL = function () {
    var gl = null;
    try { gl = this.glCv.getContext('webgl', { antialias: true, alpha: false }) || this.glCv.getContext('experimental-webgl', { antialias: true, alpha: false }); } catch (e) {}
    this.gl = gl;
    if (gl) {
      this.R = initGLResources(gl);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
      gl.clearColor(0.018, 0.028, 0.060, 1.0);
    }
  };

  AstraOrreryGL.prototype.resize = function () {
    var rect = this.el.getBoundingClientRect();
    var w = Math.max(240, Math.round(rect.width || 360)), h = Math.max(300, Math.round(rect.height || 400));
    var dpr = Math.min(2, root.devicePixelRatio || 1);
    this.w = w; this.h = h; this.dpr = dpr;
    this.glCv.width = Math.round(w*dpr); this.glCv.height = Math.round(h*dpr);
    this.hudCv.width = Math.round(w*dpr); this.hudCv.height = Math.round(h*dpr);
    if (this.gl) this.gl.viewport(0, 0, this.glCv.width, this.glCv.height);
  };

  AstraOrreryGL.prototype.zoomToSystem = function () {
    this.focusId = 'b_sun'; this.expandedHostId = null; this.selectedId = null;
    this.flyCam(this.yaw, 0.56, 48.5, 520); this.updateCrumbs();
    if (!this.locked) this.barEl.style.display = 'none';
  };

  AstraOrreryGL.prototype.focusBody = function (bid) {
    var b = A4_BODIES[bid]; if (!b) return;
    this.focusId = bid;
    var r = (this.worldRad && this.worldRad[bid]) || b.orr.sz;
    if (bid === 'b_sun') { this.expandedHostId = null; this.flyCam(this.yaw, 0.42, 7.2, 460); }
    else if (b.orr.p === 'b_sun') {
      var hasM = (bid !== 'b_sun') && !!(A4_CHILDREN[bid] && A4_CHILDREN[bid].length);
      this.expandedHostId = hasM ? bid : null;
      var td = hasM ? Math.max(4.4, r * 6.8) : Math.max(2.1, r * 5.0);
      if (bid === 'b_saturn') td = 6.6;
      if (bid === 'b_jupiter') td = 7.4;
      this.flyCam(this.yaw, 0.36, td, 520);
    } else {
      this.expandedHostId = b.orr.p;
      this.flyCam(this.yaw, 0.30, Math.max(1.5, r * 5.6), 460);
    }
    this.updateCrumbs();
  };

  AstraOrreryGL.prototype.flyCam = function (tY, tP, tD, dur) {
    var mn = this.safeMinDist();
    this.anim = {
      sY: this.yaw, dY: ((tY - this.yaw + Math.PI*3)%(Math.PI*2)) - Math.PI,
      sP: this.pitch, dP: clamp(tP, -1.40, 1.46) - this.pitch,
      sD: this.dist, dD: clamp(tD, mn, 105) - this.dist, t0: nowMs(), dur: dur || 460
    };
    this.vx = this.vy = 0;
  };

  AstraOrreryGL.prototype.updateCrumbs = function () {
    if (!this.crumbsEl) return;
    var self = this, html = '<button type="button" class="a4-cb" data-to="sys">' + escHtml(T('tab_orrery', 'Solar System')) + '</button>';
    if (this.focusId !== 'b_sun') {
      var b = A4_BODIES[this.focusId], hide = (this.mode === 'find' && !this.locked);
      if (b && b.orr.p && b.orr.p !== 'b_sun') {
        var par = A4_BODIES[b.orr.p];
        html += '<span class="a4-csep">&rsaquo;</span><button type="button" class="a4-cb" data-to="' + par.id + '">' + (hide ? 'Planet System' : escHtml(par.en)) + '</button>';
        html += '<span class="a4-csep">&rsaquo;</span><span class="a4-cnow">' + (hide ? 'Moon' : escHtml(b.en)) + '</span>';
      } else if (b) {
        html += '<span class="a4-csep">&rsaquo;</span><span class="a4-cnow">' + (hide ? (A4_CHILDREN[b.id] ? 'Planet &amp; Moons' : 'Selected World') : escHtml(b.en)) + '</span>';
      }
    }
    this.crumbsEl.innerHTML = html;
    var bs = this.crumbsEl.querySelectorAll('.a4-cb');
    for (var i = 0; i < bs.length; i++) {
      bs[i].addEventListener('click', function (e) { e.stopPropagation(); var to = this.getAttribute('data-to'); if (to === 'sys') self.zoomToSystem(); else self.focusBody(to); });
    }
  };

  AstraOrreryGL.prototype.showFindConfirm = function (bid) {
    if (this.mode !== 'find' || this.locked) return;
    var self = this; this.selectedId = bid;
    var hasM = !!(A4_CHILDREN[bid] && A4_CHILDREN[bid].length);
    this.barEl.innerHTML =
      '<span class="a4-orr-msg">' + (hasM ? T('orr_moons_exp', 'Moons expanded — tap a moon or confirm this planet:') : T('orr_confirm', 'Confirm your choice:')) + '</span>' +
      '<div class="a4-orr-acts"><button type="button" class="a4-btn-go" id="a4-ook">&#10003; ' + escHtml(T('orr_select', 'Select')) + '</button><button type="button" class="a4-btn-dim" id="a4-obk">' + escHtml(T('orr_system', 'System')) + '</button></div>';
    this.barEl.style.display = 'flex';
    this.barEl.querySelector('#a4-ook').addEventListener('click', function (e) { e.stopPropagation(); self.submitFind(bid); });
    this.barEl.querySelector('#a4-obk').addEventListener('click', function (e) { e.stopPropagation(); self.zoomToSystem(); });
  };

  AstraOrreryGL.prototype.submitFind = function (pickedId) {
    if (this.locked) return;
    this.locked = true; this.showLabels = true;
    var ok = (pickedId === this.targetId), picked = A4_BODIES[pickedId], target = A4_BODIES[this.targetId];
    var ru = !document.body.classList.contains('a4-hide-ru') && !(this.el && this.el.closest && this.el.closest('.a4-ru-off'));
    if (ok) {
      this.barEl.innerHTML = '<span class="a4-orr-msg a4-ok">&#10003; ' + escHtml(T('orr_exact', 'Exact match:')) + ' <b>' + escHtml(target.en) + '</b>' + (ru && target.ru ? ' (' + escHtml(target.ru) + ')' : '') + '</span>';
    } else {
      this.barEl.innerHTML = '<span class="a4-orr-msg a4-bad">&#10007; ' + escHtml(T('orr_tapped', 'You tapped')) + ' <b>' + escHtml(picked ? picked.en : '?') + '</b>. ' + escHtml(T('orr_target', 'Target is')) + ' <b>' + escHtml(target.en) + '</b> — ' + escHtml(ru ? target.hookRu : target.hookEn) + '</span>';
      this.focusBody(this.targetId);
    }
    this.barEl.style.display = 'flex'; this.updateCrumbs(); this.updateNavVisibility();
    try { this.el.dispatchEvent(new CustomEvent('astra-orrery-result', { detail: { ok: ok, pickedId: pickedId, targetId: this.targetId }, bubbles: true })); } catch (e) {}
  };

  AstraOrreryGL.prototype.revealTarget = function () {
    if (this.locked || !this.targetId) return;
    this.locked = true; this.showLabels = true; var target = A4_BODIES[this.targetId];
    this.focusBody(this.targetId);
    this.barEl.innerHTML = '<span class="a4-orr-msg">' + escHtml(T('orr_revealed', 'Revealed:')) + ' <b>' + escHtml(target.en) + '</b></span>';
    this.barEl.style.display = 'flex'; this.updateCrumbs(); this.updateNavVisibility();
    try { this.el.dispatchEvent(new CustomEvent('astra-orrery-result', { detail: { ok: false, gaveUp: true, targetId: this.targetId }, bubbles: true })); } catch (e) {}
  };

  AstraOrreryGL.prototype.updateWorldPositions = function (dtSec) {
    var mult = this.speedMode === 0 ? 0 : (this.speedMode === 1 ? 0.14 : 0.65);
    this.simTime += dtSec * mult;
    var pos = { b_sun: [0,0,0] }, rad = { b_sun: A4_BODIES.b_sun.orr.sz }, ids = Object.keys(A4_BODIES);
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i], o = A4_BODIES[id].orr; if (o.p !== 'b_sun') continue;
      var ang = o.ph + this.simTime * o.spd, inc = o.inc * RAD;
      pos[id] = [Math.cos(ang)*o.orb, Math.sin(ang)*o.orb*Math.sin(inc), Math.sin(ang)*o.orb*Math.cos(inc)];
      rad[id] = o.sz;
    }
    for (var j = 0; j < ids.length; j++) {
      var mid = ids[j], mo = A4_BODIES[mid].orr; if (!mo.p || mo.p === 'b_sun') continue;
      var hp = pos[mo.p], hr = rad[mo.p]; if (!hp) continue;
      var ma = mo.ph + this.simTime * mo.spd * 2.1, mi = mo.inc * RAD, d = hr * mo.orb;
      pos[mid] = [hp[0]+Math.cos(ma)*d, hp[1]+Math.sin(ma)*d*Math.sin(mi), hp[2]+Math.sin(ma)*d*Math.cos(mi)];
      rad[mid] = hr * mo.sz;
    }
    this.worldPos = pos; this.worldRad = rad;
  };

  AstraOrreryGL.prototype.renderFrame = function () {
    if (this.destroyed || !this.w) return;
    var t = nowMs(), dt = Math.min(50, t - this.lastT); this.lastT = t;
    this.updateWorldPositions(dt * 0.001);

    if (this.anim) {
      var p = clamp((t - this.anim.t0)/this.anim.dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      this.yaw = this.anim.sY + this.anim.dY*e; this.pitch = this.anim.sP + this.anim.dP*e; this.dist = this.anim.sD + this.anim.dD*e;
      if (p >= 1) this.anim = null;
    } else if (!Object.keys(this.pointers).length && (Math.abs(this.vx)>1e-4 || Math.abs(this.vy)>1e-4)) {
      this.yaw += this.vx*dt; this.pitch = clamp(this.pitch + this.vy*dt, -1.40, 1.46);
      var dc = Math.pow(0.92, dt/16); this.vx *= dc; this.vy *= dc;
    }

    // Clamp dist strictly above safeMinDist() so camera NEVER clips a planet!
    var mn = this.safeMinDist();
    if (this.dist < mn) this.dist = mn;

    var tc = this.worldPos[this.focusId] || [0,0,0], lp = Math.min(1, dt * 0.014);
    this.camCenter[0] += (tc[0]-this.camCenter[0])*lp;
    this.camCenter[1] += (tc[1]-this.camCenter[1])*lp;
    this.camCenter[2] += (tc[2]-this.camCenter[2])*lp;

    var cp = Math.cos(this.pitch), sp = Math.sin(this.pitch), cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    var eye = [this.camCenter[0]+this.dist*cp*cy, this.camCenter[1]+this.dist*sp, this.camCenter[2]-this.dist*cp*sy];
    var near = Math.max(0.05, this.dist * 0.025);
    var proj = m4Persp(44*RAD, this.w/this.h, near, 500);
    var view = m4LookAt(eye, this.camCenter, [0,1,0]);
    var vp = m4Mul(proj, view);
    var right = [view[0],view[4],view[8]], up = [view[1],view[5],view[9]];

    var gl = this.gl, R = this.R;
    if (gl && R) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      // Pass 1: Stars, Belts & Orbit Lines
      gl.useProgram(R.pLine); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      var aP = gl.getAttribLocation(R.pLine, 'aPos');
      gl.enableVertexAttribArray(aP);
      gl.uniform1f(gl.getUniformLocation(R.pLine, 'uIsPt'), 1.0);
      gl.uniformMatrix4fv(gl.getUniformLocation(R.pLine, 'uMVP'), false, new Float32Array(vp));

      gl.bindBuffer(gl.ARRAY_BUFFER, R.stars.pb); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(gl.getUniformLocation(R.pLine, 'uPtSize'), 1.5*this.dpr);
      gl.uniform4fv(gl.getUniformLocation(R.pLine, 'uCol'), [0.85, 0.90, 1.0, 0.42]);
      gl.drawArrays(gl.POINTS, 0, R.stars.count);

      gl.bindBuffer(gl.ARRAY_BUFFER, R.belt.pb); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(gl.getUniformLocation(R.pLine, 'uPtSize'), 1.8*this.dpr);
      gl.uniform4fv(gl.getUniformLocation(R.pLine, 'uCol'), [0.64, 0.68, 0.78, 0.30]);
      gl.drawArrays(gl.POINTS, 0, R.belt.count);

      gl.bindBuffer(gl.ARRAY_BUFFER, R.kuiper.pb); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(gl.getUniformLocation(R.pLine, 'uPtSize'), 1.8*this.dpr);
      gl.uniform4fv(gl.getUniformLocation(R.pLine, 'uCol'), [0.46, 0.65, 0.88, 0.25]);
      gl.drawArrays(gl.POINTS, 0, R.kuiper.count);

      gl.uniform1f(gl.getUniformLocation(R.pLine, 'uIsPt'), 0.0);
      gl.bindBuffer(gl.ARRAY_BUFFER, R.circle.pb); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
      var ids = Object.keys(A4_BODIES);
      for (var oi = 0; oi < ids.length; oi++) {
        var b = A4_BODIES[ids[oi]], o = b.orr;
        if (o.p === 'b_sun') {
          var om = m4Mul(m4RotX(-o.inc*RAD), m4Scale(o.orb, 1, o.orb));
          gl.uniformMatrix4fv(gl.getUniformLocation(R.pLine, 'uMVP'), false, new Float32Array(m4Mul(vp, om)));
          var col = (ids[oi] === this.focusId || ids[oi] === this.expandedHostId)
            ? [0.35, 0.78, 1.0, 0.62] : (o.belt ? [0.55, 0.62, 0.80, 0.14] : [0.52, 0.66, 0.88, 0.22]);
          gl.uniform4fv(gl.getUniformLocation(R.pLine, 'uCol'), col);
          gl.drawArrays(gl.LINE_LOOP, 0, R.circle.count);
        } else if (o.p && o.p === this.expandedHostId) {
          var hp = this.worldPos[o.p], hr = this.worldRad[o.p], mr = hr * o.orb;
          var mm = m4Mul(m4Trans(hp[0], hp[1], hp[2]), m4Mul(m4RotX(-o.inc*RAD), m4Scale(mr, 1, mr)));
          gl.uniformMatrix4fv(gl.getUniformLocation(R.pLine, 'uMVP'), false, new Float32Array(m4Mul(vp, mm)));
          gl.uniform4fv(gl.getUniformLocation(R.pLine, 'uCol'), [0.42, 0.82, 1.0, 0.48]);
          gl.drawArrays(gl.LINE_LOOP, 0, R.circle.count);
        }
      }
      gl.disableVertexAttribArray(aP);
      gl.disable(gl.BLEND);
      gl.depthMask(true);

      // Pass 2: ALL OPAQUE PLANET & MOON SPHERES FIRST (clean depth buffer with CULL_FACE BACK!)
      var activeIds = [];
      for (var bi2 = 0; bi2 < ids.length; bi2++) {
        var bid = ids[bi2], bb = A4_BODIES[bid];
        if (!bb.orr.p || bb.orr.p === 'b_sun' || bb.orr.p === this.expandedHostId) activeIds.push(bid);
      }

      var ringQueue = [], plumeQueue = [];
      this.screenHits = [];
      for (var ai = 0; ai < activeIds.length; ai++) {
        var id2 = activeIds[ai], b2 = A4_BODIES[id2], wp = this.worldPos[id2], wr = this.worldRad[id2];
        var tiltR = (id2 === 'b_uranus') ? 97.8*RAD : ((id2 === 'b_saturn') ? 26.7*RAD : Math.min(28, b2.tilt||0)*RAD);
        var spinSpd = (id2 === 'b_haumea') ? 3.2 : 0.8;
        var m = m4Mul(m4Trans(wp[0], wp[1], wp[2]), m4Mul(m4RotZ(-tiltR), m4Mul(m4RotY(this.simTime*spinSpd + ai), m4Scale(wr, wr, wr))));
        var lDir = id2 === 'b_sun' ? [0,1,0] : v3Norm([-wp[0], -wp[1] + 0.7, -wp[2]]);
        var locL = drawPlanetSphere(gl, R, vp, m, b2, lDir, eye, 0.25, t * 0.001);
        if (b2.ring) ringQueue.push({ m: m, b: b2, locL: locL });
        if (id2 === 'b_enceladus') plumeQueue.push(m);

        var ndc = m4TransformPt(vp, wp);
        if (ndc && ndc[3] > near && ndc[2] < 1.0) {
          var sx = (ndc[0]*0.5+0.5)*this.w, sy = (0.5-ndc[1]*0.5)*this.h;
          var dCam = Math.hypot(wp[0]-eye[0], wp[1]-eye[1], wp[2]-eye[2]) || 1;
          var pxR = (wr / (dCam * Math.tan(22*RAD))) * (this.h * 0.5);
          this.screenHits.push({ id: id2, body: b2, x: sx, y: sy, r: Math.max(15, pxR + 6), pxR: pxR, dCam: dCam });
        }
      }

      // Pass 3: Transparent Rings & Sun Corona AFTER all opaque spheres (proper depth test, zero sorting glitches!)
      for (var ri = 0; ri < ringQueue.length; ri++) {
        drawPlanetRingOnly(gl, R, vp, ringQueue[ri].m, ringQueue[ri].b, ringQueue[ri].locL, 0.25);
      }
      for (var pi = 0; pi < plumeQueue.length; pi++) {
        drawEnceladusPlumes(gl, R, vp, plumeQueue[pi], t * 0.001);
      }
      var orrSunP = 1.0 + 0.035 * Math.sin(t * 0.0024);
      drawGlow(gl, R, vp, right, up, [0,0,0], A4_BODIES.b_sun.orr.sz * 2.65 * orrSunP, [1.0, 0.66, 0.16, 0.86], 0.34);
    }

    this.paintOrreryHUD();
  };

  AstraOrreryGL.prototype.paintOrreryHUD = function () {
    var ctx = this.hudCtx, dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, this.w, this.h);
    if (!this.gl && this.screenHits) {
      ctx.fillStyle = '#050811'; ctx.fillRect(0, 0, this.w, this.h);
      for (var fi = 0; fi < this.screenHits.length; fi++) {
        var fh = this.screenHits[fi], fb = A4_BODIES[fh.id];
        if (!fb) continue;
        var fr = Math.max(5, Math.min(26, fh.r || 8));
        ctx.beginPath(); ctx.arc(fh.x, fh.y, fr, 0, Math.PI * 2);
        ctx.fillStyle = fb.col || '#94a3b8'; ctx.fill();
      }
      ctx.fillStyle = 'rgba(148,163,184,0.75)'; ctx.font = '600 10px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(T('fallback_2d', '2D Fallback (WebGL unavailable)'), 10, this.h - 10);
    }
    if (!this.screenHits) return;
    var ru = !document.body.classList.contains('a4-hide-ru') && !(this.el && this.el.closest && this.el.closest('.a4-ru-off')), placed = [];
    function fits(x, y, w, h) {
      for (var i = 0; i < placed.length; i++) { var b = placed[i]; if (x < b[0]+b[2] && x+w > b[0] && y < b[1]+b[3] && y+h > b[1]) return false; }
      placed.push([x,y,w,h]); return true;
    }
    var hits = this.screenHits.slice().sort(function (a, b) { return a.dCam - b.dCam; });
    for (var i = 0; i < hits.length; i++) {
      var h = hits[i];
      if (h.x < -30 || h.x > this.w+30 || h.y < -30 || h.y > this.h+30) continue;
      var isWin = (this.locked && h.id === this.targetId), isSel = (this.selectedId === h.id && !this.locked);
      var hasMoons = (h.id !== 'b_sun' && A4_CHILDREN[h.id] && h.id !== this.expandedHostId && this.dist > 14);
      if (isWin || isSel) {
        ctx.save(); ctx.strokeStyle = isWin ? '#22C55E' : '#38BDF8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(h.x, h.y, Math.max(12, h.pxR + 7), 0, Math.PI*2); ctx.stroke(); ctx.restore();
      } else if (hasMoons && this.mode === 'find' && !this.locked) {
        ctx.save(); ctx.strokeStyle = 'rgba(125,211,252,0.32)'; ctx.lineWidth = 1;
        if (ctx.setLineDash) ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.arc(h.x, h.y, Math.max(10, h.pxR + 5), 0, Math.PI*2); ctx.stroke(); ctx.restore();
      }
      if (this.showLabels) {
        var lbl = h.body.en + (ru && h.id === this.focusId ? ' · ' + h.body.ru : '');
        ctx.font = (h.id === this.focusId || isWin ? '700 11.5px' : '600 10px') + ' system-ui, -apple-system, sans-serif';
        var tw = ctx.measureText(lbl).width + 8, lx = h.x - tw*0.5, ly = h.y - Math.max(10, h.pxR) - 16;
        if (lx > 4 && lx + tw < this.w - 4 && ly > 38 && ly < this.h - 42 && fits(lx, ly, tw, 15)) {
          ctx.fillStyle = isWin ? '#4ADE80' : (h.id === this.focusId ? '#7DD3FC' : 'rgba(226,232,240,0.82)');
          ctx.fillText(lbl, lx + 4, ly + 11);
        }
      }
    }
  };

  AstraOrreryGL.prototype.bindEvents = function () {
    var cv = this.hudCv, self = this;
    var downX = 0, downY = 0, lastX = 0, lastY = 0, lastT = 0, moved = false, pDist0 = 0, dist0 = 46;
    function pinchD() { var ks = Object.keys(self.pointers); if (ks.length < 2) return 0; var a = self.pointers[ks[0]], b = self.pointers[ks[1]]; return Math.hypot(a.x-b.x, a.y-b.y); }
    cv.addEventListener('pointerdown', function (e) {
      if (e.button && e.button !== 0) return;
      if (self.navOpen) self.toggleNav(false);
      self.anim = null; self.vx = self.vy = 0; self.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (er) {} }
      var n = Object.keys(self.pointers).length;
      if (n === 1) { downX = lastX = e.clientX; downY = lastY = e.clientY; lastT = nowMs(); moved = false; }
      else if (n === 2) { pDist0 = pinchD(); dist0 = self.dist; moved = true; }
    });
    cv.addEventListener('pointermove', function (e) {
      if (!self.pointers[e.pointerId]) return;
      self.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ks = Object.keys(self.pointers);
      if (ks.length === 2 && pDist0 > 10) {
        var nd = clamp(dist0*(pDist0/pinchD()), self.safeMinDist(), 105);
        if (self.focusId !== 'b_sun' && nd > 16.5) self.zoomToSystem(); else self.dist = nd;
        return;
      }
      if (ks.length === 1) {
        var dx = e.clientX - lastX, dy = e.clientY - lastY;
        if (!moved && (Math.abs(e.clientX-downX)>6 || Math.abs(e.clientY-downY)>6)) moved = true;
        if (moved) {
          var dY = -dx*0.006, dP = dy*0.006;
          self.yaw += dY; self.pitch = clamp(self.pitch + dP, -1.40, 1.46);
          var t = nowMs(), dt = Math.max(8, t - lastT); self.vx = dY/dt; self.vy = dP/dt;
          lastX = e.clientX; lastY = e.clientY; lastT = t;
        }
      }
    });
    function onUp(e) {
      if (!self.pointers[e.pointerId]) return; delete self.pointers[e.pointerId];
      if (Object.keys(self.pointers).length > 0) return;
      if (!moved && self.screenHits) {
        var rect = cv.getBoundingClientRect(), x = e.clientX-rect.left, y = e.clientY-rect.top;
        var best = null, bestD = 999;
        for (var i = 0; i < self.screenHits.length; i++) {
          var h = self.screenHits[i], d = Math.hypot(h.x-x, h.y-y);
          if (d <= h.r && d < bestD) { bestD = d; best = h; }
        }
        if (best) {
          self.focusBody(best.id);
          if (self.mode === 'find' && !self.locked) self.showFindConfirm(best.id);
        }
      }
    }
    cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp);
    cv.addEventListener('wheel', function (e) {
      e.preventDefault(); self.anim = null;
      var nd = clamp(self.dist * (e.deltaY < 0 ? 0.86 : 1.16), self.safeMinDist(), 105);
      if (self.focusId !== 'b_sun' && nd > 16.5) self.zoomToSystem(); else self.dist = nd;
    }, { passive: false });
  };

  AstraOrreryGL.prototype.startLoop = function () {
    var self = this;
    function loop() { if (self.destroyed) return; self.renderFrame(); self.rafId = root.requestAnimationFrame(loop); }
    this.rafId = root.requestAnimationFrame(loop);
  };
  AstraOrreryGL.prototype.destroy = function () { this.destroyed = true; if (this.rafId) root.cancelAnimationFrame(this.rafId); };

  root.Astra4 = root.Astra4 || {};
  root.Astra4.mountPlanet = function (el) { if (!el) return null; if (el.__a4Planet) el.__a4Planet.destroy(); return (el.__a4Planet = new AstraPlanetGL(el)); };
  root.Astra4.mountOrrery = function (el) { if (!el) return null; if (el.__a4Orrery) el.__a4Orrery.destroy(); return (el.__a4Orrery = new AstraOrreryGL(el)); };
})(window);
;
/* Astra 4.1 — Fixed Horizon ("Standing on Earth") Night Sky Dome + 360° Celestial Sphere + Real Astrophotography */
(function (root) {
  'use strict';

  var RAD = Math.PI / 180;
  var DEG = 180 / Math.PI;
  var OBLIQ = 23.4393 * RAD;

  var SPEC_RGB = [
    [154, 184, 255], [176, 202, 255], [216, 228, 255],
    [248, 247, 255], [255, 243, 212], [255, 210, 158], [255, 162, 114]
  ];

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function nowMs() { return (root.performance && root.performance.now) ? root.performance.now() : Date.now(); }
  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\x22/g, '&quot;');
  }

  function raDecToVec(raDeg, decDeg) {
    var rl = raDeg * RAD, rp = decDeg * RAD, cp = Math.cos(rp);
    return [cp * Math.cos(rl), cp * Math.sin(rl), Math.sin(rp)];
  }

  // Convert celestial unit vector (Eq J2000) -> Local Horizon unit vector (East=X, North=Y, Zenith=Z)
  function makeHorizonMatrix(lstDeg, latDeg) {
    var th = lstDeg * RAD, ph = latDeg * RAD;
    var st = Math.sin(th), ct = Math.cos(th), sp = Math.sin(ph), cp = Math.cos(ph);
    return {
      ex: -st, ey: ct, ez: 0,
      nx: -sp*ct, ny: -sp*st, nz: cp,
      zx: cp*ct, zy: cp*st, zz: sp
    };
  }
  function eqToHorVec(v, H) {
    return [
      v[0]*H.ex + v[1]*H.ey + v[2]*H.ez,
      v[0]*H.nx + v[1]*H.ny + v[2]*H.nz,
      v[0]*H.zx + v[1]*H.zy + v[2]*H.zz
    ];
  }
  function horToAzAlt(hv) {
    var alt = Math.asin(clamp(hv[2], -1, 1)) * DEG;
    var az = (Math.atan2(hv[0], hv[1]) * DEG + 360) % 360;
    return [az, alt];
  }
  function azAltToHorVec(azDeg, altDeg) {
    var a = azDeg * RAD, h = altDeg * RAD, ch = Math.cos(h);
    return [ch * Math.sin(a), ch * Math.cos(a), Math.sin(h)];
  }
  function makeGroundBasis(azDeg, altDeg) {
    var a = azDeg * RAD, h = altDeg * RAD;
    var sa = Math.sin(a), ca = Math.cos(a), sh = Math.sin(h), ch = Math.cos(h);
    return {
      rx: ca, ry: -sa, rz: 0,
      ux: -sh*sa, uy: -sh*ca, uz: ch,
      fx: ch*sa, fy: ch*ca, fz: sh
    };
  }
  // Stereographic projection in Ground Basis (exact constellation shape preservation, no antipode blow-up!)
  function projectGround(hv, gb) {
    var sx = hv[0]*gb.rx + hv[1]*gb.ry + hv[2]*gb.rz;
    var sy = hv[0]*gb.ux + hv[1]*gb.uy + hv[2]*gb.uz;
    var sz = hv[0]*gb.fx + hv[1]*gb.fy + hv[2]*gb.fz;
    if (sz < -0.15) return null;
    var den = 1 + sz;
    if (den < 0.25) return null;
    return [sx / den, sy / den, sz];
  }

  // Standard Celestial Sphere basis (RA/Dec)
  function makeSkyBasis(raDeg, decDeg) {
    var rl = raDeg*RAD, rp = decDeg*RAD, sl = Math.sin(rl), cl = Math.cos(rl), sp = Math.sin(rp), cp = Math.cos(rp);
    return { wx: sl, wy: -cl, wz: 0, nx: -sp*cl, ny: -sp*sl, nz: cp, cx: cp*cl, cy: cp*sl, cz: sp };
  }
  function projectSky(v, b) {
    var sx = v[0]*b.wx + v[1]*b.wy + v[2]*b.wz;
    var sy = v[0]*b.nx + v[1]*b.ny + v[2]*b.nz;
    var sz = v[0]*b.cx + v[1]*b.cy + v[2]*b.cz;
    if (sz < -0.25) return null;
    var den = 1 + sz;
    if (den < 0.20) return null;
    return [sx / den, sy / den, sz];
  }
  function screenToRaDec(u, v, b) {
    var r2 = u*u + v*v, den = 1 + r2;
    var sx = (2*u)/den, sy = (2*v)/den, sz = (1-r2)/den;
    var vx = sx*b.wx + sy*b.nx + sz*b.cx, vy = sx*b.wy + sy*b.ny + sz*b.cy, vz = sx*b.wz + sy*b.nz + sz*b.cz;
    return [(Math.atan2(vy, vx)*DEG + 360)%360, Math.asin(clamp(vz, -1, 1))*DEG];
  }
  function skyAngleDeg(a, b) {
    var va = raDecToVec(a[0], a[1]), vb = raDecToVec(b[0], b[1]);
    return Math.acos(clamp(va[0]*vb[0]+va[1]*vb[1]+va[2]*vb[2], -1, 1))*DEG;
  }
  function skyArcVecs(p1, p2, steps) {
    var a = raDecToVec(p1[0], p1[1]), b = raDecToVec(p2[0], p2[1]);
    var om = Math.acos(clamp(a[0]*b[0]+a[1]*b[1]+a[2]*b[2], -1, 1)), out = [];
    for (var i = 0; i <= steps; i++) {
      var t = i/steps, vx, vy, vz;
      if (om < 0.001) { vx = a[0]+(b[0]-a[0])*t; vy = a[1]+(b[1]-a[1])*t; vz = a[2]+(b[2]-a[2])*t; }
      else { var so = Math.sin(om), s0 = Math.sin((1-t)*om)/so, s1 = Math.sin(t*om)/so; vx = a[0]*s0+b[0]*s1; vy = a[1]*s0+b[1]*s1; vz = a[2]*s0+b[2]*s1; }
      var l = Math.sqrt(vx*vx+vy*vy+vz*vz)||1; out.push([vx/l, vy/l, vz/l]);
    }
    return out;
  }
  function skyCircleVecs(ctr, radDeg, steps) {
    var b = makeSkyBasis(ctr[0], ctr[1]), sr = Math.sin(radDeg*RAD), cr = Math.cos(radDeg*RAD), out = [];
    for (var i = 0; i <= steps; i++) {
      var th = (i/steps)*Math.PI*2, ct = Math.cos(th)*sr, st = Math.sin(th)*sr;
      out.push([ct*b.wx+st*b.nx+cr*b.cx, ct*b.wy+st*b.ny+cr*b.cy, ct*b.wz+st*b.nz+cr*b.cz]);
    }
    return out;
  }
  function moveOnSky(rd, ang, distDeg) {
    var b = makeSkyBasis(rd[0], rd[1]), sr = Math.sin(distDeg*RAD), cr = Math.cos(distDeg*RAD);
    var ct = Math.cos(ang)*sr, st = Math.sin(ang)*sr;
    var vx = ct*b.wx+st*b.nx+cr*b.cx, vy = ct*b.wy+st*b.ny+cr*b.cy, vz = ct*b.wz+st*b.nz+cr*b.cz;
    return [(Math.atan2(vy, vx)*DEG + 360)%360, Math.asin(clamp(vz, -1, 1))*DEG];
  }

  // Subtle dark-sky rolling hills & low treeline (max 2.6° so it NEVER hides stars!)
  function hillAlt(azDeg) {
    var a = azDeg * RAD;
    var m = 1.25 + 0.65 * Math.sin(a * 2.0 + 0.5) + 0.42 * Math.cos(a * 5.0 - 0.8) + 0.22 * Math.sin(a * 11.0 + 1.4);
    return clamp(m, 0.35, 2.6);
  }
  function treeAlt(azDeg) {
    var a = azDeg * RAD;
    var base = 0.45 + 0.25 * Math.sin(a * 3.0 + 2.1) + 0.18 * Math.cos(a * 7.0);
    var pine = Math.abs(Math.sin(azDeg * 2.1)) * 0.38 + Math.abs(Math.cos(azDeg * 4.7)) * 0.20;
    return clamp(base + pine, 0.15, 1.45);
  }

  var SKY_CACHE = null;
  function getSkyCache() {
    if (SKY_CACHE) return SKY_CACHE;
    var cons = typeof A4_CONS !== 'undefined' ? A4_CONS : {};
    var stars = typeof A4_STARS !== 'undefined' ? A4_STARS : {};
    var ds = typeof A4_DEEPSKY !== 'undefined' ? A4_DEEPSKY : {};
    var mw = typeof A4_MW !== 'undefined' ? A4_MW : [];
    var bg = typeof A4_BG_STARS !== 'undefined' ? A4_BG_STARS : [];

    var conList = [], conMap = {}, cids = Object.keys(cons);
    for (var i = 0; i < cids.length; i++) {
      var c = cons[cids[i]], sv = [];
      for (var j = 0; j < c.s.length; j++) sv.push({ v: raDecToVec(c.s[j][0], c.s[j][1]), ra: c.s[j][0], dec: c.s[j][1], mag: c.s[j][2], sp: c.s[j][3], lbl: c.s[j][4] });
      var hopVecs = [];
      if (c.hop && c.hop.pts && c.hop.pts.length >= 2) {
        for (var hi = 0; hi < c.hop.pts.length - 1; hi++) hopVecs.push(skyArcVecs(c.hop.pts[hi], c.hop.pts[hi+1], 16));
      }
      var obj = { id: c.id, iau: c.iau, en: c.en, ru: c.ru, z: c.z, hemi: c.hemi, best: c.best, br: c.br, c: c.c, cv: raDecToVec(c.c[0], c.c[1]), r: c.r, stars: sv, lines: c.l, hop: c.hop, hopVecs: hopVecs };
      conList.push(obj); conMap[c.id] = obj;
    }

    var starList = [], starMap = {}, sids = Object.keys(stars);
    for (var si = 0; si < sids.length; si++) {
      var st = stars[sids[si]];
      var so = { id: st.id, rk: st.rk, en: st.en, ru: st.ru, con: st.con, cid: st.cid, ra: st.ra, dec: st.dec, v: raDecToVec(st.ra, st.dec), mag: st.mag, sp: st.sp, dist: st.dist };
      starList.push(so); starMap[st.id] = so;
    }

    var dsList = [], dsMap = {}, dids = Object.keys(ds);
    for (var di = 0; di < dids.length; di++) {
      var d = ds[dids[di]];
      var dobj = { id: d.id, code: d.code, en: d.en, ru: d.ru, tp: d.tp, con: d.con, cid: d.cid, ra: d.ra, dec: d.dec, v: raDecToVec(d.ra, d.dec), mag: d.mag, dist: d.dist, vis: d.vis };
      dsList.push(dobj); dsMap[d.id] = dobj;
    }

    var mwClouds = [], seed = 55109;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    for (var mi = 0; mi < mw.length; mi++) {
      var distGC = Math.min(mi, mw.length - mi);
      var boost = distGC < 10 ? (1.0 + (10 - distGC)*0.12) : 0.72;
      for (var k = 0; k < 2; k++) {
        var off = moveOnSky(mw[mi], rnd()*Math.PI*2, (rnd()-0.5)*9.5);
        mwClouds.push([raDecToVec(off[0], off[1]), 7.5 + rnd()*7.5, (0.022 + rnd()*0.020)*boost, distGC < 8 ? 1 : 0]);
      }
    }

    var bgVecs = [];
    for (var bi = 0; bi < bg.length; bi++) bgVecs.push([raDecToVec(bg[bi][0], bg[bi][1]), bg[bi][2], bg[bi][3]]);
    for (var fi = 0; fi < 1400; fi++) {
      var ra, dec;
      if (fi < 750 && mw.length) { var mp = mw[Math.floor(rnd()*mw.length)], pt = moveOnSky(mp, rnd()*Math.PI*2, (rnd()+rnd()-1)*18); ra = pt[0]; dec = pt[1]; }
      else { ra = rnd()*360; dec = Math.asin(rnd()*2 - 1)*DEG; }
      bgVecs.push([raDecToVec(ra, dec), 4.9 + rnd()*1.5, Math.floor(rnd()*7)]);
    }

    var eqVecs = [], eclVecs = [];
    for (var ek = 0; ek <= 72; ek++) {
      var a = (ek/72)*Math.PI*2;
      eqVecs.push([Math.cos(a), Math.sin(a), 0]);
      eclVecs.push([Math.cos(a), Math.sin(a)*Math.cos(OBLIQ), Math.sin(a)*Math.sin(OBLIQ)]);
    }

    SKY_CACHE = { conList: conList, conMap: conMap, starList: starList, starMap: starMap, dsList: dsList, dsMap: dsMap, mwClouds: mwClouds, bgVecs: bgVecs, eqVecs: eqVecs, eclVecs: eclVecs };
    return SKY_CACHE;
  }

  function starRadius(mag, zoom) {
    return Math.max(0.70, 3.85 - mag * 0.60) * (0.85 + Math.min(0.55, (zoom - 1) * 0.14));
  }

  // Probe whether an optional real photograph exists in Anki media (zero broken icons!)
  var PHOTO_AVAIL = root.__A4_PHOTO_AVAIL = root.__A4_PHOTO_AVAIL || {};
  function probePhoto(photoId, cb) {
    if (!photoId) { cb(null); return; }
    var url = '_astra4-photo-' + photoId + '.jpg';
    if (PHOTO_AVAIL[url] !== undefined) { cb(PHOTO_AVAIL[url] ? url : null); return; }
    var im = new Image();
    im.onload = function () { PHOTO_AVAIL[url] = (im.naturalWidth > 80); cb(PHOTO_AVAIL[url] ? url : null); };
    im.onerror = function () { PHOTO_AVAIL[url] = false; cb(null); };
    im.src = url;
  }

  // Smart upright observer latitude & LST solver (Astra 4.8):
  // Guarantees North-UP (0 deg tilt), East-LEFT (exact match to star charts & AlltheSky photos!)
  // AND every star of the target cleanly above the horizon.
  function solveHorizonObserver(targetObj, targetKind, userLat) {
    var tRa = 84, tDec = 0, sampleVecs = [], minDec = 90;
    if (targetObj) {
      if (targetKind === 'con') {
        tRa = targetObj.c[0]; tDec = targetObj.c[1];
        for (var i = 0; i < targetObj.stars.length; i++) {
          sampleVecs.push(targetObj.stars[i].v);
          if (targetObj.stars[i].dec < minDec) minDec = targetObj.stars[i].dec;
        }
      } else {
        tRa = targetObj.ra; tDec = targetObj.dec; minDec = tDec;
        sampleVecs.push(targetObj.v);
      }
    }
    if (!sampleVecs.length) { sampleVecs.push(raDecToVec(tRa, tDec)); minDec = tDec; }

    var lst, lat;
    if (tDec >= 46.0) {
      // High northern / circumpolar (UMa, UMi, Cas, Dra, Cep): lower culmination facing North!
      // Polaris sits directly above -> North is straight UP (0 deg), East is LEFT, Cas is 'W'!
      lst = (tRa + 180.0) % 360.0;
      var needLat = Math.max(90.0 - minDec + 8.0, 90.0 - tDec + 24.0);
      lat = clamp(Math.round(Math.max(userLat, needLat)), 45, 68);
    } else {
      // Exact meridian upper culmination (HA = 0 -> ZERO parallactic tilt!)
      // Observer stays north of target (lat >= tDec + 18) so facing South keeps North UP & East LEFT!
      lst = tRa;
      var maxLat = Math.min(66.0, minDec + 78.0);
      var minLat = Math.max(-38.0, tDec + 18.0);
      if (userLat >= minLat && userLat <= maxLat) lat = userLat;
      else lat = clamp(Math.round(tDec + 34.0), Math.ceil(minLat), Math.floor(maxLat));
    }

    var H = makeHorizonMatrix(lst, lat), minA = 90, sumA = 0;
    for (var k = 0; k < sampleVecs.length; k++) {
      var hv = eqToHorVec(sampleVecs[k], H);
      var a = Math.asin(clamp(hv[2], -1, 1)) * DEG;
      if (a < minA) minA = a;
      sumA += a;
    }
    return { lat: lat, lst: lst, minA: minA, avgA: sumA / sampleVecs.length };
  }
  function AstraSkyV4(el) {
    this.el = el;
    this.cache = getSkyCache();
    this.mode = (el.getAttribute('data-mode') || 'view').trim(); // 'view' | 'recognize' | 'star' | 'deepsky' | 'pinpoint'
    this.targetId = (el.getAttribute('data-target') || '').trim();
    this.isBack = el.getAttribute('data-back') === '1';

    this.targetObj = null; this.targetKind = 'con';
    if (this.cache.conMap[this.targetId]) { this.targetObj = this.cache.conMap[this.targetId]; this.targetKind = 'con'; }
    else if (this.cache.starMap[this.targetId]) { this.targetObj = this.cache.starMap[this.targetId]; this.targetKind = 'star'; }
    else if (this.cache.dsMap[this.targetId]) { this.targetObj = this.cache.dsMap[this.targetId]; this.targetKind = 'deepsky'; }

    // Horizon view is the default for all sky cards except Sky Pinpoint (360° Sphere)
    this.viewMode = (this.mode === 'pinpoint') ? 'sphere' : 'ground';
    this.showLines = (this.mode === 'view' || this.isBack);
    this.showLabels = (this.mode === 'view' || this.isBack);
    this.showHop = (this.isBack && this.targetId.indexOf('con_') === 0) || el.getAttribute('data-hop') === '1';
    this.showGrid = el.getAttribute('data-grid') === '1';
    this.faintHint = false;
    this.photoUrl = null;

    var userLat = (root.Astra4 && root.Astra4.prefs && typeof root.Astra4.prefs.lat === 'number') ? root.Astra4.prefs.lat : 45;
    var solved = solveHorizonObserver(this.targetObj, this.targetKind, userLat);
    this.obsLat = solved.lat;
    this.obsLst = solved.lst;
    this.H = makeHorizonMatrix(this.obsLst, this.obsLat);

    this.ra = this.targetObj ? (this.targetKind === 'con' ? this.targetObj.c[0] : this.targetObj.ra) : 84;
    this.dec = clamp(this.targetObj ? (this.targetKind === 'con' ? this.targetObj.c[1] : this.targetObj.dec) : 0, -84, 84);
    this.az = 180; this.alt = 32; this.zoom = 1.45;
    this.initCamera();

    if (this.mode === 'pinpoint') {
      this.showLines = false; this.showLabels = false; this.showHop = false; this.showGrid = true;
      this.pp = { locked: false, gaveUp: false, guessRaDec: null, distDeg: null, score: null, tier: '', color: '#38BDF8', hints: 0, radarVecs: null, arcVecs: null };
    }

    this.pointers = {}; this.vx = 0; this.vy = 0;
    this.inertiaId = 0; this.animId = 0; this.destroyed = false;

    this.buildDOM();
    this.bindEvents();
    this.resize();
    this.paint();

    // Optional Photo tab inside the sky stage when real astrophotography is installed
    var phKey = (typeof A4_PHOTOS !== 'undefined') ? A4_PHOTOS[this.targetId] : null;
    if (phKey && (this.isBack || this.mode === 'view')) {
      var self = this;
      probePhoto(phKey, function (url) {
        if (url && !self.destroyed) {
          self.photoUrl = url;
          self.addPhotoTab();
        }
      });
    }
  }

  AstraSkyV4.prototype.minZoom = function () {
    return this.viewMode === 'ground' ? 1.22 : 1.08;
  };

  AstraSkyV4.prototype.initCamera = function () {
    var t = this.targetObj;
    if (!t) return;
    if (this.mode === 'pinpoint') {
      var tl = this.targetKind === 'con' ? t.c : [t.ra, t.dec];
      var off = moveOnSky(tl, Math.random()*Math.PI*2, 55 + Math.random()*45);
      this.ra = off[0]; this.dec = clamp(off[1], -70, 70); this.zoom = 1.25;
      return;
    }
    var targetV = this.targetKind === 'con' ? t.cv : t.v;
    var hv = eqToHorVec(targetV, this.H);
    var aa = horToAzAlt(hv);
    this.az = aa[0];
    // Frame the target squarely in the upper-middle sky with horizon subtly visible below when low
    this.alt = aa[1] < 44 ? clamp(aa[1] * 0.82, 16, 40) : clamp(aa[1], 22, 76);
    this.ra = this.targetKind === 'con' ? t.c[0] : t.ra;
    this.dec = clamp(this.targetKind === 'con' ? t.c[1] : t.dec, -84, 84);
    if (this.targetKind === 'con') {
      var r = Math.max(9, t.r || 15);
      this.zoom = this.viewMode === 'ground' ? clamp(38 / r, 1.24, 2.50) : clamp(46 / r, 1.35, 3.4);
    } else {
      this.zoom = this.viewMode === 'ground' ? 1.65 : 2.2;
    }
  };

  AstraSkyV4.prototype.buildDOM = function () {
    var el = this.el; el.innerHTML = ''; el.classList.add('a4-stage', 'a4-sky-stage');
    if (this.mode === 'pinpoint') el.classList.add('a4-pp-stage');

    var cv = document.createElement('canvas'); cv.className = 'a4-hud-cv';
    el.appendChild(cv); this.canvas = cv; this.ctx = cv.getContext('2d');

    var phImg = document.createElement('img'); phImg.className = 'a4-photo-img'; phImg.style.display = 'none';
    el.appendChild(phImg); this.photoEl = phImg;

    var self = this;
    // Top-left View Mode Switcher (100% English UI: Horizon | 360° Sky | optional Photo)
    if (this.mode !== 'pinpoint') {
      var seg = document.createElement('div'); seg.className = 'a4-seg';
      seg.innerHTML =
        '<button type="button" class="a4-sgt active" data-m="ground">' + escHtml(T('tab_horizon', 'Horizon')) + '</button>' +
        '<button type="button" class="a4-sgt" data-m="sphere">' + escHtml(T('tab_sky360', '360° Sky')) + '</button>';
      el.appendChild(seg);
      this.segEl = seg;
      var sbs = seg.querySelectorAll('.a4-sgt');
      for (var i = 0; i < sbs.length; i++) {
        sbs[i].addEventListener('click', function (e) {
          e.stopPropagation();
          if (root.Astra4 && root.Astra4.playSfx) root.Astra4.playSfx('tap');
          self.setViewMode(this.getAttribute('data-m'));
        });
      }
    }

    // Bottom-left horizon & scale pill
    var badge = document.createElement('div'); badge.className = 'a4-sky-pill';
    el.appendChild(badge); this.badgeEl = badge;

    // Right-side floating controls
    var ctrls = document.createElement('div'); ctrls.className = 'a4-ctrls';
    function mkB(txt, title, fn, act) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'a4-cbtn' + (act ? ' active' : '');
      b.title = title; b.innerHTML = txt;
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        if (root.Astra4 && root.Astra4.playSfx) root.Astra4.playSfx('tap');
        fn(b);
      });
      ctrls.appendChild(b); return b;
    }
    mkB('+', T('tt_zoom_in','Zoom in'), function () { self.zoom = clamp(self.zoom * 1.28, self.minZoom(), 5.2); self.paint(); });
    mkB('&minus;', T('tt_zoom_out','Zoom out'), function () { self.zoom = clamp(self.zoom / 1.28, self.minZoom(), 5.2); self.paint(); });
    if (this.mode === 'recognize' && !this.isBack) {
      mkB('&#9734;', T('tt_subtle_hint','Subtle line hint'), function (b) { self.faintHint = !self.faintHint; b.classList.toggle('active', self.faintHint); self.paint(); }, false);
    } else if (!this.isBack && (this.mode === 'star' || this.mode === 'deepsky')) {
      // Quiz fronts for Bright Star & Deep Sky: allow constellation line hint, NEVER Aa label spoiler!
      this.btnLines = mkB('&#9734;', T('tt_con_lines_hint','Constellation lines hint'), function (b) { self.showLines = !self.showLines; b.classList.toggle('active', self.showLines); self.paint(); }, this.showLines);
    } else if (this.mode !== 'pinpoint') {
      this.btnLines = mkB('&#9734;', T('tt_con_lines','Constellation lines'), function (b) { self.showLines = !self.showLines; b.classList.toggle('active', self.showLines); self.paint(); }, this.showLines);
      if (this.targetKind === 'con' && this.targetObj && this.targetObj.hopVecs.length) {
        this.btnHop = mkB('&#10148;', T('tt_star_hop','Play Star-Hop'), function () { self.playStarHop(); }, this.showHop);
      }
      this.btnLbl = mkB('Aa', T('tt_labels','Labels'), function (b) { self.showLabels = !self.showLabels; b.classList.toggle('active', self.showLabels); self.paint(); }, this.showLabels);
    } else {
      mkB('&#9734;', T('tt_helper_lines','Helper lines'), function (b) { self.showLines = !self.showLines; b.classList.toggle('active', self.showLines); self.paint(); }, false);
    }
    mkB('#', T('tt_ecliptic_eq','Ecliptic & Equator'), function (b) { self.showGrid = !self.showGrid; b.classList.toggle('active', self.showGrid); self.paint(); }, this.showGrid);
    el.appendChild(ctrls); this.ctrlsEl = ctrls;

    var tip = document.createElement('div'); tip.className = 'a4-tip'; tip.style.display = 'none';
    el.appendChild(tip); this.tipEl = tip;
  };

  AstraSkyV4.prototype.addPhotoTab = function () {
    if (!this.segEl || this.segEl.querySelector('[data-m="photo"]')) return;
    var self = this, b = document.createElement('button');
    b.type = 'button'; b.className = 'a4-sgt'; b.setAttribute('data-m', 'photo');
    b.textContent = T('tab_photo','Photo');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      if (root.Astra4 && root.Astra4.playSfx) root.Astra4.playSfx('tap');
      self.setViewMode('photo');
    });
    this.segEl.appendChild(b);
  };

  AstraSkyV4.prototype.setViewMode = function (m) {
    this.stopAll();
    this.viewMode = m;
    if (this.segEl) {
      var bs = this.segEl.querySelectorAll('.a4-sgt');
      for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('active', bs[i].getAttribute('data-m') === m);
    }
    if (m === 'photo' && this.photoUrl) {
      this.photoEl.src = this.photoUrl;
      this.photoEl.style.display = 'block';
      this.canvas.style.display = 'none';
      if (this.ctrlsEl) this.ctrlsEl.style.display = 'none';
      if (this.badgeEl) this.badgeEl.textContent = T('sky_photo_badge','Real Astrophotography (tap to zoom)');
      return;
    }
    this.photoEl.style.display = 'none';
    this.canvas.style.display = 'block';
    if (this.ctrlsEl) this.ctrlsEl.style.display = 'flex';
    this.initCamera();
    this.paint();
  };

  AstraSkyV4.prototype.playStarHop = function () {
    if (!this.targetObj || !this.targetObj.hop || !this.targetObj.hop.pts.length) return;
    if (this.viewMode === 'photo') this.setViewMode('ground');
    this.showHop = true; this.showLines = true; this.showLabels = true;
    if (this.btnHop) this.btnHop.classList.add('active');
    if (this.btnLines) this.btnLines.classList.add('active');
    var pts = this.targetObj.hop.pts, self = this;
    if (this.viewMode === 'ground') {
      var a1 = horToAzAlt(eqToHorVec(raDecToVec(pts[0][0], pts[0][1]), this.H));
      var a2 = horToAzAlt(eqToHorVec(this.targetObj.cv, this.H));
      this.animateGround(a1[0], clamp(a1[1], 10, 76), 1.32, 420, function () {
        root.setTimeout(function () { if (!self.destroyed) self.animateGround(a2[0], clamp(a2[1]*0.85, 14, 74), 1.32, 950); }, 260);
      });
    } else {
      this.animateSphere(pts[0][0], clamp(pts[0][1], -82, 82), 1.4, 420, function () {
        root.setTimeout(function () { if (!self.destroyed) self.animateSphere(self.targetObj.c[0], clamp(self.targetObj.c[1], -82, 82), 1.38, 950); }, 260);
      });
    }
  };

  AstraSkyV4.prototype.resize = function () {
    var rect = this.el.getBoundingClientRect();
    var w = Math.max(240, Math.round(rect.width || 360)), h = Math.max(280, Math.round(rect.height || 380));
    var dpr = Math.min(2, root.devicePixelRatio || 1);
    this.w = w; this.h = h; this.dpr = dpr;
    this.canvas.width = Math.round(w*dpr); this.canvas.height = Math.round(h*dpr);
  };

  AstraSkyV4.prototype.baseScale = function () { return Math.min(this.w, this.h) * 0.56 * this.zoom; };
  AstraSkyV4.prototype.stopAll = function () {
    if (this.inertiaId) { root.cancelAnimationFrame(this.inertiaId); this.inertiaId = 0; }
    if (this.animId) { root.cancelAnimationFrame(this.animId); this.animId = 0; }
    this.vx = this.vy = 0;
  };

  AstraSkyV4.prototype.animateGround = function (tAz, tAlt, tZ, dur, done) {
    this.stopAll();
    var sAz = this.az, sAlt = this.alt, sZ = this.zoom;
    var dAz = ((tAz - sAz + 540)%360) - 180, dAlt = clamp(tAlt, 2, 84) - sAlt, dZ = clamp(tZ, this.minZoom(), 5.2) - sZ;
    var t0 = nowMs(), self = this; dur = dur || 420;
    function step() {
      if (self.destroyed) return;
      var p = clamp((nowMs()-t0)/dur, 0, 1), e = 1 - Math.pow(1-p, 3);
      self.az = (sAz + dAz*e + 360)%360; self.alt = clamp(sAlt + dAlt*e, 2, 84); self.zoom = sZ + dZ*e;
      self.paint();
      if (p < 1) self.animId = root.requestAnimationFrame(step); else { self.animId = 0; if (done) done(); }
    }
    this.animId = root.requestAnimationFrame(step);
  };

  AstraSkyV4.prototype.animateSphere = function (tRa, tDec, tZ, dur, done) {
    this.stopAll();
    var sRa = this.ra, sDec = this.dec, sZ = this.zoom;
    var dRa = ((tRa - sRa + 540)%360) - 180, dDec = clamp(tDec, -86, 86) - sDec, dZ = clamp(tZ, this.minZoom(), 5.2) - sZ;
    var t0 = nowMs(), self = this; dur = dur || 420;
    function step() {
      if (self.destroyed) return;
      var p = clamp((nowMs()-t0)/dur, 0, 1), e = 1 - Math.pow(1-p, 3);
      self.ra = (sRa + dRa*e + 360)%360; self.dec = clamp(sDec + dDec*e, -86, 86); self.zoom = sZ + dZ*e;
      self.paint();
      if (p < 1) self.animId = root.requestAnimationFrame(step); else { self.animId = 0; if (done) done(); }
    }
    this.animId = root.requestAnimationFrame(step);
  };

  // Pinpoint methods (Sphere mode)
  AstraSkyV4.prototype.pinpointTap = function (cx, cy) {
    if (this.mode !== 'pinpoint' || !this.pp || this.pp.locked || !this.targetObj) return;
    var rect = this.canvas.getBoundingClientRect(), S = this.baseScale();
    var u = (cx - rect.left - this.w*0.5)/S, v = (this.h*0.5 - (cy - rect.top))/S;
    if (u*u + v*v > 2.2) return;
    var guess = screenToRaDec(u, v, makeSkyBasis(this.ra, this.dec));
    var targetLL = this.targetKind === 'con' ? this.targetObj.c : [this.targetObj.ra, this.targetObj.dec];
    var tol = this.targetKind === 'con' ? Math.max(6, (this.targetObj.r||12)*0.55) : 4.0;
    var rawDeg = skyAngleDeg(guess, targetLL), effDeg = Math.max(0, rawDeg - tol);
    var score = effDeg <= 1.5 ? 1000 : Math.max(0, Math.round(1000*Math.exp(-effDeg/24)));
    var tier = effDeg <= 2.5 ? 'Bullseye!' : (effDeg <= 12 ? 'Sharp Eye!' : (effDeg <= 26 ? 'Close!' : 'Keep Searching'));
    var col = effDeg <= 2.5 ? '#22C55E' : (effDeg <= 14 ? '#38BDF8' : (effDeg <= 30 ? '#F59E0B' : '#F43F5E'));
    this.pp.locked = true; this.pp.guessRaDec = guess; this.pp.distDeg = Math.round(rawDeg*10)/10;
    this.pp.score = score; this.pp.tier = tier; this.pp.color = col; this.pp.radarVecs = null;
    this.pp.arcVecs = skyArcVecs(guess, targetLL, 28);
    this.showLines = true; this.showLabels = true;
    if (this.targetKind === 'con') this.showHop = true;
    this.animateSphere(targetLL[0], clamp(targetLL[1], -84, 84), this.targetKind === 'con' ? 1.65 : 2.1, 480);
    try { this.el.dispatchEvent(new CustomEvent('astra-sky-pinpoint-update', { detail: this.pp, bubbles: true })); } catch (e) {}
  };
  AstraSkyV4.prototype.pinpointHint = function () {
    if (this.mode !== 'pinpoint' || !this.pp || this.pp.locked || !this.targetObj || this.pp.hints >= 2) return;
    this.pp.hints += 1;
    var tl = this.targetKind === 'con' ? this.targetObj.c : [this.targetObj.ra, this.targetObj.dec];
    var rad = this.pp.hints === 1 ? 28 : 14, rc = moveOnSky(tl, Math.random()*Math.PI*2, rad*0.42);
    this.pp.radarVecs = skyCircleVecs(rc, rad, 48);
    this.animateSphere(rc[0], clamp(rc[1], -82, 82), this.pp.hints === 1 ? 1.3 : 1.6, 420);
    try { this.el.dispatchEvent(new CustomEvent('astra-sky-pinpoint-update', { detail: this.pp, bubbles: true })); } catch (e) {}
  };
  AstraSkyV4.prototype.pinpointGiveUp = function () {
    if (this.mode !== 'pinpoint' || !this.pp || this.pp.locked || !this.targetObj) return;
    var tl = this.targetKind === 'con' ? this.targetObj.c : [this.targetObj.ra, this.targetObj.dec];
    this.pp.locked = true; this.pp.gaveUp = true; this.pp.score = 0; this.pp.tier = T('pp_revealed', 'Revealed');
    this.pp.color = '#F43F5E'; this.pp.radarVecs = null; this.showLines = true; this.showLabels = true;
    if (this.targetKind === 'con') this.showHop = true;
    this.animateSphere(tl[0], clamp(tl[1], -84, 84), 1.75, 460);
    try { this.el.dispatchEvent(new CustomEvent('astra-sky-pinpoint-update', { detail: this.pp, bubbles: true })); } catch (e) {}
  };

  AstraSkyV4.prototype.projEq = function (eqVec, gb, sb) {
    if (this.viewMode === 'ground') {
      var hv = eqToHorVec(eqVec, this.H);
      var p = projectGround(hv, gb);
      if (!p) return null;
      return [p[0], p[1], p[2], hv[2]];
    } else {
      var q = projectSky(eqVec, sb);
      return q ? [q[0], q[1], q[2], 1.0] : null;
    }
  };

  AstraSkyV4.prototype.paint = function () {
    if (this.destroyed || !this.ctx || !this.w || this.viewMode === 'photo') return;
    this.zoom = clamp(this.zoom, this.minZoom(), 5.2);
    var ctx = this.ctx, dpr = this.dpr, W = this.w, H = this.h;
    var cx = W * 0.5, cy = H * 0.5, S = this.baseScale();
    var gb = makeGroundBasis(this.az, this.alt), sb = makeSkyBasis(this.ra, this.dec);
    var C = this.cache, isGround = (this.viewMode === 'ground');
    var showRu = !document.body.classList.contains('a4-hide-ru') && !(this.el && this.el.closest && this.el.closest('.a4-ru-off'));

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Night Sky Backdrop
    if (isGround) {
      var horPt = projectGround(azAltToHorVec(this.az, 0), gb);
      var hy = horPt ? clamp(cy - horPt[1] * S, -H * 0.2, H * 1.45) : H * 1.3;
      var skyG = ctx.createLinearGradient(0, Math.max(0, hy - H * 0.95), 0, Math.min(H, hy + 12));
      skyG.addColorStop(0, '#03060f');
      skyG.addColorStop(0.58, '#071124');
      skyG.addColorStop(0.86, '#0e1f3a');
      skyG.addColorStop(1, '#182d4d');
      ctx.fillStyle = skyG;
      ctx.fillRect(0, 0, W, H);
    } else {
      var bg = ctx.createRadialGradient(cx, cy, S * 0.05, cx, cy, Math.max(W, H) * 0.82);
      bg.addColorStop(0, '#070e1f'); bg.addColorStop(0.7, '#040812'); bg.addColorStop(1, '#02040a');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    }

    // 2. Milky Way Clouds
    for (var mi = 0; mi < C.mwClouds.length; mi++) {
      var mc = C.mwClouds[mi], mp = this.projEq(mc[0], gb, sb);
      if (!mp || mp[2] < 0.0 || (isGround && mp[3] < -0.02)) continue;
      var mx = cx + mp[0]*S, my = cy - mp[1]*S, mr = mc[1]*RAD*S*0.65;
      if (mx+mr < 0 || mx-mr > W || my+mr < 0 || my-mr > H) continue;
      var atten = isGround ? clamp(mp[3] * 3.8, 0.12, 1.0) : 1.0;
      var aM = mc[2] * atten, mg = ctx.createRadialGradient(mx, my, 0, mx, my, mr);
      var rgbM = mc[3] ? '198,186,222' : '142,168,224';
      mg.addColorStop(0, 'rgba('+rgbM+','+aM.toFixed(3)+')');
      mg.addColorStop(0.55, 'rgba('+rgbM+','+(aM*0.4).toFixed(3)+')');
      mg.addColorStop(1, 'rgba('+rgbM+',0)');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI*2); ctx.fill();
    }

    // 3. Optional Ecliptic & Equator
    if (this.showGrid) {
      this.strokePath(ctx, C.eqVecs, gb, sb, cx, cy, S, 'rgba(56,189,248,0.28)', 1, [4, 5]);
      this.strokePath(ctx, C.eclVecs, gb, sb, cx, cy, S, 'rgba(251,191,36,0.45)', 1.2, [6, 4]);
    }

    // 4. Deep Starfield
    for (var bi = 0; bi < C.bgVecs.length; bi++) {
      var bs = C.bgVecs[bi], bp = this.projEq(bs[0], gb, sb);
      if (!bp || (isGround && bp[3] < 0.0)) continue;
      var bx = cx + bp[0]*S, by = cy - bp[1]*S;
      if (bx < -3 || bx > W+3 || by < -3 || by > H+3) continue;
      var rgb = SPEC_RGB[bs[2]] || SPEC_RGB[2];
      var ext = isGround ? clamp(bp[3] * 5.0, 0.12, 1.0) : 1.0;
      var a = clamp((6.4 - bs[1]) / 3.6, 0.14, 0.72) * ext;
      ctx.fillStyle = 'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+','+a.toFixed(2)+')';
      ctx.beginPath(); ctx.arc(bx, by, Math.max(0.45, (6.0 - bs[1])*0.36), 0, Math.PI*2); ctx.fill();
    }

    // 5. Constellation Lines
    var drawAll = this.showLines, drawHint = (this.mode === 'recognize' && !this.isBack && this.faintHint);
    if (drawAll || drawHint) {
      for (var ci = 0; ci < C.conList.length; ci++) {
        var con = C.conList[ci];
        var isTarget = (this.targetKind === 'con' && con.id === this.targetId) || (this.targetObj && this.targetObj.cid === con.id && this.isBack);
        if (drawHint && !isTarget) continue;
        var hi = isTarget && !(this.mode === 'pinpoint' && this.pp && !this.pp.locked);
        ctx.save();
        if (drawHint) { ctx.strokeStyle = 'rgba(125,211,252,0.28)'; ctx.lineWidth = 1.15; if (ctx.setLineDash) ctx.setLineDash([4,4]); }
        else if (hi) { ctx.strokeStyle = con.z ? 'rgba(251,191,36,0.86)' : 'rgba(96,195,255,0.88)'; ctx.lineWidth = 1.75; }
        else { ctx.strokeStyle = con.z ? 'rgba(251,191,36,0.16)' : 'rgba(148,163,184,0.18)'; ctx.lineWidth = 0.85; }
        ctx.beginPath();
        for (var li = 0; li < con.lines.length; li++) {
          var e = con.lines[li], pA = this.projEq(con.stars[e[0]].v, gb, sb), pB = this.projEq(con.stars[e[1]].v, gb, sb);
          if (!pA || !pB) continue;
          if (isGround && pA[3] < -0.02 && pB[3] < -0.02) continue;
          var x1 = cx+pA[0]*S, y1 = cy-pA[1]*S, x2 = cx+pB[0]*S, y2 = cy-pB[1]*S;
          if (Math.abs(x1-x2) > W*1.1 || Math.abs(y1-y2) > H*1.1) continue;
          ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        }
        ctx.stroke(); ctx.restore();
      }
    }

    // 6. Star-Hopping Golden Guide Arc
    if (this.showHop && this.targetKind === 'con' && this.targetObj && this.targetObj.hopVecs.length) {
      for (var hi2 = 0; hi2 < this.targetObj.hopVecs.length; hi2++) this.drawHopArrow(ctx, this.targetObj.hopVecs[hi2], gb, sb, cx, cy, S);
    }

    // 7. Deep Sky Objects
    for (var di = 0; di < C.dsList.length; di++) {
      var ds = C.dsList[di], isTDS = (this.targetKind === 'deepsky' && ds.id === this.targetId);
      if (this.mode === 'pinpoint' && this.pp && !this.pp.locked && isTDS) continue;
      if (this.mode === 'recognize' && !this.isBack && !isTDS) continue;
      var dp = this.projEq(ds.v, gb, sb); if (!dp || (isGround && dp[3] < 0)) continue;
      var dx = cx+dp[0]*S, dy = cy-dp[1]*S;
      if (dx < -24 || dx > W+24 || dy < -24 || dy > H+24) continue;
      this.drawDeepSky(ctx, ds, dx, dy, isTDS);
    }

    // 8. Catalog Stars + Collision-Free Label Queue
    var placed = [];
    function tryPlace(x, y, w, h) {
      if (x < 8 || x + w > W - 46 || y < 44 || y + h > H - 36) return false;
      for (var i = 0; i < placed.length; i++) {
        var o = placed[i];
        if (x < o[0]+o[2]+4 && x+w+4 > o[0] && y < o[1]+o[3]+3 && y+h+3 > o[1]) return false;
      }
      placed.push([x, y, w, h]); return true;
    }

    var drawnKeys = {}, starLblQueue = [];
    for (var ci2 = 0; ci2 < C.conList.length; ci2++) {
      var con2 = C.conList[ci2];
      var isTC = (this.targetKind === 'con' && con2.id === this.targetId) && !(this.mode === 'pinpoint' && this.pp && !this.pp.locked);
      for (var sj = 0; sj < con2.stars.length; sj++) {
        var st = con2.stars[sj], key = st.ra.toFixed(1)+','+st.dec.toFixed(1);
        if (drawnKeys[key]) continue; drawnKeys[key] = 1;
        var sp = this.projEq(st.v, gb, sb); if (!sp || (isGround && sp[3] < -0.01)) continue;
        var sx = cx+sp[0]*S, sy = cy-sp[1]*S;
        if (sx < -20 || sx > W+20 || sy < -20 || sy > H+20) continue;
        var isTStar = (this.targetKind === 'star' && this.targetObj && Math.abs(st.ra - this.targetObj.ra) < 0.3 && Math.abs(st.dec - this.targetObj.dec) < 0.3);
        this.drawStar(ctx, sx, sy, st.mag, st.sp, isTC || isTStar);
        if (this.showLabels && st.lbl && !(this.mode === 'star' && !this.isBack && isTStar)) {
          if ((isTC && (st.mag < 2.2 || sj < 2)) || st.mag < 0.9) {
            starLblQueue.push({ prio: isTC ? 2 : 1, mag: st.mag, x: sx + starRadius(st.mag, this.zoom) + 5, y: sy - 5, txt: st.lbl, hi: isTC });
          }
        }
      }
    }

    // 9. Target Reticle (Star / Deep Sky)
    if (this.targetObj && (this.targetKind === 'star' || this.targetKind === 'deepsky') && !(this.mode === 'pinpoint' && this.pp && !this.pp.locked)) {
      var tp = this.projEq(this.targetObj.v, gb, sb);
      if (tp && (!isGround || tp[3] > 0)) {
        var tx = cx+tp[0]*S, ty = cy-tp[1]*S;
        ctx.save(); ctx.strokeStyle = this.targetKind === 'star' ? '#FBBF24' : '#E879F9'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(tx, ty, 14, 0, Math.PI*2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tx-20,ty); ctx.lineTo(tx-11,ty); ctx.moveTo(tx+11,ty); ctx.lineTo(tx+20,ty);
        ctx.moveTo(tx,ty-20); ctx.lineTo(tx,ty-11); ctx.moveTo(tx,ty+11); ctx.lineTo(tx,ty+20); ctx.stroke(); ctx.restore();
      }
    }

    // 10. SEAMLESS ZERO-CONE EARTH HORIZON SILHOUETTE & COMPASS
    if (isGround) {
      this.drawEarthLandscape(ctx, gb, cx, cy, S, W, H);
    }

    // 11. Zero-Overlap Constellation & Star Labels
    this.hitTargets = [];
    if (this.showLabels) {
      var conLabels = [];
      for (var ci3 = 0; ci3 < C.conList.length; ci3++) {
        var con3 = C.conList[ci3], cp3 = this.projEq(con3.cv, gb, sb);
        if (!cp3 || cp3[2] < 0.14 || (isGround && cp3[3] < 0.04)) continue;
        var lx = cx+cp3[0]*S, ly = cy-cp3[1]*S;
        if (lx < 20 || lx > W-20 || ly < 46 || ly > H-44) continue;
        var isHi = (this.targetKind === 'con' && con3.id === this.targetId) && !(this.mode === 'pinpoint' && this.pp && !this.pp.locked);
        this.hitTargets.push({ con: con3, x: lx, y: ly });
        conLabels.push({ con: con3, x: lx, y: ly, hi: isHi });
      }
      conLabels.sort(function (a, b2) { return (b2.hi ? 1 : 0) - (a.hi ? 1 : 0); });
      for (var li2 = 0; li2 < conLabels.length; li2++) {
        var cl = conLabels[li2], txt = cl.con.en.toUpperCase();
        ctx.font = (cl.hi ? '700 11.5px' : '600 9.5px') + ' "Astra IBM Plex Sans", system-ui, sans-serif';
        var tw = ctx.measureText(txt).width, bh = cl.hi && showRu ? 26 : 14;
        if (tryPlace(cl.x - tw*0.5, cl.y - 10, tw, bh)) {
          ctx.save(); ctx.textAlign = 'center';
          ctx.fillStyle = cl.hi ? (cl.con.z ? '#FDE047' : '#7DD3FC') : 'rgba(148,163,184,0.48)';
          ctx.fillText(txt, cl.x, cl.y);
          if (cl.hi && showRu && cl.con.ru) {
            ctx.font = '500 10.5px "Astra IBM Plex Sans", system-ui, sans-serif';
            ctx.fillStyle = 'rgba(226,232,240,0.88)'; ctx.fillText(cl.con.ru, cl.x, cl.y + 13);
          }
          ctx.restore();
        }
      }
      starLblQueue.sort(function (a, b2) { return (b2.prio - a.prio) || (a.mag - b2.mag); });
      for (var si2 = 0; si2 < starLblQueue.length; si2++) {
        var sl = starLblQueue[si2]; ctx.font = '500 9.5px "Astra IBM Plex Sans", system-ui, sans-serif';
        var sw = ctx.measureText(sl.txt).width;
        if (tryPlace(sl.x, sl.y, sw, 12)) { ctx.fillStyle = sl.hi ? 'rgba(224,242,254,0.88)' : 'rgba(186,204,228,0.58)'; ctx.fillText(sl.txt, sl.x, sl.y+9); }
      }
    }

    // 12. Sky Pinpoint overlays
    if (this.mode === 'pinpoint' && this.pp) {
      if (this.pp.radarVecs) this.strokePath(ctx, this.pp.radarVecs, gb, sb, cx, cy, S, 'rgba(56,189,248,0.85)', 1.8, [5,4]);
      if (this.pp.arcVecs) this.strokePath(ctx, this.pp.arcVecs, gb, sb, cx, cy, S, this.pp.color, 2.0, null);
      if (this.pp.guessRaDec) {
        var gp = this.projEq(raDecToVec(this.pp.guessRaDec[0], this.pp.guessRaDec[1]), gb, sb);
        if (gp) { ctx.beginPath(); ctx.arc(cx+gp[0]*S, cy-gp[1]*S, 5.5, 0, Math.PI*2); ctx.fillStyle = '#F59E0B'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#040812'; ctx.stroke(); }
      }
    }

    // 13. Update bottom-left horizon/scale legend
    if (this.badgeEl) {
      var deg10px = Math.round(Math.tan(5 * RAD) * 2 * S);
      if (isGround) {
        var latStr = Math.abs(this.obsLat) + '&deg;' + escHtml(this.obsLat >= 0 ? T('lat_n_short','N') : T('lat_s_short','S'));
        var azDir = a4Dirs()[Math.round(this.az / 45) % 8];
        this.badgeEl.innerHTML = latStr + ' &middot; ' + escHtml(T('sky_facing','Facing')) + ' <b>' + escHtml(azDir) + '</b> (' + Math.round(this.alt) + '&deg; ' + escHtml(T('sky_up','up')) + ') &middot; ' +
          '<span class="a4-scale-bar" style="width:' + clamp(deg10px, 18, 70) + 'px"></span> 10&deg;';
      } else {
        this.badgeEl.innerHTML = escHtml(T('sky_sphere_legend','360° Celestial Sphere')) + ' &middot; ' + escHtml(T('dir_n','N')) + ' &uarr; ' + escHtml(T('dir_e','E')) + ' &larr;';
      }
    }

    ctx.restore();
  };

  AstraSkyV4.prototype.drawEarthLandscape = function (ctx, gb, cx, cy, S, W, H) {
    // Only draw terrain if any part of the horizon approaches the viewport!
    var ptsM = [], ptsT = [], minY = H + 100;
    for (var da = -140; da <= 140; da += 2.0) {
      var a = (this.az + da + 360) % 360;
      var pm = projectGround(azAltToHorVec(a, hillAlt(a)), gb);
      var pt = projectGround(azAltToHorVec(a, treeAlt(a)), gb);
      if (pm && pm[2] > 0.08) {
        var xm = cx + pm[0]*S, ym = cy - pm[1]*S;
        if (xm >= -W * 0.6 && xm <= W * 1.6) {
          ptsM.push([xm, ym]);
          if (ym < minY) minY = ym;
        }
      }
      if (pt && pt[2] > 0.08) {
        var xt = cx + pt[0]*S, yt = cy - pt[1]*S;
        if (xt >= -W * 0.6 && xt <= W * 1.6) ptsT.push([xt, yt]);
      }
    }

    // If camera looks high up and horizon is completely off-screen below, draw nothing (prevents any cone artifact!)
    if (minY > H + 30 || ptsM.length < 3) return;

    ptsM.sort(function (a, b) { return a[0] - b[0]; });
    ptsT.sort(function (a, b) { return a[0] - b[0]; });

    // 1. Subtle distant horizon hills (extended cleanly to both left & right canvas edges)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-20, H + 40);
    ctx.lineTo(-20, ptsM[0][1]);
    for (var i = 0; i < ptsM.length; i++) ctx.lineTo(ptsM[i][0], ptsM[i][1]);
    ctx.lineTo(W + 20, ptsM[ptsM.length - 1][1]);
    ctx.lineTo(W + 20, H + 40);
    ctx.closePath();
    ctx.fillStyle = '#091324';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 162, 224, 0.20)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // 2. Low foreground treeline
    if (ptsT.length >= 3) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-20, H + 40);
      ctx.lineTo(-20, ptsT[0][1]);
      for (var j = 0; j < ptsT.length; j++) ctx.lineTo(ptsT[j][0], ptsT[j][1]);
      ctx.lineTo(W + 20, ptsT[ptsT.length - 1][1]);
      ctx.lineTo(W + 20, H + 40);
      ctx.closePath();
      ctx.fillStyle = '#040811';
      ctx.fill();
      ctx.restore();
    }

    // 3. Compass Markers along horizon
    var _dl = a4Dirs(); var dirs = [[0,_dl[0]],[45,_dl[1]],[90,_dl[2]],[135,_dl[3]],[180,_dl[4]],[225,_dl[5]],[270,_dl[6]],[315,_dl[7]]];
    ctx.save();
    ctx.textAlign = 'center';
    for (var k = 0; k < dirs.length; k++) {
      var pc = projectGround(azAltToHorVec(dirs[k][0], 0.2), gb);
      if (!pc || pc[2] < 0.14) continue;
      var x = cx + pc[0]*S, y = cy - pc[1]*S;
      if (x < 18 || x > W - 18 || y < 44 || y > H - 8) continue;
      var isCard = (dirs[k][0] % 90 === 0);
      ctx.font = (isCard ? '800 11.5px' : '600 9.5px') + ' "Astra IBM Plex Sans", system-ui, sans-serif';
      ctx.fillStyle = dirs[k][0] === 0 ? '#F87171' : (isCard ? '#FBBF24' : 'rgba(203,213,225,0.68)');
      ctx.fillText(dirs[k][1], x, Math.min(H - 12, y + 12));
    }
    ctx.restore();
  };

  AstraSkyV4.prototype.drawStar = function (ctx, x, y, mag, spIdx, boost) {
    var rgb = SPEC_RGB[spIdx] || SPEC_RGB[2], r = starRadius(mag, this.zoom) * (boost ? 1.12 : 1.0);
    var haloR = r * (mag < 1.1 ? 4.4 : (mag < 2.4 ? 2.8 : 2.0));
    var g = ctx.createRadialGradient(x, y, r*0.15, x, y, haloR);
    g.addColorStop(0, 'rgba(255,255,255,0.98)');
    g.addColorStop(0.28, 'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+','+(mag < 1.4 ? 0.62 : 0.36)+')');
    g.addColorStop(1, 'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, haloR, 0, Math.PI*2); ctx.fill();
    if (mag <= 1.1) {
      var spL = r * (mag < 0.2 ? 4.4 : 3.0);
      ctx.save(); ctx.strokeStyle = 'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0.42)'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(x-spL,y); ctx.lineTo(x+spL,y); ctx.moveTo(x,y-spL); ctx.lineTo(x,y+spL); ctx.stroke(); ctx.restore();
    }
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, Math.max(0.85, r*0.52), 0, Math.PI*2); ctx.fill();
  };

  AstraSkyV4.prototype.drawDeepSky = function (ctx, ds, x, y, hi) {
    ctx.save(); var r = hi ? 12 : 7;
    if (ds.tp.indexOf('Galaxy') !== -1) {
      ctx.translate(x, y); ctx.rotate(-0.55);
      var gg = ctx.createRadialGradient(0,0,1,0,0,r*2); gg.addColorStop(0,'rgba(255,248,225,0.88)'); gg.addColorStop(0.5,'rgba(196,181,253,0.34)'); gg.addColorStop(1,'rgba(139,92,246,0)');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.ellipse(0,0,r*2,r*0.8,0,0,Math.PI*2); ctx.fill();
    } else if (ds.tp.indexOf('Nebula') !== -1) {
      var gn = ctx.createRadialGradient(x,y,1,x,y,r*1.8); gn.addColorStop(0,'rgba(244,114,182,0.80)'); gn.addColorStop(0.5,'rgba(56,189,248,0.30)'); gn.addColorStop(1,'rgba(56,189,248,0)');
      ctx.fillStyle = gn; ctx.beginPath(); ctx.arc(x,y,r*1.8,0,Math.PI*2); ctx.fill();
    } else {
      var gc = ctx.createRadialGradient(x,y,1,x,y,r*1.6); gc.addColorStop(0,'rgba(186,230,253,0.68)'); gc.addColorStop(1,'rgba(125,211,252,0)');
      ctx.fillStyle = gc; ctx.beginPath(); ctx.arc(x,y,r*1.6,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  };

  AstraSkyV4.prototype.strokePath = function (ctx, vecs, gb, sb, cx, cy, S, col, lw, dash) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw;
    if (dash && ctx.setLineDash) ctx.setLineDash(dash);
    ctx.beginPath(); var st = false, px = 0, py = 0;
    for (var i = 0; i < vecs.length; i++) {
      var p = this.projEq(vecs[i], gb, sb);
      if (p && p[2] > 0.0 && (this.viewMode !== 'ground' || p[3] > -0.02)) {
        var x = cx+p[0]*S, y = cy-p[1]*S;
        if (!st || Math.abs(x-px)>this.w || Math.abs(y-py)>this.h) { ctx.moveTo(x,y); st=true; } else ctx.lineTo(x,y);
        px = x; py = y;
      } else st = false;
    }
    ctx.stroke(); ctx.restore();
  };

  AstraSkyV4.prototype.drawHopArrow = function (ctx, vecs, gb, sb, cx, cy, S) {
    this.strokePath(ctx, vecs, gb, sb, cx, cy, S, 'rgba(251,191,36,0.90)', 1.9, [6,4]);
    var n = vecs.length; if (n < 2) return;
    var p1 = this.projEq(vecs[n-2], gb, sb), p2 = this.projEq(vecs[n-1], gb, sb);
    if (!p1 || !p2) return;
    var x1 = cx+p1[0]*S, y1 = cy-p1[1]*S, x2 = cx+p2[0]*S, y2 = cy-p2[1]*S, ang = Math.atan2(y2-y1, x2-x1), sz = 8;
    ctx.save(); ctx.fillStyle = '#FBBF24'; ctx.beginPath();
    ctx.moveTo(x2, y2); ctx.lineTo(x2-sz*Math.cos(ang-0.45), y2-sz*Math.sin(ang-0.45)); ctx.lineTo(x2-sz*Math.cos(ang+0.45), y2-sz*Math.sin(ang+0.45));
    ctx.closePath(); ctx.fill(); ctx.restore();
  };

  AstraSkyV4.prototype.bindEvents = function () {
    var cv = this.canvas, self = this;
    var downX = 0, downY = 0, moved = false, lastX = 0, lastY = 0, lastT = 0, pDist0 = 0, z0 = 1;
    function pinchD() { var ks = Object.keys(self.pointers); if (ks.length < 2) return 0; var a = self.pointers[ks[0]], b = self.pointers[ks[1]]; return Math.hypot(a.x-b.x, a.y-b.y); }
    cv.addEventListener('pointerdown', function (e) {
      if (e.button && e.button !== 0) return;
      self.stopAll(); self.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (er) {} }
      var n = Object.keys(self.pointers).length;
      if (n === 1) { downX = lastX = e.clientX; downY = lastY = e.clientY; lastT = nowMs(); moved = false; }
      else if (n === 2) { pDist0 = pinchD(); z0 = self.zoom; moved = true; }
    });
    cv.addEventListener('pointermove', function (e) {
      if (!self.pointers[e.pointerId]) return; self.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ks = Object.keys(self.pointers);
      if (ks.length === 2 && pDist0 > 10) { self.zoom = clamp(z0*(pinchD()/pDist0), self.minZoom(), 5.2); self.paint(); return; }
      if (ks.length === 1) {
        var dx = e.clientX - lastX, dy = e.clientY - lastY;
        if (!moved && (Math.abs(e.clientX-downX)>5 || Math.abs(e.clientY-downY)>5)) moved = true;
        if (moved) {
          var S = self.baseScale(), t = nowMs(), dt = Math.max(8, t - lastT);
          if (self.viewMode === 'ground') {
            var cosA = Math.max(0.28, Math.cos(self.alt*RAD)), dAz = -(dx/S)*(92/cosA), dAlt = (dy/S)*92;
            self.az = (self.az + dAz + 360)%360; self.alt = clamp(self.alt + dAlt, 2, 84);
            self.vx = dAz/dt; self.vy = dAlt/dt;
          } else {
            var cosD = Math.max(0.24, Math.cos(self.dec*RAD)), dRa = (dx/S)*(95/cosD), dDec = (dy/S)*95;
            self.ra = (self.ra + dRa + 360)%360; self.dec = clamp(self.dec + dDec, -86, 86);
            self.vx = dRa/dt; self.vy = dDec/dt;
          }
          lastX = e.clientX; lastY = e.clientY; lastT = t; self.paint();
        }
      }
    });
    function onUp(e) {
      if (!self.pointers[e.pointerId]) return; delete self.pointers[e.pointerId];
      if (Object.keys(self.pointers).length > 0) return;
      if (!moved) {
        if (self.mode === 'pinpoint') { self.pinpointTap(e.clientX, e.clientY); return; }
        if (self.showLabels && (self.isBack || self.mode === 'view' || (self.mode === 'pinpoint' && self.pp && self.pp.locked)) && self.hitTargets) {
          var rect = cv.getBoundingClientRect(), x = e.clientX-rect.left, y = e.clientY-rect.top;
          for (var i = 0; i < self.hitTargets.length; i++) {
            var ht = self.hitTargets[i];
            if (Math.hypot(ht.x-x, ht.y-y) < 30 && self.tipEl) {
              var ru = !document.body.classList.contains('a4-hide-ru') && !(self.el && self.el.closest && self.el.closest('.a4-ru-off'));
              self.tipEl.innerHTML = '<div class="a4-tip-en">' + escHtml(ht.con.en) + ' (' + ht.con.iau + ')</div>' +
                (ru && ht.con.ru ? '<div class="a4-tip-ru">' + escHtml(ht.con.ru) + '</div>' : '') +
                '<div class="a4-tip-k">' + escHtml(ht.con.br) + '</div>';
              self.tipEl.style.display = 'block'; return;
            }
          }
        }
        if (self.tipEl) self.tipEl.style.display = 'none';
        return;
      }
      if (Math.abs(self.vx) > 0.015 || Math.abs(self.vy) > 0.015) {
        var prevT = nowMs();
        function glide() {
          if (self.destroyed) return;
          var t = nowMs(), dt = Math.min(34, t - prevT); prevT = t;
          if (self.viewMode === 'ground') { self.az = (self.az + self.vx*dt + 360)%360; self.alt = clamp(self.alt + self.vy*dt, 2, 84); }
          else { self.ra = (self.ra + self.vx*dt + 360)%360; self.dec = clamp(self.dec + self.vy*dt, -86, 86); }
          var dc = Math.pow(0.92, dt/16); self.vx *= dc; self.vy *= dc; self.paint();
          if (Math.abs(self.vx) > 0.008 || Math.abs(self.vy) > 0.008) self.inertiaId = root.requestAnimationFrame(glide);
          else self.inertiaId = 0;
        }
        self.inertiaId = root.requestAnimationFrame(glide);
      }
    }
    cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp);
    cv.addEventListener('wheel', function (e) {
      e.preventDefault(); self.stopAll();
      self.zoom = clamp(self.zoom * (e.deltaY < 0 ? 1.15 : (1/1.15)), self.minZoom(), 5.2); self.paint();
    }, { passive: false });

    // Clicking the Photo tab image opens the Fullscreen Lightbox if available
    this.photoEl.addEventListener('click', function () {
      if (self.photoUrl && root.Astra4 && root.Astra4.openLightbox) {
        var meta = (typeof A4_PHOTO_META !== 'undefined' && A4_PHOTO_META[self.targetId]) || {};
        root.Astra4.openLightbox(self.photoUrl, meta.cap || (self.targetObj ? self.targetObj.en : ''), meta.cred || '');
      }
    });
  };

  AstraSkyV4.prototype.destroy = function () { this.destroyed = true; this.stopAll(); };

  root.Astra4 = root.Astra4 || {};
  root.Astra4.mountSky = function (el) { if (!el) return null; if (el.__a4Sky) el.__a4Sky.destroy(); return (el.__a4Sky = new AstraSkyV4(el)); };
  root.Astra4.getSkyCache = getSkyCache;
  root.Astra4.SPEC_RGB = SPEC_RGB;
  root.Astra4.probePhoto = probePhoto;
})(window);
;
/* Astra 4.7 — High-Detail Studio Icon Engine (112 Unique Cosmic Badges + 18 Tiered Achievement Emblems) */
(function (root) {
  'use strict';

  var A4 = root.Astra4 = root.Astra4 || {};

  // Deterministic pseudo-random generator per badge key so every icon is 100% consistent & crisp
  function makeRng(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return function () {
      h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
      return h / 4294967296;
    };
  }

  function paintMedallionBase(ctx, cx, cy, R, rimCol, innerTop, innerBot, rng) {
    // Subtle outer glow
    var og = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R + 3);
    og.addColorStop(0, 'rgba(56,189,248,0)');
    og.addColorStop(0.78, rimCol);
    og.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = og;
    ctx.beginPath(); ctx.arc(cx, cy, R + 3, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    // Deep cosmic interior
    var bg = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    bg.addColorStop(0, innerTop || '#0d1930');
    bg.addColorStop(1, innerBot || '#040812');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

    // Micro starfield dust clipped inside disc
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R - 1, 0, Math.PI * 2); ctx.clip();
    if (rng) {
      for (var i = 0; i < 14; i++) {
        var sx = cx + (rng() * 2 - 1) * R;
        var sy = cy + (rng() * 2 - 1) * R;
        var sr = 0.45 + rng() * 0.75;
        ctx.fillStyle = 'rgba(226,238,255,' + (0.18 + rng() * 0.45).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();

    // Crisp rim border
    ctx.strokeStyle = rimCol || 'rgba(56,189,248,0.5)';
    ctx.lineWidth = 1.35;
    ctx.beginPath(); ctx.arc(cx, cy, R - 0.7, 0, Math.PI * 2); ctx.stroke();
  }

  function applySphereShading(ctx, cx, cy, r, lightX, lightY, limbCol, darkAlpha) {
    // 3D directional shadow terminator + ambient rim bounce
    var sh = ctx.createRadialGradient(
      cx + r * (lightX || -0.34), cy + r * (lightY || -0.32), r * 0.12,
      cx + r * 0.14, cy + r * 0.12, r * 1.18
    );
    sh.addColorStop(0, 'rgba(255,255,255,0.16)');
    sh.addColorStop(0.42, 'rgba(0,0,0,0)');
    sh.addColorStop(0.78, 'rgba(4,8,20,' + (darkAlpha || 0.46) + ')');
    sh.addColorStop(1, 'rgba(2,5,14,' + Math.min(0.86, (darkAlpha || 0.46) + 0.28) + ')');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.arc(cx, cy, r + 0.5, 0, Math.PI * 2); ctx.fill();

    if (limbCol) {
      var lg = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r);
      lg.addColorStop(0, 'rgba(255,255,255,0)');
      lg.addColorStop(0.82, 'rgba(255,255,255,0)');
      lg.addColorStop(1, limbCol);
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawCrater(ctx, x, y, r, dark, light) {
    ctx.fillStyle = dark || 'rgba(18,22,30,0.42)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = light || 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.arc(x + r * 0.18, y + r * 0.18, r * 0.78, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = dark || 'rgba(20,24,34,0.34)';
    ctx.beginPath(); ctx.arc(x - r * 0.06, y - r * 0.06, r * 0.68, 0, Math.PI * 2); ctx.fill();
  }

  function drawRingArc(ctx, cx, cy, rx, ry, rot, bands, frontHalf) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    var a0 = frontHalf ? 0 : Math.PI;
    var a1 = frontHalf ? Math.PI : Math.PI * 2;
    for (var i = 0; i < bands.length; i++) {
      var b = bands[i];
      ctx.strokeStyle = b[2];
      ctx.lineWidth = b[1];
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * b[0], ry * b[0], 0, a0, a1);
      ctx.stroke();
    }
    ctx.restore();
  }

  // =========================================================================
  // 1. BESPOKE PORTRAIT ENGINE FOR ALL 24 SOLAR SYSTEM WORLDS
  // =========================================================================
  function paintWorldIcon(ctx, key, cx, cy, R, rng) {
    var pr = R * 0.62;
    var rimMap = {
      b_sun: 'rgba(251,191,36,0.75)', b_earth: 'rgba(56,189,248,0.72)',
      b_mars: 'rgba(249,115,22,0.68)', b_saturn: 'rgba(234,179,8,0.65)',
      b_uranus: 'rgba(103,232,249,0.68)', b_neptune: 'rgba(59,130,246,0.72)',
      b_jupiter: 'rgba(217,119,6,0.65)', b_io: 'rgba(250,204,21,0.68)',
      b_enceladus: 'rgba(125,211,252,0.72)', b_pluto: 'rgba(214,178,138,0.62)',
      b_haumea: 'rgba(186,230,253,0.70)', b_triton: 'rgba(249,168,212,0.64)'
    };
    paintMedallionBase(ctx, cx, cy, R, rimMap[key] || 'rgba(96,165,250,0.48)', '#0d1930', '#040812', rng);

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R - 1.5, 0, Math.PI * 2); ctx.clip();

    // --- SUN ---
    if (key === 'b_sun') {
      var sr = R * 0.54;
      // Outer coronal bloom
      var cg = ctx.createRadialGradient(cx, cy, sr * 0.75, cx, cy, R * 0.98);
      cg.addColorStop(0, 'rgba(255,196,64,0.85)');
      cg.addColorStop(0.45, 'rgba(249,115,22,0.34)');
      cg.addColorStop(1, 'rgba(234,88,12,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, R * 0.98, 0, Math.PI * 2); ctx.fill();
      // Solar prominence loops
      ctx.strokeStyle = 'rgba(255,140,40,0.85)'; ctx.lineWidth = 1.6;
      var loops = [[-0.6, 0.25], [1.9, 0.28], [4.1, 0.22]];
      for (var li = 0; li < loops.length; li++) {
        var ang = loops[li][0], span = loops[li][1];
        var x1 = cx + Math.cos(ang - span) * sr, y1 = cy + Math.sin(ang - span) * sr;
        var x2 = cx + Math.cos(ang + span) * sr, y2 = cy + Math.sin(ang + span) * sr;
        var mx = cx + Math.cos(ang) * (sr * 1.46), my = cy + Math.sin(ang) * (sr * 1.46);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, x2, y2); ctx.stroke();
      }
      // Blazing photosphere
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, sr, 0, Math.PI * 2); ctx.clip();
      var sg = ctx.createRadialGradient(cx - sr * 0.22, cy - sr * 0.22, sr * 0.1, cx, cy, sr);
      sg.addColorStop(0, '#FFFCE0'); sg.addColorStop(0.38, '#FDE047'); sg.addColorStop(0.75, '#F97316'); sg.addColorStop(1, '#B91C1C');
      ctx.fillStyle = sg; ctx.fillRect(cx - sr, cy - sr, sr * 2, sr * 2);
      // Boiling convection granules
      for (var gi = 0; gi < 26; gi++) {
        var gx = cx + (rng() * 2 - 1) * sr * 0.85, gy = cy + (rng() * 2 - 1) * sr * 0.85;
        ctx.fillStyle = gi % 2 === 0 ? 'rgba(255,248,195,0.45)' : 'rgba(180,50,8,0.34)';
        ctx.beginPath(); ctx.arc(gx, gy, 1.4 + rng() * 2.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      ctx.restore();
      return;
    }

    // --- SATURN (2-pass Back Rings + Banded Oblate Globe + Front Rings) ---
    if (key === 'b_saturn') {
      var sRx = R * 0.90, sRy = R * 0.28, sRot = -0.34, sPr = R * 0.43;
      var sBands = [
        [0.98, 1.8, 'rgba(218,196,154,0.72)'],
        [0.86, 2.5, 'rgba(244,224,180,0.88)'],
        [0.73, 0.9, 'rgba(15,18,28,0.68)'],     // Cassini Division!
        [0.64, 2.2, 'rgba(222,198,150,0.82)'],
        [0.54, 1.1, 'rgba(175,155,120,0.42)']
      ];
      drawRingArc(ctx, cx, cy, sRx, sRy, sRot, sBands, false);
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(sRot); ctx.scale(1, 0.90);
      ctx.beginPath(); ctx.arc(0, 0, sPr, 0, Math.PI * 2); ctx.clip();
      var satG = ctx.createLinearGradient(0, -sPr, 0, sPr);
      satG.addColorStop(0, '#9E8B63'); satG.addColorStop(0.24, '#E7D19A');
      satG.addColorStop(0.46, '#F5E4B8'); satG.addColorStop(0.68, '#CFA968'); satG.addColorStop(1, '#7D6A46');
      ctx.fillStyle = satG; ctx.fillRect(-sPr, -sPr, sPr * 2, sPr * 2);
      // Subtle ring shadow band
      ctx.fillStyle = 'rgba(20,16,10,0.22)'; ctx.fillRect(-sPr, sPr * 0.14, sPr * 2, sPr * 0.14);
      applySphereShading(ctx, 0, 0, sPr, -0.32, -0.32, 'rgba(253,230,138,0.32)', 0.45);
      ctx.restore();
      drawRingArc(ctx, cx, cy, sRx, sRy, sRot, sBands, true);
      ctx.restore();
      return;
    }

    // --- URANUS (98° VERTICAL TILTS RINGS + PALE AQUAMARINE GLOBE) ---
    if (key === 'b_uranus') {
      var uRx = R * 0.84, uRy = R * 0.24, uRot = 1.44, uPr = R * 0.46;
      var uBands = [
        [0.95, 1.2, 'rgba(186,230,253,0.68)'],
        [0.84, 0.8, 'rgba(125,211,252,0.42)'],
        [0.74, 0.6, 'rgba(165,243,252,0.32)']
      ];
      drawRingArc(ctx, cx, cy, uRx, uRy, uRot, uBands, false);
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, uPr, 0, Math.PI * 2); ctx.clip();
      var ug = ctx.createRadialGradient(cx - uPr * 0.25, cy - uPr * 0.25, uPr * 0.1, cx, cy, uPr);
      ug.addColorStop(0, '#CFFAFE'); ug.addColorStop(0.55, '#67E8F9'); ug.addColorStop(1, '#0E7490');
      ctx.fillStyle = ug; ctx.fillRect(cx - uPr, cy - uPr, uPr * 2, uPr * 2);
      applySphereShading(ctx, cx, cy, uPr, -0.3, -0.3, 'rgba(165,243,252,0.52)', 0.36);
      ctx.restore();
      drawRingArc(ctx, cx, cy, uRx, uRy, uRot, uBands, true);
      ctx.restore();
      return;
    }

    // --- HAUMEA (ELONGATED EGG-SHAPED ELLIPSOID + DARK RED SPOT + DELICATE RING) ---
    if (key === 'b_haumea') {
      var hRot = -0.36, hRx = R * 0.56, hRy = R * 0.33;
      var hBands = [[1.0, 1.35, 'rgba(186,230,253,0.72)'], [0.92, 0.7, 'rgba(125,211,252,0.35)']];
      drawRingArc(ctx, cx, cy, R * 0.88, R * 0.28, hRot, hBands, false);
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(hRot);
      ctx.beginPath(); ctx.ellipse(0, 0, hRx, hRy, 0, 0, Math.PI * 2); ctx.clip();
      var hg = ctx.createRadialGradient(-hRx * 0.28, -hRy * 0.28, 2, 0, 0, hRx);
      hg.addColorStop(0, '#F8FAFC'); hg.addColorStop(0.62, '#CBD5E1'); hg.addColorStop(1, '#475569');
      ctx.fillStyle = hg; ctx.fillRect(-hRx, -hRy, hRx * 2, hRy * 2);
      // Famous Dark Red Spot on Haumea
      var rs = ctx.createRadialGradient(-hRx * 0.14, hRy * 0.06, 1, -hRx * 0.14, hRy * 0.06, hRy * 0.56);
      rs.addColorStop(0, 'rgba(146,56,36,0.88)'); rs.addColorStop(0.65, 'rgba(164,74,52,0.55)'); rs.addColorStop(1, 'rgba(164,74,52,0)');
      ctx.fillStyle = rs; ctx.beginPath(); ctx.ellipse(-hRx * 0.14, hRy * 0.06, hRy * 0.62, hRy * 0.48, 0.2, 0, Math.PI * 2); ctx.fill();
      // Ellipsoid shading
      var hsh = ctx.createLinearGradient(-hRx, -hRy, hRx, hRy);
      hsh.addColorStop(0, 'rgba(255,255,255,0.16)'); hsh.addColorStop(0.55, 'rgba(0,0,0,0)'); hsh.addColorStop(1, 'rgba(8,14,28,0.62)');
      ctx.fillStyle = hsh; ctx.fillRect(-hRx, -hRy, hRx * 2, hRy * 2);
      ctx.restore();
      drawRingArc(ctx, cx, cy, R * 0.88, R * 0.28, hRot, hBands, true);
      ctx.restore();
      return;
    }

    // --- PHOBOS (IRREGULAR POTATO SILHOUETTE + GIANT STICKNEY CRATER & GROOVES!) ---
    if (key === 'b_phobos') {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      var pts = 28;
      for (var pi = 0; pi <= pts; pi++) {
        var a = (pi / pts) * Math.PI * 2;
        var rr = pr * (1.0 + 0.16 * Math.cos(a * 2 - 0.35) + 0.09 * Math.sin(a * 3 + 0.7) - 0.06 * Math.cos(a - 2.6));
        var px = Math.cos(a) * rr * 1.12, py = Math.sin(a) * rr * 0.86;
        if (pi === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.save(); ctx.clip();
      var phg = ctx.createRadialGradient(-pr * 0.3, -pr * 0.25, 2, 0, 0, pr * 1.25);
      phg.addColorStop(0, '#B99882'); phg.addColorStop(0.55, '#856756'); phg.addColorStop(1, '#3D2B22');
      ctx.fillStyle = phg; ctx.fillRect(-R, -R, R * 2, R * 2);
      // Iconic giant Stickney Crater on left with pale bluish-white ejecta!
      var stx = -pr * 0.42, sty = 0;
      var ej = ctx.createRadialGradient(stx, sty, pr * 0.1, stx, sty, pr * 0.56);
      ej.addColorStop(0, 'rgba(215,226,238,0.58)'); ej.addColorStop(1, 'rgba(215,226,238,0)');
      ctx.fillStyle = ej; ctx.beginPath(); ctx.arc(stx, sty, pr * 0.56, 0, Math.PI * 2); ctx.fill();
      drawCrater(ctx, stx, sty, pr * 0.34, 'rgba(30,20,16,0.62)', 'rgba(225,232,240,0.42)');
      // Parallel Phobos surface grooves
      ctx.strokeStyle = 'rgba(42,28,22,0.34)'; ctx.lineWidth = 0.8;
      for (var gi2 = -2; gi2 <= 2; gi2++) {
        ctx.beginPath(); ctx.moveTo(-pr * 0.15, gi2 * 3.1 - 1); ctx.quadraticCurveTo(pr * 0.35, gi2 * 3.4 + 2, pr * 0.95, gi2 * 2.8 + 4); ctx.stroke();
      }
      drawCrater(ctx, pr * 0.28, -pr * 0.35, pr * 0.15);
      drawCrater(ctx, pr * 0.42, pr * 0.24, pr * 0.12);
      ctx.restore();
      ctx.strokeStyle = 'rgba(214,180,158,0.38)'; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.restore();
      ctx.restore();
      return;
    }

    // --- ENCELADUS (SNOW-WHITE ORB + BLUE TIGER STRIPES + TRANSLUCENT SOUTH-POLAR GEYSERS!) ---
    if (key === 'b_enceladus') {
      var eCy = cy - R * 0.14, ePr = R * 0.52;
      // Glowing icy geyser plume jets shooting downward from south pole
      for (var pl = -2; pl <= 2; pl++) {
        var gx1 = cx + pl * 2.3, gy1 = eCy + ePr * 0.88;
        var gx2 = cx + pl * 5.2, gy2 = eCy + ePr * 1.72;
        var jg = ctx.createLinearGradient(gx1, gy1, gx2, gy2);
        jg.addColorStop(0, 'rgba(186,230,253,0.78)');
        jg.addColorStop(0.55, 'rgba(56,189,248,0.32)');
        jg.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.strokeStyle = jg; ctx.lineWidth = 2.0 - Math.abs(pl) * 0.22;
        ctx.beginPath(); ctx.moveTo(gx1, gy1); ctx.lineTo(gx2, gy2); ctx.stroke();
      }
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, eCy, ePr, 0, Math.PI * 2); ctx.clip();
      var eg = ctx.createRadialGradient(cx - ePr * 0.3, eCy - ePr * 0.3, 1, cx, eCy, ePr);
      eg.addColorStop(0, '#FFFFFF'); eg.addColorStop(0.65, '#E2EBF5'); eg.addColorStop(1, '#94A3B8');
      ctx.fillStyle = eg; ctx.fillRect(cx - ePr, eCy - ePr, ePr * 2, ePr * 2);
      // Crisp blue south-polar Tiger Stripes
      ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 1.25;
      for (var ts = -1; ts <= 2; ts++) {
        ctx.beginPath();
        ctx.moveTo(cx - ePr * 0.45 + ts * 2.2, eCy + ePr * 0.45);
        ctx.quadraticCurveTo(cx + ts * 2.5, eCy + ePr * 0.72, cx + ePr * 0.42 + ts * 1.4, eCy + ePr * 0.88);
        ctx.stroke();
      }
      // Subtle northern craters
      drawCrater(ctx, cx - ePr * 0.32, eCy - ePr * 0.35, 2.2, 'rgba(100,116,139,0.32)', 'rgba(255,255,255,0.6)');
      drawCrater(ctx, cx + ePr * 0.28, eCy - ePr * 0.42, 1.8, 'rgba(100,116,139,0.28)', 'rgba(255,255,255,0.6)');
      applySphereShading(ctx, cx, eCy, ePr, -0.32, -0.34, 'rgba(186,230,253,0.65)', 0.28);
      ctx.restore();
      ctx.restore();
      return;
    }

    // --- ALL OTHER SPHERICAL WORLDS ---
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, pr, 0, Math.PI * 2); ctx.clip();

    if (key === 'b_mercury') {
      ctx.fillStyle = '#949CA6'; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Caloris Basin + bright ray crater + craters
      drawCrater(ctx, cx + pr * 0.32, cy - pr * 0.12, pr * 0.34, 'rgba(55,60,70,0.45)', 'rgba(210,218,228,0.28)');
      for (var mi = 0; mi < 12; mi++) {
        drawCrater(ctx, cx + (rng()*1.4 - 0.7)*pr, cy + (rng()*1.4 - 0.7)*pr, 1.5 + rng()*3.2);
      }
      // Bright ejecta ray crater
      var rcx = cx - pr * 0.28, rcy = cy + pr * 0.26;
      ctx.strokeStyle = 'rgba(241,245,249,0.42)'; ctx.lineWidth = 0.7;
      for (var ra = 0; ra < 6; ra++) {
        var a2 = ra * 1.05;
        ctx.beginPath(); ctx.moveTo(rcx, rcy); ctx.lineTo(rcx + Math.cos(a2) * pr * 0.45, rcy + Math.sin(a2) * pr * 0.45); ctx.stroke();
      }
      applySphereShading(ctx, cx, cy, pr, -0.35, -0.3, 'rgba(203,213,225,0.25)', 0.62);

    } else if (key === 'b_venus') {
      var vg = ctx.createLinearGradient(cx, cy - pr, cx, cy + pr);
      vg.addColorStop(0, '#D4B475'); vg.addColorStop(0.32, '#F7E3A8'); vg.addColorStop(0.55, '#E5BC68'); vg.addColorStop(0.82, '#C89242'); vg.addColorStop(1, '#8C5B22');
      ctx.fillStyle = vg; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Iconic Venus chevron / V-shaped sulfuric cloud streaks
      ctx.strokeStyle = 'rgba(255,250,225,0.36)'; ctx.lineWidth = 2.4;
      for (var vi = -2; vi <= 2; vi++) {
        ctx.beginPath();
        ctx.moveTo(cx - pr, cy + vi * 5.5 - 3);
        ctx.quadraticCurveTo(cx + pr * 0.15, cy + vi * 4.5 + 2.5, cx + pr, cy + vi * 5.5 - 2);
        ctx.stroke();
      }
      applySphereShading(ctx, cx, cy, pr, -0.32, -0.3, 'rgba(253,224,71,0.52)', 0.44);

    } else if (key === 'b_earth') {
      // Sapphire ocean
      var eog = ctx.createRadialGradient(cx - pr * 0.3, cy - pr * 0.3, 1, cx, cy, pr);
      eog.addColorStop(0, '#38BDF8'); eog.addColorStop(0.55, '#1D4ED8'); eog.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = eog; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Stylized green/ochre continents (Americas + Europe/Africa)
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(cx - pr * 0.38, cy - pr * 0.18, pr * 0.28, pr * 0.36, -0.25, 0, Math.PI * 2);
      ctx.ellipse(cx - pr * 0.22, cy + pr * 0.32, pr * 0.18, pr * 0.30, 0.2, 0, Math.PI * 2);
      ctx.ellipse(cx + pr * 0.38, cy - pr * 0.22, pr * 0.32, pr * 0.24, 0.15, 0, Math.PI * 2);
      ctx.ellipse(cx + pr * 0.32, cy + pr * 0.16, pr * 0.24, pr * 0.34, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(217,169,89,0.75)'; // Sahara / deserts
      ctx.beginPath(); ctx.ellipse(cx + pr * 0.34, cy + pr * 0.02, pr * 0.18, pr * 0.11, 0, 0, Math.PI * 2); ctx.fill();
      // Polar ice caps
      ctx.fillStyle = 'rgba(248,250,252,0.92)';
      ctx.beginPath(); ctx.ellipse(cx, cy - pr * 0.90, pr * 0.55, pr * 0.18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, cy + pr * 0.92, pr * 0.50, pr * 0.16, 0, 0, Math.PI * 2); ctx.fill();
      // Swirling white cloud bands
      ctx.strokeStyle = 'rgba(255,255,255,0.68)'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - pr * 0.7, cy - pr * 0.05); ctx.quadraticCurveTo(cx - pr * 0.1, cy - pr * 0.28, cx + pr * 0.45, cy - pr * 0.08); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - pr * 0.4, cy + pr * 0.45); ctx.quadraticCurveTo(cx + pr * 0.15, cy + pr * 0.28, cx + pr * 0.72, cy + pr * 0.42); ctx.stroke();
      applySphereShading(ctx, cx, cy, pr, -0.36, -0.28, 'rgba(56,189,248,0.82)', 0.54);
      // Tiny golden city lights on dark eastern limb!
      ctx.fillStyle = '#FDE047';
      var cl = [[0.56, -0.12], [0.64, -0.02], [0.58, 0.16], [0.68, 0.08], [0.52, 0.28]];
      for (var ci = 0; ci < cl.length; ci++) {
        ctx.beginPath(); ctx.arc(cx + pr * cl[ci][0], cy + pr * cl[ci][1], 0.9, 0, Math.PI * 2); ctx.fill();
      }

    } else if (key === 'b_mars') {
      var mg = ctx.createRadialGradient(cx - pr * 0.25, cy - pr * 0.25, 2, cx, cy, pr);
      mg.addColorStop(0, '#F58B51'); mg.addColorStop(0.55, '#C85327'); mg.addColorStop(1, '#6E2510');
      ctx.fillStyle = mg; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Dark Syrtis Major basalt region
      ctx.fillStyle = 'rgba(78,28,15,0.52)';
      ctx.beginPath(); ctx.ellipse(cx + pr * 0.28, cy + pr * 0.10, pr * 0.30, pr * 0.22, -0.4, 0, Math.PI * 2); ctx.fill();
      // Iconic Valles Marineris canyon slash!
      ctx.strokeStyle = 'rgba(65,20,10,0.78)'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - pr * 0.48, cy + pr * 0.06); ctx.quadraticCurveTo(cx - pr * 0.08, cy + pr * 0.16, cx + pr * 0.22, cy + pr * 0.08); ctx.stroke();
      // Bright White North Polar Cap
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath(); ctx.ellipse(cx, cy - pr * 0.88, pr * 0.46, pr * 0.17, 0, 0, Math.PI * 2); ctx.fill();
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.28, 'rgba(251,146,60,0.48)', 0.50);

    } else if (key === 'b_jupiter') {
      var jg = ctx.createLinearGradient(cx, cy - pr, cx, cy + pr);
      jg.addColorStop(0.00, '#8A735B');
      jg.addColorStop(0.16, '#E8D6B7');
      jg.addColorStop(0.28, '#B8693B');
      jg.addColorStop(0.42, '#F5E7CC');
      jg.addColorStop(0.54, '#C87844');
      jg.addColorStop(0.68, '#EFE0C4');
      jg.addColorStop(0.82, '#A76A45');
      jg.addColorStop(1.00, '#6E5A49');
      ctx.fillStyle = jg; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Subtle wavy turbulent cloud band strokes
      ctx.strokeStyle = 'rgba(255,248,232,0.34)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx - pr, cy - pr * 0.12); ctx.quadraticCurveTo(cx, cy - pr * 0.04, cx + pr, cy - pr * 0.14); ctx.stroke();
      // Iconic Great Red Spot!
      ctx.fillStyle = '#B8391E';
      ctx.beginPath(); ctx.ellipse(cx + pr * 0.20, cy + pr * 0.26, pr * 0.26, pr * 0.16, -0.08, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#F8D8B4'; ctx.lineWidth = 1.0; ctx.stroke();
      applySphereShading(ctx, cx, cy, pr, -0.32, -0.28, 'rgba(253,224,171,0.28)', 0.48);

    } else if (key === 'b_neptune') {
      var ng = ctx.createRadialGradient(cx - pr * 0.25, cy - pr * 0.25, 2, cx, cy, pr);
      ng.addColorStop(0, '#60A5FA'); ng.addColorStop(0.50, '#2563EB'); ng.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = ng; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Great Dark Spot
      ctx.fillStyle = 'rgba(15,29,88,0.68)';
      ctx.beginPath(); ctx.ellipse(cx - pr * 0.18, cy + pr * 0.16, pr * 0.26, pr * 0.15, 0.08, 0, Math.PI * 2); ctx.fill();
      // High-altitude white methane cirrus streaks
      ctx.strokeStyle = 'rgba(224,242,254,0.85)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - pr * 0.44, cy + pr * 0.30); ctx.lineTo(cx + pr * 0.06, cy + pr * 0.28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + pr * 0.08, cy - pr * 0.32); ctx.lineTo(cx + pr * 0.56, cy - pr * 0.28); ctx.stroke();
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.3, 'rgba(96,165,250,0.78)', 0.46);

    } else if (key === 'b_pluto') {
      var plg = ctx.createRadialGradient(cx - pr * 0.2, cy - pr * 0.2, 2, cx, cy, pr);
      plg.addColorStop(0, '#DFC4A3'); plg.addColorStop(0.6, '#A98463'); plg.addColorStop(1, '#5B3A29');
      ctx.fillStyle = plg; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Dark reddish-brown Cthulhu Macula belt on lower-left
      ctx.fillStyle = 'rgba(84,36,24,0.72)';
      ctx.beginPath(); ctx.ellipse(cx - pr * 0.32, cy + pr * 0.30, pr * 0.48, pr * 0.26, 0.2, 0, Math.PI * 2); ctx.fill();
      // Iconic Bright Cream Heart (Tombaugh Regio)!
      ctx.fillStyle = '#F7EFE2';
      var hx = cx + pr * 0.08, hy = cy + pr * 0.06, hs = pr * 0.36;
      ctx.beginPath();
      ctx.moveTo(hx, hy + hs * 0.85);
      ctx.bezierCurveTo(hx - hs * 1.15, hy + hs * 0.15, hx - hs * 0.85, hy - hs * 0.85, hx, hy - hs * 0.22);
      ctx.bezierCurveTo(hx + hs * 0.85, hy - hs * 0.85, hx + hs * 1.15, hy + hs * 0.15, hx, hy + hs * 0.85);
      ctx.fill();
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.28, 'rgba(245,222,188,0.28)', 0.48);

    } else if (key === 'b_ceres') {
      ctx.fillStyle = '#858B94'; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      for (var cr = 0; cr < 10; cr++) {
        drawCrater(ctx, cx + (rng()*1.3 - 0.65)*pr, cy + (rng()*1.3 - 0.65)*pr, 1.8 + rng()*3.0);
      }
      // Iconic Occator Crater with blazing twin white salt deposits!
      var ox = cx + pr * 0.14, oy = cy - pr * 0.10;
      drawCrater(ctx, ox, oy, pr * 0.24, 'rgba(30,34,42,0.55)', 'rgba(195,205,215,0.35)');
      var og2 = ctx.createRadialGradient(ox, oy, 0.5, ox, oy, pr * 0.20);
      og2.addColorStop(0, '#FFFFFF'); og2.addColorStop(0.5, 'rgba(224,242,254,0.8)'); og2.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = og2; ctx.beginPath(); ctx.arc(ox, oy, pr * 0.20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(ox - 1.5, oy + 0.5, 1.8, 0, Math.PI * 2); ctx.arc(ox + 2.4, oy - 0.6, 1.1, 0, Math.PI * 2); ctx.fill();
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.3, 'rgba(203,213,225,0.25)', 0.52);

    } else if (key === 'b_eris') {
      var erg = ctx.createRadialGradient(cx - pr * 0.3, cy - pr * 0.3, 1, cx, cy, pr);
      erg.addColorStop(0, '#FFFFFF'); erg.addColorStop(0.62, '#E2E8F0'); erg.addColorStop(1, '#64748B');
      ctx.fillStyle = erg; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      applySphereShading(ctx, cx, cy, pr, -0.32, -0.32, 'rgba(186,230,253,0.72)', 0.34);

    } else if (key === 'b_makemake') {
      var mkg = ctx.createRadialGradient(cx - pr * 0.28, cy - pr * 0.28, 2, cx, cy, pr);
      mkg.addColorStop(0, '#E39A67'); mkg.addColorStop(0.55, '#B2572C'); mkg.addColorStop(1, '#5A2411');
      ctx.fillStyle = mkg; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      ctx.fillStyle = 'rgba(255,235,214,0.34)';
      ctx.beginPath(); ctx.ellipse(cx - pr * 0.1, cy - pr * 0.72, pr * 0.44, pr * 0.20, 0, 0, Math.PI * 2); ctx.fill();
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.28, 'rgba(251,146,60,0.36)', 0.48);

    } else if (key === 'b_moon') {
      ctx.fillStyle = '#CFD6DF'; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Iconic near-side dark basaltic Maria!
      ctx.fillStyle = 'rgba(72,82,96,0.68)';
      var maria = [[-0.25, -0.26, 0.32, 0.28], [0.16, -0.22, 0.24, 0.22], [0.28, 0.06, 0.24, 0.20], [0.52, -0.14, 0.14, 0.13], [-0.46, 0.10, 0.26, 0.30]];
      for (var mi2 = 0; mi2 < maria.length; mi2++) {
        ctx.beginPath(); ctx.ellipse(cx + pr * maria[mi2][0], cy + pr * maria[mi2][1], pr * maria[mi2][2], pr * maria[mi2][3], 0.2, 0, Math.PI * 2); ctx.fill();
      }
      // Bright Tycho Crater & starburst rays in south!
      var tx = cx - pr * 0.08, ty = cy + pr * 0.56;
      ctx.strokeStyle = 'rgba(255,255,255,0.68)'; ctx.lineWidth = 0.85;
      for (var tr = 0; tr < 7; tr++) {
        var ta = -2.6 + tr * 0.48;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.cos(ta) * pr * 0.62, ty + Math.sin(ta) * pr * 0.62); ctx.stroke();
      }
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(tx, ty, 2.0, 0, Math.PI * 2); ctx.fill();
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.3, 'rgba(226,232,240,0.30)', 0.48);

    } else if (key === 'b_io') {
      // Vivid yellow-mustard sulfur pizza world!
      var iog = ctx.createRadialGradient(cx - pr * 0.2, cy - pr * 0.2, 2, cx, cy, pr);
      iog.addColorStop(0, '#FEF08A'); iog.addColorStop(0.55, '#EAB308'); iog.addColorStop(1, '#A16207');
      ctx.fillStyle = iog; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Iconic Pele reddish-orange sulfur ring!
      ctx.strokeStyle = 'rgba(220,76,32,0.82)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(cx - pr * 0.30, cy + pr * 0.20, pr * 0.28, 0, Math.PI * 2); ctx.stroke();
      // White SO2 frost patches
      ctx.fillStyle = 'rgba(254,252,232,0.58)';
      ctx.beginPath(); ctx.ellipse(cx + pr * 0.14, cy - pr * 0.12, pr * 0.32, pr * 0.20, -0.3, 0, Math.PI * 2); ctx.fill();
      // Dark volcanic calderas
      var cals = [[-0.30, 0.20], [0.16, -0.26], [0.32, 0.26], [-0.08, -0.44], [0.46, -0.02], [-0.44, -0.24]];
      for (var ic2 = 0; ic2 < cals.length; ic2++) {
        ctx.fillStyle = '#1C140E';
        ctx.beginPath(); ctx.arc(cx + pr * cals[ic2][0], cy + pr * cals[ic2][1], 1.7, 0, Math.PI * 2); ctx.fill();
      }
      applySphereShading(ctx, cx, cy, pr, -0.38, -0.28, 'rgba(253,224,71,0.35)', 0.56);
      // Glowing molten lava embers on night limb!
      ctx.fillStyle = '#FF6A00';
      ctx.beginPath(); ctx.arc(cx + pr * 0.46, cy - pr * 0.02, 1.5, 0, Math.PI * 2);
      ctx.arc(cx + pr * 0.32, cy + pr * 0.26, 1.3, 0, Math.PI * 2); ctx.fill();

    } else if (key === 'b_europa') {
      var eug = ctx.createRadialGradient(cx - pr * 0.28, cy - pr * 0.28, 1, cx, cy, pr);
      eug.addColorStop(0, '#F8FAFC'); eug.addColorStop(0.65, '#E5DFD3'); eug.addColorStop(1, '#A89F91');
      ctx.fillStyle = eug; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Rusty brown chaos patch on left
      var chg = ctx.createRadialGradient(cx - pr * 0.30, cy + pr * 0.08, 1, cx - pr * 0.30, cy + pr * 0.08, pr * 0.55);
      chg.addColorStop(0, 'rgba(166,88,48,0.68)'); chg.addColorStop(1, 'rgba(166,88,48,0)');
      ctx.fillStyle = chg; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Iconic crisscrossing rusty fracture lineae!
      ctx.strokeStyle = 'rgba(154,68,34,0.78)'; ctx.lineWidth = 1.05;
      var lines = [[-0.9, -0.4, 0.9, 0.25], [-0.85, 0.38, 0.85, -0.42], [-0.5, -0.9, 0.65, 0.85], [-0.75, 0.05, 0.8, 0.52], [-0.2, 0.9, 0.72, -0.65]];
      for (var li2 = 0; li2 < lines.length; li2++) {
        var L = lines[li2];
        ctx.beginPath(); ctx.moveTo(cx + pr * L[0], cy + pr * L[1]);
        ctx.quadraticCurveTo(cx, cy + (li2 % 2 ? 2.5 : -2.5), cx + pr * L[2], cy + pr * L[3]);
        ctx.stroke();
      }
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.3, 'rgba(147,197,253,0.42)', 0.42);

    } else if (key === 'b_ganymede') {
      ctx.fillStyle = '#ACA397'; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Dark ancient Galileo Regio polygons
      ctx.fillStyle = '#574E46';
      ctx.beginPath(); ctx.ellipse(cx - pr * 0.26, cy - pr * 0.24, pr * 0.42, pr * 0.32, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + pr * 0.34, cy + pr * 0.22, pr * 0.34, pr * 0.26, 0.4, 0, Math.PI * 2); ctx.fill();
      // Pale grooved icy bands separating dark crust
      ctx.strokeStyle = 'rgba(232,226,216,0.72)'; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(cx - pr, cy + pr * 0.35); ctx.quadraticCurveTo(cx, cy - pr * 0.05, cx + pr, cy - pr * 0.35); ctx.stroke();
      // Bright starburst impact craters
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(cx + pr * 0.14, cy + pr * 0.46, 2.2, 0, Math.PI * 2); ctx.arc(cx - pr * 0.36, cy + pr * 0.24, 1.5, 0, Math.PI * 2); ctx.fill();
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.3, 'rgba(226,232,240,0.25)', 0.48);

    } else if (key === 'b_callisto') {
      ctx.fillStyle = '#4E443B'; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Iconic multi-ring Valhalla Bullseye Basin on right!
      var vx = cx + pr * 0.34, vy = cy - pr * 0.05;
      ctx.strokeStyle = 'rgba(180,168,152,0.52)'; ctx.lineWidth = 0.85;
      for (var vr = 1; vr <= 4; vr++) {
        ctx.beginPath(); ctx.arc(vx, vy, vr * pr * 0.11, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(225,216,204,0.72)'; ctx.beginPath(); ctx.arc(vx, vy, 2.0, 0, Math.PI * 2); ctx.fill();
      // Dozens of pinpoint sparkling icy white impact speckles!
      for (var sp = 0; sp < 34; sp++) {
        var sx2 = cx + (rng()*1.7 - 0.85)*pr, sy2 = cy + (rng()*1.7 - 0.85)*pr;
        ctx.fillStyle = 'rgba(248,245,238,' + (0.45 + rng()*0.5).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(sx2, sy2, 0.55 + rng()*1.05, 0, Math.PI * 2); ctx.fill();
      }
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.3, 'rgba(168,162,158,0.22)', 0.52);

    } else if (key === 'b_titan') {
      var tg = ctx.createRadialGradient(cx - pr * 0.25, cy - pr * 0.25, 2, cx, cy, pr);
      tg.addColorStop(0, '#FDBA4D'); tg.addColorStop(0.58, '#D97706'); tg.addColorStop(1, '#78350F');
      ctx.fillStyle = tg; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Darker North Polar Hood
      ctx.fillStyle = 'rgba(120,53,15,0.44)';
      ctx.beginPath(); ctx.ellipse(cx, cy - pr * 0.78, pr * 0.65, pr * 0.26, 0, 0, Math.PI * 2); ctx.fill();
      applySphereShading(ctx, cx, cy, pr, -0.32, -0.28, 'rgba(253,186,116,0.78)', 0.44);

    } else if (key === 'b_triton') {
      // Upper pinkish-beige cantaloupe terrain + vast bright south polar nitrogen cap with dark geyser streaks!
      ctx.fillStyle = '#A89E96'; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Subtle greenish-grey mid-band
      ctx.fillStyle = 'rgba(148,176,168,0.45)'; ctx.fillRect(cx - pr, cy - pr * 0.15, pr * 2, pr * 0.42);
      // Bright pinkish-cream south polar nitrogen cap
      ctx.fillStyle = '#F2DDD6';
      ctx.beginPath(); ctx.ellipse(cx, cy + pr * 0.62, pr * 1.15, pr * 0.58, 0, 0, Math.PI * 2); ctx.fill();
      // Dark wind-blown nitrogen geyser streaks on southern cap
      ctx.strokeStyle = 'rgba(68,54,48,0.68)'; ctx.lineWidth = 1.1; ctx.lineCap = 'round';
      for (var gs = -2; gs <= 2; gs++) {
        ctx.beginPath(); ctx.moveTo(cx + gs * 4.5, cy + pr * 0.56); ctx.lineTo(cx + gs * 4.5 + 3.8, cy + pr * 0.40); ctx.stroke();
      }
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.3, 'rgba(251,207,232,0.42)', 0.45);

    } else if (key === 'b_charon') {
      ctx.fillStyle = '#9EA4AD'; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 2);
      // Iconic rusty-red North Polar cap (Mordor Macula)!
      var cm = ctx.createRadialGradient(cx, cy - pr * 0.85, 2, cx, cy - pr * 0.72, pr * 0.78);
      cm.addColorStop(0, '#7C2D12'); cm.addColorStop(0.65, '#9A3412'); cm.addColorStop(1, 'rgba(154,52,18,0)');
      ctx.fillStyle = cm; ctx.fillRect(cx - pr, cy - pr, pr * 2, pr * 1.2);
      // Equatorial Serenity Chasma canyon belt
      ctx.strokeStyle = 'rgba(45,50,58,0.62)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx - pr * 0.85, cy + pr * 0.06); ctx.quadraticCurveTo(cx, cy + pr * 0.16, cx + pr * 0.85, cy - pr * 0.02); ctx.stroke();
      drawCrater(ctx, cx - pr * 0.25, cy + pr * 0.36, 2.5);
      drawCrater(ctx, cx + pr * 0.30, cy + pr * 0.28, 2.2);
      applySphereShading(ctx, cx, cy, pr, -0.34, -0.3, 'rgba(203,213,225,0.28)', 0.48);
    }

    ctx.restore(); // end sphere clip

    // Outer companion moon accents for Eris (Dysnomia) & Makemake (MK2) & Titan detached blue haze
    if (key === 'b_eris') {
      ctx.strokeStyle = 'rgba(125,211,252,0.42)'; ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.ellipse(cx, cy, pr * 1.34, pr * 0.55, -0.45, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.arc(cx + pr * 1.15, cy - pr * 0.48, 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (key === 'b_makemake') {
      ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.arc(cx + pr * 1.12, cy - pr * 0.62, 1.7, 0, Math.PI * 2); ctx.fill();
    } else if (key === 'b_titan') {
      ctx.strokeStyle = 'rgba(125,211,252,0.52)'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(cx, cy, pr + 1.5, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore(); // end medallion clip
  }

  // =========================================================================
  // 2. BESPOKE TOPOGRAPHIC RELIEF ICONS FOR ALL 14 SURFACE LANDMARKS
  // =========================================================================
  function paintSurfaceIcon(ctx, key, cx, cy, R, rng) {
    var isMars = key.indexOf('olympus') !== -1 || key.indexOf('marineris') !== -1 || key.indexOf('hellas') !== -1 || key.indexOf('jezero') !== -1 || key.indexOf('gale') !== -1 || key.indexOf('polar') !== -1;
    var rim = isMars ? 'rgba(249,115,22,0.72)' : 'rgba(148,163,184,0.72)';
    paintMedallionBase(ctx, cx, cy, R, rim, isMars ? '#3d190e' : '#252c38', isMars ? '#1a0a06' : '#0f131b', rng);

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R - 2.2, 0, Math.PI * 2); ctx.clip();

    // Base planetary terrain disc
    var bg = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, 2, cx, cy, R);
    if (isMars) {
      bg.addColorStop(0, '#D96B38'); bg.addColorStop(0.65, '#A6411F'); bg.addColorStop(1, '#591F0F');
    } else {
      bg.addColorStop(0, '#AEB7C4'); bg.addColorStop(0.65, '#788291'); bg.addColorStop(1, '#3D4450');
    }
    ctx.fillStyle = bg; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    if (key === 'sf_tranquility') {
      ctx.fillStyle = 'rgba(38,46,60,0.65)'; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      // Tiny golden Apollo 11 Lunar Module silhouette!
      ctx.strokeStyle = '#FACC15'; ctx.fillStyle = '#FACC15'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.rect(cx - 4.5, cy - 3.5, 9, 6); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - 4, cy + 2.5); ctx.lineTo(cx - 8, cy + 8);
      ctx.moveTo(cx + 4, cy + 2.5); ctx.lineTo(cx + 8, cy + 8);
      ctx.moveTo(cx, cy + 2.5); ctx.lineTo(cx, cy + 7.5); ctx.stroke();
      ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.arc(cx, cy - 5.5, 3.2, Math.PI, 0); ctx.fill();

    } else if (key === 'sf_tycho') {
      // Dramatic bright white starburst ejecta rays!
      ctx.strokeStyle = 'rgba(255,255,255,0.78)'; ctx.lineWidth = 1.25;
      for (var i = 0; i < 10; i++) {
        var a = i * 0.628 + 0.2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R * 0.92, cy + Math.sin(a) * R * 0.92); ctx.stroke();
      }
      drawCrater(ctx, cx, cy, R * 0.28, 'rgba(35,40,50,0.75)', '#F8FAFC');
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy, 2.0, 0, Math.PI * 2); ctx.fill();

    } else if (key === 'sf_copernicus') {
      var cg = ctx.createRadialGradient(cx, cy, R * 0.25, cx, cy, R * 0.78);
      cg.addColorStop(0, 'rgba(241,245,249,0.68)'); cg.addColorStop(1, 'rgba(241,245,249,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, R * 0.78, 0, Math.PI * 2); ctx.fill();
      drawCrater(ctx, cx, cy, R * 0.42, 'rgba(30,36,46,0.72)', 'rgba(241,245,249,0.75)');
      // Twin central peaks
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath(); ctx.arc(cx - 2.2, cy + 0.6, 2.1, 0, Math.PI * 2); ctx.arc(cx + 2.2, cy - 0.8, 1.8, 0, Math.PI * 2); ctx.fill();

    } else if (key === 'sf_imbrium') {
      ctx.fillStyle = '#384152'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.66, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.66, -0.3, 1.9); ctx.stroke();

    } else if (key === 'sf_procellarum') {
      ctx.fillStyle = '#323B4B';
      ctx.beginPath(); ctx.ellipse(cx - R * 0.22, cy, R * 0.75, R * 0.88, 0.15, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(226,232,240,0.45)'; ctx.lineWidth = 1.2; ctx.stroke();

    } else if (key === 'sf_crisium') {
      ctx.fillStyle = '#353E4E';
      ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.56, R * 0.44, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#F1F5F9'; ctx.lineWidth = 1.8; ctx.stroke();

    } else if (key === 'sf_clavius') {
      drawCrater(ctx, cx, cy, R * 0.62, 'rgba(35,40,50,0.68)', 'rgba(226,232,240,0.65)');
      // Iconic curving arc of 5 progressively smaller craters inside Clavius!
      var arcC = [[-0.22, 0.24, 4.4], [-0.02, 0.28, 3.6], [0.16, 0.22, 2.9], [0.28, 0.08, 2.2], [0.28, -0.08, 1.6]];
      for (var ai = 0; ai < arcC.length; ai++) {
        drawCrater(ctx, cx + R * arcC[ai][0], cy + R * arcC[ai][1], arcC[ai][2], 'rgba(20,24,32,0.78)', 'rgba(248,250,252,0.55)');
      }

    } else if (key === 'sf_spa') {
      // LOLA topographic purple-indigo-blue mega depression!
      var spg = ctx.createRadialGradient(cx, cy, 1, cx, cy, R * 0.78);
      spg.addColorStop(0, '#312E81'); spg.addColorStop(0.42, '#4F46E5'); spg.addColorStop(0.74, '#0EA5E9'); spg.addColorStop(1, '#94A3B8');
      ctx.fillStyle = spg; ctx.beginPath(); ctx.arc(cx, cy, R * 0.78, 0, Math.PI * 2); ctx.fill();

    } else if (key === 'sf_olympus') {
      // Giant shield volcano with outer scarp cliff & nested summit calderas!
      var vg2 = ctx.createRadialGradient(cx, cy, 1, cx, cy, R * 0.70);
      vg2.addColorStop(0, '#FDBA74'); vg2.addColorStop(0.55, '#C2410C'); vg2.addColorStop(0.88, '#7C2D12'); vg2.addColorStop(1, 'rgba(89,31,15,0)');
      ctx.fillStyle = vg2; ctx.beginPath(); ctx.arc(cx, cy, R * 0.70, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(45,14,6,0.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, R * 0.58, 0, Math.PI * 2); ctx.stroke();
      drawCrater(ctx, cx - 1, cy - 1, R * 0.16, '#3B1106', '#FDBA74');
      drawCrater(ctx, cx + 2.5, cy + 1.5, R * 0.11, '#2D0C04', '#FED7AA');

    } else if (key === 'sf_marineris') {
      // Dramatic jagged Grand Canyon gash slashing across Mars!
      ctx.strokeStyle = '#3B1006'; ctx.lineWidth = 5.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - R * 0.88, cy - R * 0.12);
      ctx.lineTo(cx - R * 0.35, cy + R * 0.08);
      ctx.lineTo(cx + R * 0.15, cy - R * 0.06);
      ctx.lineTo(cx + R * 0.88, cy + R * 0.14);
      ctx.stroke();
      ctx.strokeStyle = '#FDBA74'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - R * 0.86, cy - R * 0.22); ctx.lineTo(cx - R * 0.35, cy - R * 0.03); ctx.lineTo(cx + R * 0.15, cy - R * 0.17); ctx.lineTo(cx + R * 0.86, cy + R * 0.03);
      ctx.stroke();

    } else if (key === 'sf_hellas') {
      var hbg = ctx.createRadialGradient(cx, cy, 2, cx, cy, R * 0.65);
      hbg.addColorStop(0, '#FDBA74'); hbg.addColorStop(0.7, '#E07A47'); hbg.addColorStop(1, '#6E2510');
      ctx.fillStyle = hbg; ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.66, R * 0.50, 0.1, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(254,215,170,0.65)'; ctx.lineWidth = 1.2; ctx.stroke();

    } else if (key === 'sf_jezero') {
      drawCrater(ctx, cx + 2, cy, R * 0.58, 'rgba(65,20,10,0.68)', 'rgba(253,186,116,0.58)');
      // Branching ancient river delta entering from the left!
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - R * 0.82, cy - 2); ctx.quadraticCurveTo(cx - R * 0.38, cy - 1, cx - R * 0.12, cy); ctx.stroke();
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx - R * 0.22, cy); ctx.lineTo(cx + R * 0.12, cy - 6);
      ctx.moveTo(cx - R * 0.20, cy); ctx.lineTo(cx + R * 0.18, cy + 1);
      ctx.moveTo(cx - R * 0.22, cy); ctx.lineTo(cx + R * 0.08, cy + 7);
      ctx.stroke();

    } else if (key === 'sf_gale') {
      drawCrater(ctx, cx, cy, R * 0.62, 'rgba(65,20,10,0.68)', 'rgba(253,186,116,0.55)');
      // Towering layered Mount Sharp in exact center!
      var msg = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, R * 0.34);
      msg.addColorStop(0, '#FEF3C7'); msg.addColorStop(0.55, '#D97706'); msg.addColorStop(1, '#7C2D12');
      ctx.fillStyle = msg; ctx.beginPath(); ctx.arc(cx, cy, R * 0.34, 0, Math.PI * 2); ctx.fill();

    } else if (key === 'sf_polar_n') {
      // Swirling white Martian spiral ice cap!
      ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.66, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(180,68,32,0.72)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (var arm = 0; arm < 4; arm++) {
        ctx.beginPath();
        for (var t = 0; t <= 16; t++) {
          var fr = t / 16, ang2 = arm * (Math.PI * 0.5) + fr * 2.5, rad2 = fr * R * 0.64;
          var px2 = cx + Math.cos(ang2) * rad2, py2 = cy + Math.sin(ang2) * rad2;
          if (t === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
        }
        ctx.stroke();
      }
    }

    ctx.restore();
    // Subtle corner target brackets (minimalist instrument framing)
    ctx.strokeStyle = isMars ? 'rgba(253,186,116,0.65)' : 'rgba(125,211,252,0.65)';
    ctx.lineWidth = 1.1;
    var bR = R - 4.5;
    for (var q = 0; q < 4; q++) {
      var qa = q * Math.PI * 0.5 + 0.55;
      ctx.beginPath(); ctx.arc(cx, cy, bR, qa, qa + 0.45); ctx.stroke();
    }
  }

  // =========================================================================
  // 3. BESPOKE CONSTELLATION STAR-CHART MEDALLIONS (ALL 38 CONSTELLATIONS)
  // =========================================================================
  function paintConstellationIcon(ctx, item, cx, cy, R, rng) {
    var c = item.data;
    if (!c || !c.s) return;
    var isZod = c.z === 1, isOph = c.z === 2;
    var rimCol = isZod ? 'rgba(251,191,36,0.78)' : (isOph ? 'rgba(192,132,252,0.75)' : (c.hemi === 'S' ? 'rgba(45,212,191,0.68)' : 'rgba(56,189,248,0.68)'));
    paintMedallionBase(ctx, cx, cy, R, rimCol, isZod ? '#1a1528' : '#09162e', '#030712', rng);

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R - 1.5, 0, Math.PI * 2); ctx.clip();

    // Subtle Milky Way / celestial grid accent for Milky Way constellations
    if (/ori|cyg|cas|sco|sgr|cru|cen|per|car|aql|aur|cma/.test(item.key)) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.55);
      var mwg = ctx.createLinearGradient(0, -R * 0.45, 0, R * 0.45);
      mwg.addColorStop(0, 'rgba(147,197,253,0)'); mwg.addColorStop(0.5, 'rgba(147,197,253,0.16)'); mwg.addColorStop(1, 'rgba(147,197,253,0)');
      ctx.fillStyle = mwg; ctx.fillRect(-R, -R * 0.45, R * 2, R * 0.9);
      ctx.restore();
    }

    // Subtle inner reticle ring
    ctx.strokeStyle = 'rgba(148,163,184,0.14)'; ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.74, 0, Math.PI * 2); ctx.stroke();

    // True stereographic tangent-plane projection (zero polar warp on UMi/Dra/Cep/Cru!)
    var cs = c.s, pts = [], minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    var D2R = Math.PI / 180;
    var rl0 = (c.c[0] || 0) * D2R, rp0 = (c.c[1] || 0) * D2R;
    var sl0 = Math.sin(rl0), cl0 = Math.cos(rl0), sp0 = Math.sin(rp0), cp0 = Math.cos(rp0);
    for (var i = 0; i < cs.length; i++) {
      var rl = cs[i][0] * D2R, rp = cs[i][1] * D2R, cp = Math.cos(rp);
      var vx = cp * Math.cos(rl), vy = cp * Math.sin(rl), vz = Math.sin(rp);
      var sx0 = vx * sl0 - vy * cl0;
      var sy0 = -vx * sp0 * cl0 - vy * sp0 * sl0 + vz * cp0;
      var sz0 = vx * cp0 * cl0 + vy * cp0 * sl0 + vz * sp0;
      var den = Math.max(0.35, 1 + sz0);
      var x = sx0 / den, y = -sy0 / den;
      pts.push({ x: x, y: y, mag: cs[i][2], sp: cs[i][3] });
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    var span = Math.max(0.05, maxX - minX, maxY - minY);
    var sc = (R * 1.24) / span;
    var ox = cx - (minX + maxX) * 0.5 * sc;
    var oy = (cy - 2.5) - (minY + maxY) * 0.5 * sc;

    // Soft outer glow lines + crisp core constellation lines
    var lineGlow = isZod ? 'rgba(251,191,36,0.34)' : (isOph ? 'rgba(192,132,252,0.34)' : 'rgba(56,189,248,0.34)');
    var lineCore = isZod ? 'rgba(253,224,71,0.92)' : (isOph ? 'rgba(216,180,254,0.92)' : 'rgba(125,211,252,0.92)');
    for (var pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = pass === 0 ? lineGlow : lineCore;
      ctx.lineWidth = pass === 0 ? 3.2 : 1.25;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (var li = 0; li < c.l.length; li++) {
        var e = c.l[li];
        if (!pts[e[0]] || !pts[e[1]]) continue;
        ctx.moveTo(ox + pts[e[0]].x * sc, oy + pts[e[0]].y * sc);
        ctx.lineTo(ox + pts[e[1]].x * sc, oy + pts[e[1]].y * sc);
      }
      ctx.stroke();
    }

    // Special embedded deep-sky highlight inside famous constellations!
    if (item.key === 'con_ori' && pts[8]) {
      var nx = ox + pts[8].x * sc, ny = oy + pts[8].y * sc;
      var ng = ctx.createRadialGradient(nx, ny, 0.5, nx, ny, 5.5);
      ng.addColorStop(0, 'rgba(244,114,182,0.95)'); ng.addColorStop(1, 'rgba(244,114,182,0)');
      ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(nx, ny, 5.5, 0, Math.PI * 2); ctx.fill();
    } else if (item.key === 'con_and' && pts[5]) {
      var ax = ox + pts[5].x * sc, ay = oy + pts[5].y * sc;
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-0.5);
      ctx.fillStyle = 'rgba(233,213,255,0.85)'; ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 2.0, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Draw true spectral-colored stars with magnitude scaling & diffraction spikes!
    var spec = A4.SPEC_RGB || [[154,184,255],[176,202,255],[216,228,255],[248,247,255],[255,243,212],[255,210,158],[255,162,114]];
    for (var pi = 0; pi < pts.length; pi++) {
      var p = pts[pi], sx = ox + p.x * sc, sy = oy + p.y * sc;
      var rgb = spec[p.sp] || spec[2];
      var sr = Math.max(1.2, 3.1 - p.mag * 0.42);
      var sg = ctx.createRadialGradient(sx, sy, 0.2, sx, sy, sr * 2.8);
      sg.addColorStop(0, '#FFFFFF');
      sg.addColorStop(0.35, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.85)');
      sg.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, sr * 2.8, 0, Math.PI * 2); ctx.fill();
      if (p.mag < 1.35) {
        var spL = sr * 3.1;
        ctx.strokeStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.72)'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(sx - spL, sy); ctx.lineTo(sx + spL, sy); ctx.moveTo(sx, sy - spL); ctx.lineTo(sx, sy + spL); ctx.stroke();
      }
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.95, sr * 0.55), 0, Math.PI * 2); ctx.fill();
    }

    // Crisp miniature IAU 3-letter code badge at bottom of medallion (e.g., ORI, UMA, SCO)
    if (c.iau && R >= 22) {
      ctx.fillStyle = 'rgba(5,10,22,0.82)';
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx - 12, cy + R - 11.5, 24, 9.5, 4) : ctx.rect(cx - 12, cy + R - 11.5, 24, 9.5);
      ctx.fill();
      ctx.font = '800 7.5px "Astra IBM Plex Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = isZod ? '#FDE047' : '#BAE6FD';
      ctx.fillText(c.iau.toUpperCase(), cx, cy + R - 4.2);
    }
    ctx.restore();
  }

  // =========================================================================
  // 4. BESPOKE SPECTRAL STAR MEDALLIONS (ALL 26 BRIGHT STARS + POLARIS)
  // =========================================================================
  function paintStarIcon(ctx, item, cx, cy, R, rng) {
    var st = item.data || {};
    var spec = A4.SPEC_RGB || [[154,184,255],[176,202,255],[216,228,255],[248,247,255],[255,243,212],[255,210,158],[255,162,114]];
    var rgb = spec[item.sp] || spec[3];
    var col = 'rgb(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ')';
    var rgba = function (a) { return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a + ')'; };

    paintMedallionBase(ctx, cx, cy, R, rgba(0.72), '#0b1428', '#02050c', rng);

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R - 1.5, 0, Math.PI * 2); ctx.clip();

    // Polaris: Circumpolar star trail arcs + North Compass!
    if (item.key === 'st_polaris') {
      ctx.strokeStyle = 'rgba(125,211,252,0.34)'; ctx.lineWidth = 1.0;
      for (var rt = 0; rt < 4; rt++) {
        var rr = R * (0.42 + rt * 0.14);
        ctx.beginPath(); ctx.arc(cx, cy, rr, rt * 1.3, rt * 1.3 + 2.3); ctx.stroke();
      }
    }

    // Wide spectral corona glow
    var isSupergiant = (item.key === 'st_betelgeuse' || item.key === 'st_antares');
    var coreR = isSupergiant ? R * 0.36 : Math.max(R * 0.18, R * (0.30 - (st.mag || 1) * 0.03));
    var halo = ctx.createRadialGradient(cx, cy, coreR * 0.2, cx, cy, R * 0.88);
    halo.addColorStop(0, '#FFFFFF');
    halo.addColorStop(0.28, rgba(0.85));
    halo.addColorStop(0.62, rgba(0.24));
    halo.addColorStop(1, rgba(0));
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 0.88, 0, Math.PI * 2); ctx.fill();

    // Crisp tapered diffraction spikes (4 main + 4 diagonal)
    var spMain = R * (isSupergiant ? 0.68 : 0.80);
    var spDiag = spMain * 0.44;
    function drawSpike(x0, y0, len, ang, w) {
      ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang);
      var lg = ctx.createLinearGradient(-len, 0, len, 0);
      lg.addColorStop(0, rgba(0)); lg.addColorStop(0.45, rgba(0.85)); lg.addColorStop(0.5, '#FFFFFF'); lg.addColorStop(0.55, rgba(0.85)); lg.addColorStop(1, rgba(0));
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.moveTo(-len, 0); ctx.quadraticCurveTo(0, -w, len, 0); ctx.quadraticCurveTo(0, w, -len, 0); ctx.fill();
      ctx.restore();
    }
    drawSpike(cx, cy, spMain, 0, 1.5);
    drawSpike(cx, cy, spMain, Math.PI * 0.5, 1.5);
    drawSpike(cx, cy, spDiag, Math.PI * 0.25, 1.0);
    drawSpike(cx, cy, spDiag, -Math.PI * 0.25, 1.0);

    // Photosphere core (special oblate fast-spinners Achernar & Altair, binary Alpha Cen, boiling red supergiants)
    if (item.key === 'st_achernar' || item.key === 'st_altair') {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.25);
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(0, 0, coreR * 1.35, coreR * 0.78, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (item.key === 'st_alphacen') {
      // Binary pair A + B + tiny red Proxima!
      ctx.fillStyle = '#FFFBEB'; ctx.beginPath(); ctx.arc(cx - 4.2, cy - 1.5, coreR * 0.82, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(cx + 4.8, cy + 2.2, coreR * 0.62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FB7185'; ctx.beginPath(); ctx.arc(cx - 9, cy + 9, 1.5, 0, Math.PI * 2); ctx.fill();
    } else if (item.key === 'st_sirius') {
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI * 2); ctx.fill();
      // Tiny white dwarf Sirius B!
      ctx.fillStyle = '#E0F2FE'; ctx.beginPath(); ctx.arc(cx - 8.5, cy + 8.5, 1.9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(186,230,253,0.75)'; ctx.lineWidth = 0.7; ctx.stroke();
    } else if (isSupergiant) {
      var sg2 = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, coreR);
      sg2.addColorStop(0, '#FEF08A'); sg2.addColorStop(0.55, '#F97316'); sg2.addColorStop(1, '#B91C1C');
      ctx.fillStyle = sg2; ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy, coreR * 0.86, 0, Math.PI * 2); ctx.fill();
    }

    // Crisp Rank Tag (#1..#25 or N for Polaris) at bottom
    if (R >= 22) {
      var rLbl = item.key === 'st_polaris' ? 'NORTH' : ('#' + (st.rk || '?'));
      ctx.fillStyle = 'rgba(5,10,22,0.82)';
      var bw = item.key === 'st_polaris' ? 30 : 20;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx - bw * 0.5, cy + R - 11.5, bw, 9.5, 4) : ctx.rect(cx - bw * 0.5, cy + R - 11.5, bw, 9.5);
      ctx.fill();
      ctx.font = '800 7.2px "Astra IBM Plex Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = col;
      ctx.fillText(rLbl, cx, cy + R - 4.2);
    }
    ctx.restore();
  }

  // =========================================================================
  // 5. BESPOKE ASTROPHOTOGRAPHY MINIATURES FOR ALL 10 DEEP-SKY OBJECTS
  // =========================================================================
  function paintDeepSkyIcon(ctx, item, cx, cy, R, rng) {
    var k = item.key;
    var rim = (k === 'ds_m42') ? 'rgba(244,114,182,0.75)' : (k === 'ds_m31' ? 'rgba(192,132,252,0.75)' : 'rgba(56,189,248,0.72)');
    paintMedallionBase(ctx, cx, cy, R, rim, '#120d26', '#03060f', rng);

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R - 1.5, 0, Math.PI * 2); ctx.clip();

    if (k === 'ds_m45') {
      // Pleiades: 7 hot blue stars wrapped in electric-blue reflection veils!
      var sisters = [[-0.45, -0.10, 2.2], [-0.22, -0.02, 2.0], [-0.02, 0.08, 2.6], [0.16, 0.24, 2.1], [0.36, 0.22, 2.3], [0.38, -0.02, 2.0], [0.18, -0.04, 1.7]];
      for (var i = 0; i < sisters.length; i++) {
        var sx = cx + R * sisters[i][0], sy = cy + R * sisters[i][1];
        var vg = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, 8.5);
        vg.addColorStop(0, 'rgba(186,230,253,0.92)'); vg.addColorStop(0.45, 'rgba(56,189,248,0.42)'); vg.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(sx, sy, 8.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(sx, sy, sisters[i][2] * 0.72, 0, Math.PI * 2); ctx.fill();
      }

    } else if (k === 'ds_m42') {
      // Orion Nebula: Winged magenta-pink & cyan-teal emission cloud + Trapezium core!
      var w1 = ctx.createRadialGradient(cx, cy, 1, cx, cy, R * 0.84);
      w1.addColorStop(0, 'rgba(255,245,255,0.96)'); w1.addColorStop(0.28, 'rgba(244,114,182,0.78)');
      w1.addColorStop(0.62, 'rgba(124,58,237,0.42)'); w1.addColorStop(1, 'rgba(30,27,75,0)');
      ctx.fillStyle = w1; ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.82, R * 0.62, -0.3, 0, Math.PI * 2); ctx.fill();
      var w2 = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx - 2, cy - 2, R * 0.48);
      w2.addColorStop(0, 'rgba(186,230,253,0.95)'); w2.addColorStop(0.55, 'rgba(56,189,248,0.45)'); w2.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = w2; ctx.beginPath(); ctx.arc(cx - 2, cy - 2, R * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(cx - 1.5, cy - 1.5, 1.3, 0, Math.PI * 2); ctx.arc(cx + 1.5, cy - 0.5, 1.1, 0, Math.PI * 2); ctx.arc(cx, cy + 1.8, 1.1, 0, Math.PI * 2); ctx.fill();

    } else if (k === 'ds_m31') {
      // Andromeda Galaxy: Tilted golden-cored spiral with blue-violet spiral arms + M32 & M110!
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.52);
      var gg = ctx.createRadialGradient(0, 0, 1, 0, 0, R * 0.88);
      gg.addColorStop(0, '#FFFDF2'); gg.addColorStop(0.25, 'rgba(253,224,171,0.86)');
      gg.addColorStop(0.58, 'rgba(167,139,250,0.44)'); gg.addColorStop(1, 'rgba(76,29,149,0)');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.ellipse(0, 0, R * 0.88, R * 0.34, 0, 0, Math.PI * 2); ctx.fill();
      // Spiral dust lane arcs
      ctx.strokeStyle = 'rgba(224,231,255,0.52)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(0, 0, R * 0.58, R * 0.18, 0, 0.2, 2.7); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, R * 0.58, R * 0.18, 0, 3.3, 5.9); ctx.stroke();
      // Satellite galaxies M32 & M110
      ctx.fillStyle = 'rgba(254,243,199,0.88)';
      ctx.beginPath(); ctx.ellipse(-R * 0.12, -R * 0.42, 3.6, 2.2, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(R * 0.18, R * 0.28, 2.0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

    } else if (k === 'ds_lmc' || k === 'ds_smc') {
      var isL = (k === 'ds_lmc');
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(isL ? -0.3 : 0.45);
      var cg2 = ctx.createRadialGradient(0, 0, 1, 0, 0, R * 0.72);
      cg2.addColorStop(0, 'rgba(224,242,254,0.86)'); cg2.addColorStop(0.55, 'rgba(129,140,248,0.34)'); cg2.addColorStop(1, 'rgba(49,46,129,0)');
      ctx.fillStyle = cg2; ctx.beginPath(); ctx.ellipse(0, 0, R * (isL ? 0.74 : 0.58), R * (isL ? 0.42 : 0.28), 0, 0, Math.PI * 2); ctx.fill();
      if (isL) {
        // Rosy Tarantula Nebula knot!
        var tg2 = ctx.createRadialGradient(R * 0.28, -R * 0.10, 0.5, R * 0.28, -R * 0.10, 5.5);
        tg2.addColorStop(0, '#F472B6'); tg2.addColorStop(1, 'rgba(244,114,182,0)');
        ctx.fillStyle = tg2; ctx.beginPath(); ctx.arc(R * 0.28, -R * 0.10, 5.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

    } else if (k === 'ds_hyades') {
      // V-shaped open cluster with bright orange Aldebaran!
      var vPts = [[-0.45, -0.35], [-0.20, -0.10], [0.02, 0.22], [0.24, -0.05], [0.45, -0.32], [-0.08, -0.26], [0.15, -0.24]];
      ctx.strokeStyle = 'rgba(253,224,171,0.32)'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.moveTo(cx - R * 0.45, cy - R * 0.35); ctx.lineTo(cx + R * 0.02, cy + R * 0.22); ctx.lineTo(cx + R * 0.45, cy - R * 0.32); ctx.stroke();
      for (var vi = 0; vi < vPts.length; vi++) {
        ctx.fillStyle = vi === 4 ? '#FB923C' : '#F8FAFC';
        ctx.beginPath(); ctx.arc(cx + R * vPts[vi][0], cy + R * vPts[vi][1], vi === 4 ? 3.2 : 1.7, 0, Math.PI * 2); ctx.fill();
      }

    } else if (k === 'ds_dbl') {
      // Twin side-by-side sparkling jewel clusters!
      var centers = [cx - R * 0.34, cx + R * 0.34];
      for (var c2 = 0; c2 < 2; c2++) {
        var bx = centers[c2];
        var dg = ctx.createRadialGradient(bx, cy, 1, bx, cy, R * 0.42);
        dg.addColorStop(0, 'rgba(186,230,253,0.68)'); dg.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(bx, cy, R * 0.42, 0, Math.PI * 2); ctx.fill();
        for (var j = 0; j < 14; j++) {
          var ang = rng() * Math.PI * 2, rr = rng() * R * 0.34;
          ctx.fillStyle = j === 0 ? '#FB7185' : (j % 3 === 0 ? '#93C5FD' : '#FFFFFF');
          ctx.beginPath(); ctx.arc(bx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, 0.8 + rng() * 1.1, 0, Math.PI * 2); ctx.fill();
        }
      }

    } else if (k === 'ds_m44') {
      // Beehive Cluster: rich scattered golden & blue diamond swarm!
      for (var b = 0; b < 28; b++) {
        var ang2 = rng() * Math.PI * 2, rr2 = Math.sqrt(rng()) * R * 0.72;
        ctx.fillStyle = b % 4 === 0 ? '#FDE047' : (b % 3 === 0 ? '#BAE6FD' : '#FFFFFF');
        ctx.beginPath(); ctx.arc(cx + Math.cos(ang2) * rr2, cy + Math.sin(ang2) * rr2, 0.8 + rng() * 1.35, 0, Math.PI * 2); ctx.fill();
      }

    } else {
      // Globular clusters (Omega Centauri & M13): blazing dense stellar core + hundreds of radial pinpoints!
      var isOm = (k === 'ds_omega');
      var gbg = ctx.createRadialGradient(cx, cy, 1, cx, cy, R * (isOm ? 0.78 : 0.68));
      gbg.addColorStop(0, '#FFFFFF');
      gbg.addColorStop(0.32, isOm ? 'rgba(254,240,138,0.85)' : 'rgba(186,230,253,0.85)');
      gbg.addColorStop(0.7, isOm ? 'rgba(251,191,36,0.22)' : 'rgba(99,102,241,0.24)');
      gbg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gbg; ctx.beginPath(); ctx.arc(cx, cy, R * 0.8, 0, Math.PI * 2); ctx.fill();
      for (var g2 = 0; g2 < (isOm ? 64 : 46); g2++) {
        var ag = rng() * Math.PI * 2, dr = Math.pow(rng(), 1.6) * R * 0.72;
        ctx.fillStyle = g2 % 3 === 0 ? '#FEF08A' : '#FFFFFF';
        ctx.beginPath(); ctx.arc(cx + Math.cos(ag) * dr, cy + Math.sin(ag) * dr, 0.55 + rng() * 0.9, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Crisp catalog code tag at bottom (M31, M42, M45, M13, LMC...)
    if (item.data && item.data.code && R >= 22) {
      var code = item.data.code.replace('NGC 869/884', 'DBL').replace('NGC 5139', 'ω Cen');
      ctx.fillStyle = 'rgba(5,10,22,0.82)';
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx - 15, cy + R - 11.5, 30, 9.5, 4) : ctx.rect(cx - 15, cy + R - 11.5, 30, 9.5);
      ctx.fill();
      ctx.font = '800 7.2px "Astra IBM Plex Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#E9D5FF';
      ctx.fillText(code, cx, cy + R - 4.2);
    }
    ctx.restore();
  }

  // --- LOCKED SILHOUETTE MEDALLION (Mysterious, Classy, Inviting) ---
  function paintLockedIcon(ctx, item, cx, cy, R) {
    paintMedallionBase(ctx, cx, cy, R, 'rgba(148,163,184,0.26)', '#0f172a', '#060a14', null);
    ctx.save();
    ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.lineWidth = 1.0;
    if (ctx.setLineDash) ctx.setLineDash([2.5, 2.5]);
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.54, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.font = '800 ' + Math.round(R * 0.62) + 'px "Astra IBM Plex Sans", system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(148,163,184,0.44)';
    ctx.fillText('?', cx, cy + 1);
  }

  A4.paintCollectionBadge = function (canvas, item, unlocked, sizePx) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(2, root.devicePixelRatio || 1);
    var S = sizePx || 56;
    canvas.width = Math.round(S * dpr);
    canvas.height = Math.round(S * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, S, S);
    var cx = S * 0.5, cy = S * 0.5, R = S * 0.46;

    if (!unlocked) {
      paintLockedIcon(ctx, item, cx, cy, R);
      return;
    }

    var rng = makeRng(item.key || 'astra');
    if (item.kind === 'world') paintWorldIcon(ctx, item.key, cx, cy, R, rng);
    else if (item.kind === 'surface') paintSurfaceIcon(ctx, item.key, cx, cy, R, rng);
    else if (item.skyKind === 'con') paintConstellationIcon(ctx, item, cx, cy, R, rng);
    else if (item.skyKind === 'star') paintStarIcon(ctx, item, cx, cy, R, rng);
    else paintDeepSkyIcon(ctx, item, cx, cy, R, rng);
  };

  // =========================================================================
  // 6. ACHIEVEMENTS CATALOG (18 AWARDS) + BESPOKE HERALDIC EMBLEM ENGINE
  // =========================================================================
  var TIER_PALETTE = {
    bronze: { bg1: '#3b2012', bg2: '#140a05', rim1: '#FDBA74', rim2: '#9A3412', acc: '#FB923C', label: T('tier_bronze','Bronze') },
    silver: { bg1: '#1e293b', bg2: '#090e1a', rim1: '#F8FAFC', rim2: '#64748B', acc: '#93C5FD', label: T('tier_silver','Silver') },
    gold:   { bg1: '#3a2709', bg2: '#120b03', rim1: '#FEF08A', rim2: '#B45309', acc: '#FACC15', label: T('tier_gold','Gold')   },
    mythic: { bg1: '#2e1065', bg2: '#08051a', rim1: '#E879F9', rim2: '#38BDF8', acc: '#F0ABFC', label: T('tier_mythic','Mythic') }
  };

  A4.ACHIEVEMENTS = [
    { id: 'first_light', tier: 'bronze', xp: 25,  en: 'First Light',           ru: '', descEn: 'Complete your first astronomy review',        descRu: '', goal: 1  },
    { id: 'streak_5',    tier: 'bronze', xp: 30,  en: 'Solar Flare',           ru: '', descEn: 'Reach a 5-answer streak',                     descRu: '', goal: 5  },
    { id: 'streak_15',   tier: 'gold',   xp: 100, en: 'Supernova',             ru: '', descEn: 'Reach a 15-answer streak',                    descRu: '', goal: 15 },
    { id: 'bullseye',    tier: 'silver', xp: 50,  en: 'Laser Pinpoint',        ru: '', descEn: 'Score 950+ on a 3D Pinpoint card',            descRu: '', goal: 950 },
    { id: 'sniper_5',    tier: 'gold',   xp: 90,  en: 'Orbital Cartographer',  ru: '', descEn: 'Score 850+ on 5 Pinpoint challenges',         descRu: '', goal: 5  },
    { id: 'star_weaver', tier: 'bronze', xp: 35,  en: 'Star Weaver',           ru: '', descEn: 'Complete a Connect-the-Stars puzzle',         descRu: '', goal: 1  },
    { id: 'architect',   tier: 'gold',   xp: 100, en: 'Celestial Architect',   ru: '', descEn: 'Complete 10 Connect-the-Stars puzzles',       descRu: '', goal: 10 },
    { id: 'orrery_5',    tier: 'bronze', xp: 35,  en: 'Orrery Pilot',          ru: '', descEn: 'Locate 5 worlds in the 3D Solar System',      descRu: '', goal: 5  },
    { id: 'inner_4',     tier: 'bronze', xp: 40,  en: 'Rocky Worlds',          ru: '', descEn: 'Discover Mercury, Venus, Earth & Mars',       descRu: '', goal: 4  },
    { id: 'giants_4',    tier: 'silver', xp: 60,  en: 'Lords of the Rim',      ru: '', descEn: 'Discover Jupiter, Saturn, Uranus & Neptune',  descRu: '', goal: 4  },
    { id: 'solar_9',     tier: 'silver', xp: 75,  en: 'System Explorer',       ru: '', descEn: 'Discover the Sun & all 8 Planets',            descRu: '', goal: 9  },
    { id: 'dwarfs_5',    tier: 'silver', xp: 70,  en: 'Kuiper Belt Hunter',    ru: '', descEn: 'Discover all 5 Dwarf Planets incl. Haumea',   descRu: '', goal: 5  },
    { id: 'moons_10',    tier: 'gold',   xp: 90,  en: 'Moon Voyager',          ru: '', descEn: 'Discover all 10 Solar System Moons',          descRu: '', goal: 10 },
    { id: 'surface_10',  tier: 'silver', xp: 65,  en: 'Planetary Geologist',   ru: '', descEn: 'Discover 10+ Moon & Mars landmarks',          descRu: '', goal: 10 },
    { id: 'zodiac_12',   tier: 'gold',   xp: 110, en: 'Keeper of the Zodiac',  ru: '', descEn: 'Discover all 12 Zodiac constellations',       descRu: '', goal: 12 },
    { id: 'stars_15',    tier: 'silver', xp: 65,  en: 'Diamond Sky',           ru: '', descEn: 'Discover 15+ brightest stars',                descRu: '', goal: 15 },
    { id: 'deepsky_10',  tier: 'gold',   xp: 100, en: 'Deep-Sky Voyager',      ru: '', descEn: 'Discover all 10 Deep-Sky Objects',            descRu: '', goal: 10 },
    { id: 'master_80',   tier: 'mythic', xp: 250, en: 'Master of the Cosmos',  ru: '', descEn: 'Discover 80+ objects across Astra Studio',    descRu: '', goal: 80 }
  ];
  if (typeof A4_LOC !== 'undefined' && A4_LOC && A4_LOC.ach) {
    for (var _ai = 0; _ai < A4.ACHIEVEMENTS.length; _ai++) {
      var _a = A4.ACHIEVEMENTS[_ai], _tr = A4_LOC.ach[_a.id];
      if (_tr && _tr[0]) _a.ru = _tr[0];
      if (_tr && _tr[1]) _a.descRu = _tr[1];
    }
  }

  function drawTierFrame(ctx, cx, cy, R, tier, unlocked) {
    var pal = TIER_PALETTE[tier] || TIER_PALETTE.bronze;
    ctx.save();
    ctx.beginPath();
    if (tier === 'mythic') {
      // Sharp faceted 6-sided cosmic crystal hexagon
      for (var h = 0; h < 6; h++) {
        var a = h * (Math.PI / 3) - Math.PI * 0.5;
        var px = cx + Math.cos(a) * R, py = cy + Math.sin(a) * R;
        if (h === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    } else if (tier === 'gold') {
      // 12-point radiant scalloped sunburst medallion
      for (var g = 0; g < 24; g++) {
        var ag = g * (Math.PI / 12) - Math.PI * 0.5;
        var rg = (g % 2 === 0) ? R : R * 0.90;
        var gx = cx + Math.cos(ag) * rg, gy = cy + Math.sin(ag) * rg;
        if (g === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.closePath();
    } else if (tier === 'silver') {
      // Chamfered octagon shield
      for (var s = 0; s < 8; s++) {
        var as = s * (Math.PI / 4) + Math.PI / 8;
        var sx = cx + Math.cos(as) * R, sy = cy + Math.sin(as) * R;
        if (s === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
    } else {
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
    }

    var bg = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    bg.addColorStop(0, unlocked ? pal.bg1 : '#141a26');
    bg.addColorStop(1, unlocked ? pal.bg2 : '#080b12');
    ctx.fillStyle = bg; ctx.fill();

    var rim = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    rim.addColorStop(0, unlocked ? pal.rim1 : '#475569');
    rim.addColorStop(1, unlocked ? pal.rim2 : '#1e293b');
    ctx.strokeStyle = rim; ctx.lineWidth = tier === 'mythic' ? 2.2 : 1.8; ctx.stroke();

    // Inner subtle ring
    ctx.strokeStyle = unlocked ? 'rgba(255,255,255,0.16)' : 'rgba(148,163,184,0.10)';
    ctx.lineWidth = 0.85;
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.77, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    return pal;
  }

  A4.paintAchievementBadge = function (canvas, ach, unlocked, sizePx) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(2, root.devicePixelRatio || 1);
    var S = sizePx || 52;
    canvas.width = Math.round(S * dpr);
    canvas.height = Math.round(S * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, S, S);
    var cx = S * 0.5, cy = S * 0.5, R = S * 0.44;
    var pal = drawTierFrame(ctx, cx, cy, R, ach.tier, unlocked);

    ctx.save();
    if (!unlocked) ctx.globalAlpha = 0.34;
    var id = ach.id, u = R * 0.60;

    if (id === 'first_light') {
      // Brass telescope + golden star
      ctx.strokeStyle = pal.rim1; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - u * 0.1, cy + u * 0.15); ctx.lineTo(cx - u * 0.45, cy + u * 0.85);
      ctx.moveTo(cx - u * 0.1, cy + u * 0.15); ctx.lineTo(cx + u * 0.25, cy + u * 0.85); ctx.stroke();
      ctx.save(); ctx.translate(cx - u * 0.08, cy + u * 0.05); ctx.rotate(-0.62);
      ctx.fillStyle = pal.acc; ctx.fillRect(-u * 0.65, -2.5, u * 1.25, 5.2);
      ctx.fillStyle = '#FEF08A'; ctx.fillRect(u * 0.48, -3.4, 3.2, 7);
      ctx.restore();
      ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(cx + u * 0.68, cy - u * 0.62, 2.5, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'streak_5') {
      // Stylized solar flame crest
      var fg = ctx.createLinearGradient(cx, cy - u, cx, cy + u);
      fg.addColorStop(0, '#FEF08A'); fg.addColorStop(0.5, '#F97316'); fg.addColorStop(1, '#DC2626');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(cx, cy - u * 0.95);
      ctx.bezierCurveTo(cx + u * 0.85, cy - u * 0.1, cx + u * 0.72, cy + u * 0.88, cx, cy + u * 0.88);
      ctx.bezierCurveTo(cx - u * 0.72, cy + u * 0.88, cx - u * 0.85, cy - u * 0.1, cx, cy - u * 0.95);
      ctx.fill();
      ctx.fillStyle = '#FFFCE0';
      ctx.beginPath(); ctx.ellipse(cx, cy + u * 0.32, u * 0.28, u * 0.38, 0, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'streak_15') {
      // Exploding Supernova shockwave + diamond core
      ctx.strokeStyle = 'rgba(253,224,71,0.65)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.85, 0, Math.PI * 2); ctx.stroke();
      for (var r2 = 0; r2 < 8; r2++) {
        var ar = r2 * (Math.PI / 4);
        ctx.strokeStyle = r2 % 2 ? '#F97316' : '#FEF08A'; ctx.lineWidth = r2 % 2 ? 1.4 : 2.1;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ar) * u * 0.95, cy + Math.sin(ar) * u * 0.95); ctx.stroke();
      }
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy, u * 0.30, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'bullseye') {
      // Precision glowing cyan/gold laser reticle
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.78, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.42, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - u * 1.02, cy); ctx.lineTo(cx - u * 0.25, cy); ctx.moveTo(cx + u * 0.25, cy); ctx.lineTo(cx + u * 1.02, cy);
      ctx.moveTo(cx, cy - u * 1.02); ctx.lineTo(cx, cy - u * 0.25); ctx.moveTo(cx, cy + u * 0.25); ctx.lineTo(cx, cy + u * 1.02);
      ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(cx, cy, 3.0, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'sniper_5') {
      // Orbital cartography wireframe globe + scanning arc
      ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.68, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, u * 0.34, u * 0.68, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - u * 0.68, cy); ctx.lineTo(cx + u * 0.68, cy); ctx.stroke();
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(cx, cy, u * 0.98, u * 0.32, -0.45, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(cx + u * 0.78, cy - u * 0.40, 2.5, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'star_weaver') {
      // Glowing W constellation thread
      var wp = [[-0.82, -0.25], [-0.40, 0.42], [0, -0.05], [0.42, 0.45], [0.82, -0.30]];
      ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 1.8; ctx.lineJoin = 'round';
      ctx.beginPath();
      for (var w = 0; w < wp.length; w++) {
        var wx = cx + wp[w][0] * u, wy = cy + wp[w][1] * u;
        if (w === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
      for (var w2 = 0; w2 < wp.length; w2++) {
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx + wp[w2][0] * u, cy + wp[w2][1] * u, 2.1, 0, Math.PI * 2); ctx.fill();
      }

    } else if (id === 'architect') {
      // Golden celestial dividers / compass + apex star
      ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy - u * 0.72); ctx.lineTo(cx - u * 0.58, cy + u * 0.78);
      ctx.moveTo(cx, cy - u * 0.72); ctx.lineTo(cx + u * 0.58, cy + u * 0.78); ctx.stroke();
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.arc(cx, cy - u * 0.15, u * 0.65, 0.55, Math.PI - 0.55); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy - u * 0.72, 2.8, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'orrery_5') {
      // Mini solar orrery with 3 orbiting planets
      ctx.strokeStyle = 'rgba(125,211,252,0.52)'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.ellipse(cx, cy, u * 0.96, u * 0.44, -0.25, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, u * 0.60, u * 0.28, -0.25, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(cx - u * 0.55, cy + u * 0.14, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FB923C'; ctx.beginPath(); ctx.arc(cx + u * 0.85, cy - u * 0.22, 2.8, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'inner_4') {
      // Quartet of the 4 rocky planets along an arc
      var rk = [[-0.66, 0.24, 2.6, '#94A3B8'], [-0.24, -0.18, 3.6, '#FACC15'], [0.24, -0.18, 4.0, '#38BDF8'], [0.68, 0.24, 3.2, '#F97316']];
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.arc(cx, cy + u * 0.72, u * 1.02, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
      for (var ir = 0; ir < rk.length; ir++) {
        ctx.fillStyle = rk[ir][3]; ctx.beginPath(); ctx.arc(cx + rk[ir][0] * u, cy + rk[ir][1] * u, rk[ir][2], 0, Math.PI * 2); ctx.fill();
      }

    } else if (id === 'giants_4') {
      // Majestic ringed Saturn + banded Jupiter twin crest
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(cx - u * 0.34, cy - u * 0.14, u * 0.44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FEF3C7'; ctx.fillRect(cx - u * 0.72, cy - u * 0.24, u * 0.76, 2.2);
      ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(cx + u * 0.28, cy + u * 0.22, u * 0.62, u * 0.20, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#EAB308'; ctx.beginPath(); ctx.arc(cx + u * 0.28, cy + u * 0.22, u * 0.32, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'solar_9') {
      // Concentric 8-planet system + blazing sun
      for (var sr2 = 1; sr2 <= 3; sr2++) {
        ctx.strokeStyle = 'rgba(147,197,253,0.45)'; ctx.lineWidth = 0.95;
        ctx.beginPath(); ctx.arc(cx, cy, u * (0.34 + sr2 * 0.21), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, Math.PI * 2); ctx.fill();
      var dots = [[0.4, 0.55, '#38BDF8'], [2.5, 0.76, '#F97316'], [4.6, 0.96, '#A855F7'], [5.5, 0.76, '#EAB308']];
      for (var d2 = 0; d2 < dots.length; d2++) {
        ctx.fillStyle = dots[d2][2];
        ctx.beginPath(); ctx.arc(cx + Math.cos(dots[d2][0]) * u * dots[d2][1], cy + Math.sin(dots[d2][0]) * u * dots[d2][1], 2.2, 0, Math.PI * 2); ctx.fill();
      }

    } else if (id === 'dwarfs_5') {
      // Pluto Heart + Egg-shaped ringed Haumea duo
      ctx.fillStyle = '#C2A383'; ctx.beginPath(); ctx.arc(cx - u * 0.28, cy - u * 0.14, u * 0.42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFF7ED'; ctx.beginPath(); ctx.arc(cx - u * 0.24, cy - u * 0.14, u * 0.17, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(cx + u * 0.32, cy + u * 0.30); ctx.rotate(-0.35);
      ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, u * 0.52, u * 0.18, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.ellipse(0, 0, u * 0.34, u * 0.20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

    } else if (id === 'moons_10') {
      // Luminous Crescent Moon cradling 4 colorful Galilean mini-orbs
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath(); ctx.arc(cx - 2, cy, u * 0.72, 0.4, Math.PI * 1.75);
      ctx.arc(cx + 3.5, cy - 2, u * 0.58, Math.PI * 1.65, 0.5, true); ctx.closePath(); ctx.fill();
      var gm = [[0.25, -0.32, '#FACC15'], [0.46, -0.02, '#93C5FD'], [0.36, 0.30, '#CBD5E1'], [0.12, 0.52, '#A8A29E']];
      for (var mi3 = 0; mi3 < gm.length; mi3++) {
        ctx.fillStyle = gm[mi3][2]; ctx.beginPath(); ctx.arc(cx + gm[mi3][0] * u, cy + gm[mi3][1] * u, 2.2, 0, Math.PI * 2); ctx.fill();
      }

    } else if (id === 'surface_10') {
      // Stylized Mars volcano peak + lunar crater moon
      ctx.fillStyle = '#EA580C';
      ctx.beginPath(); ctx.moveTo(cx - u * 0.85, cy + u * 0.65); ctx.lineTo(cx - u * 0.15, cy - u * 0.45); ctx.lineTo(cx + u * 0.15, cy - u * 0.45); ctx.lineTo(cx + u * 0.85, cy + u * 0.65); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FDBA74';
      ctx.beginPath(); ctx.moveTo(cx - u * 0.22, cy - u * 0.35); ctx.lineTo(cx, cy - u * 0.45); ctx.lineTo(cx + u * 0.22, cy - u * 0.35); ctx.lineTo(cx, cy - u * 0.10); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#93C5FD'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx + u * 0.45, cy - u * 0.50, 3.2, 0, Math.PI * 2); ctx.stroke();

    } else if (id === 'zodiac_12') {
      // Golden 12-star Zodiac wheel!
      ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.78, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(253,224,71,0.45)'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.46, 0, Math.PI * 2); ctx.stroke();
      for (var z = 0; z < 12; z++) {
        var za = z * (Math.PI / 6);
        ctx.fillStyle = z % 3 === 0 ? '#FFFFFF' : '#FDE047';
        ctx.beginPath(); ctx.arc(cx + Math.cos(za) * u * 0.78, cy + Math.sin(za) * u * 0.78, z % 3 === 0 ? 2.1 : 1.35, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(cx, cy, 3.0, 0, Math.PI * 2); ctx.fill();

    } else if (id === 'stars_15') {
      // Multi-spectral diamond prism of 4 colored stars (Blue, White, Gold, Red)
      var sp4 = [[0, -0.58, '#60A5FA', 3.4], [0.58, 0, '#FFFFFF', 3.2], [0, 0.58, '#FACC15', 3.2], [-0.58, 0, '#FB7185', 3.2]];
      for (var s4 = 0; s4 < sp4.length; s4++) {
        var sx4 = cx + sp4[s4][0] * u, sy4 = cy + sp4[s4][1] * u, cr4 = sp4[s4][3];
        ctx.fillStyle = sp4[s4][2];
        ctx.beginPath(); ctx.moveTo(sx4, sy4 - cr4 * 1.4); ctx.lineTo(sx4 + cr4 * 0.55, sy4 - cr4 * 0.55); ctx.lineTo(sx4 + cr4 * 1.4, sy4);
        ctx.lineTo(sx4 + cr4 * 0.55, sy4 + cr4 * 0.55); ctx.lineTo(sx4, sy4 + cr4 * 1.4); ctx.lineTo(sx4 - cr4 * 0.55, sy4 + cr4 * 0.55);
        ctx.lineTo(sx4 - cr4 * 1.4, sy4); ctx.lineTo(sx4 - cr4 * 0.55, sy4 - cr4 * 0.55); ctx.closePath(); ctx.fill();
      }

    } else if (id === 'deepsky_10') {
      // Swirling amethyst spiral galaxy
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.45);
      var gg3 = ctx.createRadialGradient(0, 0, 1, 0, 0, u * 0.92);
      gg3.addColorStop(0, '#FFFFFF'); gg3.addColorStop(0.35, '#F472B6'); gg3.addColorStop(0.7, '#7C3AED'); gg3.addColorStop(1, 'rgba(76,29,149,0)');
      ctx.fillStyle = gg3; ctx.beginPath(); ctx.ellipse(0, 0, u * 0.92, u * 0.45, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#E9D5FF'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(0, 0, u * 0.65, u * 0.25, 0, 0.1, 2.7); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, u * 0.65, u * 0.25, 0, 3.2, 5.8); ctx.stroke();
      ctx.restore();

    } else if (id === 'master_80') {
      // Mythic Prismatic Celestial Astrolabe crowned with starlight!
      var ag = ctx.createLinearGradient(cx - u, cy - u, cx + u, cy + u);
      ag.addColorStop(0, '#38BDF8'); ag.addColorStop(0.5, '#E879F9'); ag.addColorStop(1, '#FDE047');
      ctx.strokeStyle = ag; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.80, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, u * 0.80, u * 0.34, 0.55, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, u * 0.80, u * 0.34, -0.55, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.moveTo(cx, cy - 6.5); ctx.lineTo(cx + 2.2, cy - 2.2); ctx.lineTo(cx + 6.5, cy);
      ctx.lineTo(cx + 2.2, cy + 2.2); ctx.lineTo(cx, cy + 6.5); ctx.lineTo(cx - 2.2, cy + 2.2);
      ctx.lineTo(cx - 6.5, cy); ctx.lineTo(cx - 2.2, cy - 2.2); ctx.closePath(); ctx.fill();
    }

    ctx.restore();
  };
})(window);
;
/* Astra 4.0 — Orbis Studio UI, Dual Audio Engines (Web Audio SFX + Pronunciation Engine v2),
   2-Tab Gamification Dashboard & Cosmic Collection, Settings Popover & Interactive Controllers */
(function (root) {
  'use strict';

  var A4 = root.Astra4 = root.Astra4 || {};

  // --- Safe localStorage Helpers (isolated a4_* namespace) ---
  function getPref(k, def) {
    try {
      var v = root.localStorage ? root.localStorage.getItem('a4_' + k) : null;
      return v === null ? def : v;
    } catch (e) { return def; }
  }
  function setPref(k, v) {
    try { if (root.localStorage) root.localStorage.setItem('a4_' + k, String(v)); } catch (e) {}
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // --- Preferences ---
  function isFastMode() { return getPref('fast', '0') === '1'; }
  function isSoundOn() { return !isFastMode() && getPref('sound', '1') !== '0'; }
  function isHapticOn() { return getPref('haptic', '1') !== '0'; }
  function isShowRu() {
    var loc = (typeof A4_LOC !== 'undefined' && A4_LOC) ? A4_LOC : { defaultOn: 'auto', autoRe: '^(ru|uk|be|kk)' };
    if (loc.defaultOn === 'off') return false;
    var v = getPref('ru', null);
    if (v !== null) return v !== '0';
    if (loc.defaultOn === 'on') return true;
    try { return new RegExp(loc.autoRe || '^(ru|uk|be|kk)', 'i').test((navigator && (navigator.language || (navigator.languages && navigator.languages[0]))) || ''); } catch (e) { return false; }
  }
  function isTypingOn() { return getPref('typing', '1') !== '0'; }
  function isAutoRotate() { return !isFastMode() && getPref('spin', '1') !== '0'; }
  function getVoiceEngine() { return getPref('voice', 'hd') === 'offline' ? 'offline' : 'hd'; }
  function getObsLat() {
    var n = parseInt(getPref('lat', '45'), 10);
    return isNaN(n) ? 45 : n;
  }

  A4.prefs = {
    get lat() { return getObsLat(); },
    set lat(v) { setPref('lat', v); },
    get ru() { return isShowRu(); },
    set ru(v) { setPref('ru', v ? '1' : '0'); }
  };
  A4.isAutoRotate = isAutoRotate;

  // --- Monochrome Studio SVG Icons (Orbis Design Language) ---
  var SVG_ICONS = {
    gear: '<svg class="a4-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    trophy: '<svg class="a4-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    flame: '<svg class="a4-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    alert: '<svg class="a4-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    x: '<svg class="a4-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    vol: '<svg class="a4-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'
  };
  function ic(name) { return SVG_ICONS[name] || ''; }

  // =========================================================================
  // AUDIO ENGINE 1: ORBIS PROCEDURAL WEB AUDIO STUDIO SFX (0 bytes media)
  // =========================================================================
  var audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (AC) { try { audioCtx = new AC(); } catch (e) {} }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function tone(ctx, freq, startOffset, dur, vol, type, endFreq) {
    var t0 = ctx.currentTime + startOffset;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  var PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

  function playSfx(kind, stepIdx) {
    if (!isSoundOn()) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      if (kind === 'tap') {
        tone(ctx, 560, 0, 0.045, 0.045, 'sine', 420);
      } else if (kind === 'pin') {
        tone(ctx, 640, 0, 0.08, 0.065, 'triangle', 880);
      } else if (kind === 'hint') {
        tone(ctx, 740, 0, 0.14, 0.045, 'sine');
        tone(ctx, 1108.7, 0.055, 0.18, 0.04, 'sine');
      } else if (kind === 'miss') {
        tone(ctx, 195, 0, 0.13, 0.075, 'triangle', 132);
      } else if (kind === 'hit') {
        tone(ctx, 523.25, 0, 0.14, 0.065, 'sine');
        tone(ctx, 659.25, 0.065, 0.22, 0.07, 'sine');
      } else if (kind === 'step') {
        var f = PENTATONIC[Math.min(PENTATONIC.length - 1, Math.max(0, (stepIdx || 1) - 1))];
        tone(ctx, f, 0, 0.16, 0.07, 'sine');
        tone(ctx, f * 1.5, 0.04, 0.14, 0.03, 'triangle');
      } else if (kind === 'win') {
        var notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
        for (var i = 0; i < notes.length; i++) {
          tone(ctx, notes[i], i * 0.055, 0.34, 0.055, 'sine');
        }
      }
    } catch (e) {}
  }

  function vibe(kind) {
    if (!isHapticOn() || !navigator || typeof navigator.vibrate !== 'function') return;
    try {
      if (kind === 'tap' || kind === 'pin') navigator.vibrate(10);
      else if (kind === 'hint') navigator.vibrate(8);
      else if (kind === 'hit' || kind === 'step') navigator.vibrate([12, 26, 16]);
      else if (kind === 'miss') navigator.vibrate([24, 26, 16]);
      else if (kind === 'win') navigator.vibrate([14, 32, 14, 32, 26]);
    } catch (e) {}
  }

  function launchConfetti() {
    try {
      if (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    } catch (e) {}
    var old = document.getElementById('a4-confetti');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var cvs = document.createElement('canvas');
    cvs.id = 'a4-confetti';
    cvs.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99998';
    document.body.appendChild(cvs);
    var dpr = root.devicePixelRatio || 1;
    var W = root.innerWidth || 400, H = root.innerHeight || 600;
    cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr);
    var ctx = cvs.getContext('2d');
    if (!ctx) { cvs.parentNode.removeChild(cvs); return; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var colors = ['#22C55E', '#38BDF8', '#FACC15', '#F43F5E', '#A855F7', '#FB923C'];
    var parts = [], cx = W * 0.5, cy = Math.min(H * 0.42, 320);
    for (var i = 0; i < 46; i++) {
      var ang = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.15;
      var spd = 4.2 + Math.random() * 6.5;
      parts.push({
        x: cx + (Math.random() - 0.5) * 40, y: cy,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.4,
        sz: 4 + Math.random() * 4.5, rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.25, col: colors[i % colors.length], life: 1
      });
    }
    var frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, W, H);
      var alive = false;
      for (var j = 0; j < parts.length; j++) {
        var p = parts[j];
        p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.vx *= 0.985; p.rot += p.vr; p.life -= 0.017;
        if (p.life <= 0) continue;
        alive = true;
        ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.col; ctx.fillRect(-p.sz * 0.5, -p.sz * 0.3, p.sz, p.sz * 0.6);
        ctx.restore();
      }
      if (alive && frame < 95) root.requestAnimationFrame(tick);
      else if (cvs.parentNode) cvs.parentNode.removeChild(cvs);
    }
    root.requestAnimationFrame(tick);
  }

  A4.playSfx = playSfx;
  A4.vibe = vibe;

  // =========================================================================
  // AUDIO ENGINE 2: ORBIS PRONUNCIATION ENGINE V2 (HD Neural + Offline OS)
  // =========================================================================
  var activeTtsAudio = null;
  var activeTtsBtn = null;
  var activeTtsTimer = 0;
  var cachedVoices = [];

  function ensureNoReferrerMeta() {
    if (document.querySelector('meta[name="referrer"]')) return;
    try {
      var m = document.createElement('meta');
      m.name = 'referrer';
      m.content = 'no-referrer';
      (document.head || document.documentElement).appendChild(m);
    } catch (e) {}
  }

  function refreshVoices() {
    try {
      if (root.speechSynthesis && typeof root.speechSynthesis.getVoices === 'function') {
        var v = root.speechSynthesis.getVoices();
        if (v && v.length) cachedVoices = v;
      }
    } catch (e) {}
    return cachedVoices;
  }
  try {
    if (root.speechSynthesis && 'onvoiceschanged' in root.speechSynthesis) {
      root.speechSynthesis.onvoiceschanged = refreshVoices;
    }
    refreshVoices();
  } catch (e) {}

  function cleanTtsText(raw, langCode) {
    var s = String(raw || '').trim();
    if (!s) return '';
    if (s.indexOf('/') >= 0) s = s.split('/')[0].trim();
    var stripped = s.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
    if (stripped.length >= 2) s = stripped;
    s = s.replace(/\s*·\s*/g, ', ');
    if (String(langCode || 'en').indexOf('en') === 0) s = s.replace(/\u2019/g, "'");
    return s.trim();
  }

  function resolveTtsLang(lang) {
    var l = String(lang || 'en').toLowerCase().replace('_', '-');
    if (l === 'en' || l.indexOf('en-') === 0) return { code: 'en', bcp47: 'en-US' };
    if (typeof A4_LOC !== 'undefined' && A4_LOC && A4_LOC.code && l === String(A4_LOC.code).toLowerCase()) {
      return { code: l, bcp47: A4_LOC.bcp47 || (l + '-' + l.toUpperCase()) };
    }
    var map = { ru: 'ru-RU', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', cs: 'cs-CZ', pl: 'pl-PL', pt: 'pt-BR', it: 'it-IT', zh: 'zh-CN', uk: 'uk-UA', nl: 'nl-NL', sv: 'sv-SE' };
    var p = l.split('-')[0];
    return { code: p, bcp47: l.indexOf('-') > 0 ? l : (map[p] || (p + '-' + p.toUpperCase())) };
  }

  function pickBestOfflineVoice(langObj) {
    var voices = refreshVoices();
    if (!voices || !voices.length) return null;
    var wantPrefix = langObj.code;
    var wantFull = langObj.bcp47.toLowerCase();
    var best = null, bestScore = -9999;
    for (var i = 0; i < voices.length; i++) {
      var v = voices[i];
      var vl = String(v.lang || '').toLowerCase().replace('_', '-');
      if (vl.indexOf(wantPrefix) !== 0) continue;
      var nm = String(v.name || '').toLowerCase();
      var sc = 0;
      if (vl === wantFull) sc += 28;
      else if (wantPrefix === 'en' && vl === 'en-gb') sc += 22;
      if (/natural|neural|online|wavenet|google|premium|enhanced|siri/.test(nm)) sc += 120;
      if (wantPrefix === 'ru') {
        if (/svetlana|dmitry|milena|katya|yuri|dariya/.test(nm)) sc += 55;
        if (/irina|pavel/.test(nm)) sc -= 25;
      } else if (wantPrefix === 'en') {
        if (/aria|jenny|guy|ana|andrew|emma|brian|samantha|ava|allison|daniel|karen|serena|alex/.test(nm)) sc += 55;
        if (/david|zira|mark|hazel|george|susan/.test(nm)) sc -= 25;
      }
      if (v.localService) sc += 5;
      if (sc > bestScore) { bestScore = sc; best = v; }
    }
    return best;
  }

  function stopAllTTS() {
    if (activeTtsTimer) { clearTimeout(activeTtsTimer); activeTtsTimer = 0; }
    if (activeTtsAudio) {
      try {
        activeTtsAudio.onended = activeTtsAudio.onerror = activeTtsAudio.onplaying = null;
        activeTtsAudio.pause();
        activeTtsAudio.src = '';
      } catch (e) {}
      activeTtsAudio = null;
    }
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) {}
    if (activeTtsBtn) {
      activeTtsBtn.classList.remove('is-speaking', 'is-loading', 'is-err');
      activeTtsBtn = null;
    }
  }

  function speakOffline(text, langObj, btn) {
    var synth = root.speechSynthesis;
    if (!synth || typeof root.SpeechSynthesisUtterance !== 'function') {
      if (btn) {
        btn.classList.remove('is-loading', 'is-speaking');
        btn.classList.add('is-err');
        setTimeout(function () { btn.classList.remove('is-err'); }, 750);
      }
      return;
    }
    var voice = pickBestOfflineVoice(langObj);
    if (!voice) {
      if (btn) {
        btn.classList.remove('is-loading', 'is-speaking');
        btn.classList.add('is-err');
        btn.title = (T('tts_no_voice_pre','Offline: no') + ' ' + langObj.code.toUpperCase() + (T('tts_no_voice_post','') ? ' ' + T('tts_no_voice_post','') : '')).trim();
        setTimeout(function () { btn.classList.remove('is-err'); }, 850);
      }
      return;
    }
    try {
      synth.cancel();
      var u = new root.SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang || langObj.bcp47;
      u.rate = langObj.code === 'en' ? 0.94 : 0.98;
      u.pitch = 1.0;
      if (btn) { btn.classList.remove('is-loading'); btn.classList.add('is-speaking'); }
      u.onend = u.onerror = function () {
        if (btn) btn.classList.remove('is-speaking', 'is-loading');
        if (activeTtsBtn === btn) activeTtsBtn = null;
      };
      synth.speak(u);
    } catch (err) {
      if (btn) btn.classList.remove('is-speaking', 'is-loading');
    }
  }

  function buildOnlineTtsUrls(text, langObj) {
    var q = encodeURIComponent(text);
    var tl = encodeURIComponent(langObj.code);
    var list = [
      'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + tl + '&q=' + q,
      'https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=' + tl + '&q=' + q
    ];
    if (langObj.code === 'en') {
      list.splice(1, 0, 'https://dict.youdao.com/dictvoice?type=2&audio=' + q);
    }
    return list;
  }

  function speakHD(text, langObj, btn) {
    var cache = root.__a4TtsOkUrl = root.__a4TtsOkUrl || {};
    var cacheKey = langObj.code + ':' + text;
    var urls = buildOnlineTtsUrls(text, langObj);
    if (cache[cacheKey]) {
      urls = [cache[cacheKey]].concat(urls.filter(function (u) { return u !== cache[cacheKey]; }));
    }
    var idx = 0;
    function tryNext() {
      if (activeTtsBtn !== btn) return;
      if (idx >= urls.length) { speakOffline(text, langObj, btn); return; }
      var url = urls[idx++];
      var settled = false;
      var audio = new Audio();
      audio.preload = 'auto';
      activeTtsAudio = audio;

      function fail() {
        if (settled || activeTtsBtn !== btn) return;
        settled = true;
        if (activeTtsTimer) { clearTimeout(activeTtsTimer); activeTtsTimer = 0; }
        try { audio.onended = audio.onerror = audio.onplaying = null; audio.pause(); audio.src = ''; } catch (e) {}
        tryNext();
      }
      activeTtsTimer = setTimeout(fail, 2400);

      audio.onplaying = function () {
        if (settled || activeTtsBtn !== btn) return;
        if (activeTtsTimer) { clearTimeout(activeTtsTimer); activeTtsTimer = 0; }
        cache[cacheKey] = url;
        if (btn) { btn.classList.remove('is-loading'); btn.classList.add('is-speaking'); }
      };
      audio.onended = function () {
        settled = true;
        if (activeTtsTimer) { clearTimeout(activeTtsTimer); activeTtsTimer = 0; }
        if (btn) btn.classList.remove('is-speaking', 'is-loading');
        if (activeTtsBtn === btn) { activeTtsBtn = null; activeTtsAudio = null; }
      };
      audio.onerror = fail;

      try {
        audio.src = url;
        var p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(fail);
      } catch (e) { fail(); }
    }
    tryNext();
  }

  function speakText(raw, lang, btn) {
    ensureNoReferrerMeta();
    var langObj = resolveTtsLang(lang);
    var text = cleanTtsText(raw, langObj.code);
    if (!text) return;
    if (activeTtsBtn === btn) { stopAllTTS(); return; }
    stopAllTTS();
    activeTtsBtn = btn;
    if (btn) btn.classList.add('is-loading');
    if (getVoiceEngine() === 'offline') speakOffline(text, langObj, btn);
    else speakHD(text, langObj, btn);
  }
  A4.speakText = speakText;
  A4.stopTTS = stopAllTTS;

  // =========================================================================
  // GAMIFICATION STATE, RANKS, HARD ITEMS & COSMIC COLLECTION
  // =========================================================================
  var RANKS = [
    { min: 0,    name: 'Stargazer',        ru: '' },
    { min: 150,  name: 'Sky Scout',        ru: '' },
    { min: 400,  name: 'Navigator',        ru: '' },
    { min: 850,  name: 'Orbital Pilot',    ru: '' },
    { min: 1500, name: 'Astrophysicist',   ru: '' },
    { min: 2500, name: 'Cosmic Master',    ru: '' }
  ];
  if (typeof A4_LOC !== 'undefined' && A4_LOC && A4_LOC.ranks) {
    for (var _ri = 0; _ri < RANKS.length; _ri++) {
      if (A4_LOC.ranks[_ri]) RANKS[_ri].ru = A4_LOC.ranks[_ri];
    }
  }

  function getRankInfo(xp) {
    var cur = RANKS[0], next = RANKS[1] || null;
    for (var i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].min) { cur = RANKS[i]; next = RANKS[i + 1] || null; }
    }
    var pct = next ? Math.min(100, Math.round(((xp - cur.min) / (next.min - cur.min)) * 100)) : 100;
    return { cur: cur, next: next, pct: pct };
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function refreshSessionDay() {
    var td = todayStr();
    if (getPref('sesDay', '') !== td) {
      setPref('sesDay', td);
      setPref('sesTot', '0');
      setPref('sesOk', '0');
    }
  }

  function readJsonPref(key, fallback) {
    try {
      var raw = getPref(key, '');
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : fallback;
    } catch (e) { return fallback; }
  }
  function writeJsonPref(key, obj) {
    try { setPref(key, JSON.stringify(obj)); } catch (e) {}
  }

  function readWrongMap() { return readJsonPref('wrongMap', {}); }
  function writeWrongMap(m) { writeJsonPref('wrongMap', m); }

  function readCollection() { return readJsonPref('collection', {}); }
  function writeCollection(m) { writeJsonPref('collection', m); }
  function readAchievements() { return readJsonPref('achievements', {}); }
  function writeAchievements(m) { writeJsonPref('achievements', m); }

  function getCardMeta(cardRoot) {
    if (!cardRoot) return { key: '', kind: '', label: '', ru: '' };
    return {
      key: (cardRoot.getAttribute('data-item-key') || '').trim(),
      kind: (cardRoot.getAttribute('data-item-kind') || '').trim(),
      label: (cardRoot.getAttribute('data-item-label') || '').trim(),
      ru: (cardRoot.getAttribute('data-item-ru') || '').trim()
    };
  }

  function unlockCollectible(key, kind, label, ru) {
    if (!key) return false;
    var validKind = (kind === 'world' || kind === 'surface' || kind === 'sky');
    if (!validKind) return false;
    var col = readCollection();
    if (col[key]) return false;
    col[key] = { k: kind, l: label || key, r: ru || '', ts: Date.now() };
    writeCollection(col);
    return true;
  }

  // --- Full Cosmic Catalog (112 collectibles: 24 Worlds + 14 Surface + 38 Cons + 26 Stars + 10 DeepSky) ---
  function buildCatalog() {
    var items = [];
    if (typeof A4_BODIES !== 'undefined') {
      var bids = Object.keys(A4_BODIES);
      for (var i = 0; i < bids.length; i++) {
        var b = A4_BODIES[bids[i]];
        items.push({ key: b.id, kind: 'world', subKind: b.cat || 'planet', label: b.en, ru: b.ru, col: b.col || '#38BDF8', ring: !!b.ring, selfLit: !!b.selfLit, hook: b.hookEn, hookRu: b.hookRu, data: b });
      }
    }
    if (typeof A4_SURFACE !== 'undefined') {
      var sids = Object.keys(A4_SURFACE);
      for (var j = 0; j < sids.length; j++) {
        var sf = A4_SURFACE[sids[j]];
        var bodyCol = (typeof A4_BODIES !== 'undefined' && A4_BODIES[sf.body]) ? A4_BODIES[sf.body].col : '#CBD5E1';
        items.push({ key: sf.id, kind: 'surface', subKind: sf.body, label: sf.en, ru: sf.ru, col: bodyCol, hook: sf.kind + ' · ' + (sf.body === 'b_mars' ? 'Mars' : 'Moon'), data: sf });
      }
    }
    if (typeof A4_CONS !== 'undefined') {
      var cids = Object.keys(A4_CONS);
      for (var k = 0; k < cids.length; k++) {
        var c = A4_CONS[cids[k]];
        items.push({ key: c.id, kind: 'sky', skyKind: 'con', label: c.en, ru: c.ru, hook: (c.z === 1 ? (T('zodiac_lbl','Zodiac') + ' · ') : '') + (c.br || ''), data: c });
      }
    }
    if (typeof A4_STARS !== 'undefined') {
      var stids = Object.keys(A4_STARS);
      for (var m = 0; m < stids.length; m++) {
        var st = A4_STARS[stids[m]];
        items.push({ key: st.id, kind: 'sky', skyKind: 'star', label: st.en, ru: st.ru, sp: st.sp, hook: st.con + ' · ' + T('mag_lbl','mag') + ' ' + st.mag + ' · ' + st.dist, data: st });
      }
    }
    if (typeof A4_DEEPSKY !== 'undefined') {
      var dids = Object.keys(A4_DEEPSKY);
      for (var n = 0; n < dids.length; n++) {
        var ds = A4_DEEPSKY[dids[n]];
        items.push({ key: ds.id, kind: 'sky', skyKind: 'ds', label: ds.en, ru: ds.ru, tp: ds.tp, hook: ds.code + ' · ' + ds.tp + ' · ' + ds.dist, data: ds });
      }
    }
    return items;
  }

  function paintCollectionBadge(canvas, item, unlocked, sizePx) {
    if (A4.paintCollectionBadge) A4.paintCollectionBadge(canvas, item, unlocked, sizePx || 56);
  }

  // --- Achievement Progress Evaluator (tracks all 18 live achievements!) ---
  function countKeys(colMap, arr) {
    var n = 0;
    for (var i = 0; i < arr.length; i++) if (colMap[arr[i]]) n++;
    return n;
  }

  function getAchievementProgress(achId) {
    var col = readCollection();
    var totRev = parseInt(getPref('totRev', getPref('sesTot', '0')), 10);
    var bestSt = Math.max(parseInt(getPref('bestStreak', '0'), 10), parseInt(getPref('streak', '0'), 10));
    var ppBest = parseInt(getPref('ppBest', '0'), 10);
    var ppHigh = parseInt(getPref('ppHighCnt', '0'), 10);
    var conWins = parseInt(getPref('connectWins', '0'), 10);
    var orrWins = parseInt(getPref('orreryWins', '0'), 10);

    if (achId === 'first_light') return Math.max(totRev, Object.keys(col).length > 0 ? 1 : 0);
    if (achId === 'streak_5' || achId === 'streak_15') return bestSt;
    if (achId === 'bullseye') return ppBest;
    if (achId === 'sniper_5') return ppHigh;
    if (achId === 'star_weaver' || achId === 'architect') return conWins;
    if (achId === 'orrery_5') return orrWins;
    if (achId === 'inner_4') return countKeys(col, ['b_mercury', 'b_venus', 'b_earth', 'b_mars']);
    if (achId === 'giants_4') return countKeys(col, ['b_jupiter', 'b_saturn', 'b_uranus', 'b_neptune']);
    if (achId === 'solar_9') return countKeys(col, ['b_sun', 'b_mercury', 'b_venus', 'b_earth', 'b_mars', 'b_jupiter', 'b_saturn', 'b_uranus', 'b_neptune']);
    if (achId === 'dwarfs_5') return countKeys(col, ['b_ceres', 'b_pluto', 'b_haumea', 'b_makemake', 'b_eris']);
    if (achId === 'moons_10') return countKeys(col, ['b_moon', 'b_phobos', 'b_io', 'b_europa', 'b_ganymede', 'b_callisto', 'b_titan', 'b_enceladus', 'b_triton', 'b_charon']);
    if (achId === 'surface_10') {
      var sn = 0; if (typeof A4_SURFACE !== 'undefined') { var sk = Object.keys(A4_SURFACE); for (var s = 0; s < sk.length; s++) if (col[sk[s]]) sn++; }
      return sn;
    }
    if (achId === 'zodiac_12') {
      var zn = 0; if (typeof A4_CONS !== 'undefined') { var ck = Object.keys(A4_CONS); for (var c = 0; c < ck.length; c++) if (A4_CONS[ck[c]].z === 1 && col[ck[c]]) zn++; }
      return zn;
    }
    if (achId === 'stars_15') {
      var stn = 0; if (typeof A4_STARS !== 'undefined') { var stk = Object.keys(A4_STARS); for (var st = 0; st < stk.length; st++) if (col[stk[st]]) stn++; }
      return stn;
    }
    if (achId === 'deepsky_10') {
      var dn = 0; if (typeof A4_DEEPSKY !== 'undefined') { var dk = Object.keys(A4_DEEPSKY); for (var d = 0; d < dk.length; d++) if (col[dk[d]]) dn++; }
      return dn;
    }
    if (achId === 'master_80') return Object.keys(col).length;
    return 0;
  }

  function showAchievementToast(ach, cardRoot) {
    if (!ach || !document.body) return;
    var old = document.getElementById('a4-ach-toast');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var toast = document.createElement('div');
    toast.id = 'a4-ach-toast';
    toast.className = 'a4-ach-toast a4-tier-' + ach.tier + (isNightTheme() ? ' a4-is-night' : '');
    toast.innerHTML =
      '<canvas class="a4-toast-cv"></canvas>' +
      '<div class="a4-toast-txt">' +
        '<div class="a4-toast-k">' + esc(T('ach_unlocked_toast','Achievement Unlocked')) + ' &middot; +' + ach.xp + ' XP</div>' +
        '<div class="a4-toast-t">' + esc(ach.en) + (isShowRu() && ach.ru ? ' &middot; ' + esc(ach.ru) : '') + '</div>' +
      '</div>';
    document.body.appendChild(toast);
    var cv = toast.querySelector('.a4-toast-cv');
    if (cv && A4.paintAchievementBadge) A4.paintAchievementBadge(cv, ach, true, 44);
    toast.addEventListener('click', function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
      openDashboardModal(cardRoot, 'achievements');
    });
    requestAnimationFrame(function () { toast.classList.add('is-in'); });
    setTimeout(function () {
      toast.classList.remove('is-in');
      setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 320);
    }, 3900);
  }

  function checkAchievements(cardRoot, silent) {
    var list = A4.ACHIEVEMENTS || [];
    if (!list.length) return [];
    var earned = readAchievements();
    var newly = [], xpBonus = 0;
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (earned[a.id]) continue;
      if (getAchievementProgress(a.id) >= a.goal) {
        earned[a.id] = { ts: Date.now(), xp: a.xp };
        newly.push(a);
        xpBonus += a.xp;
      }
    }
    if (newly.length) {
      writeAchievements(earned);
      setPref('xp', parseInt(getPref('xp', '0'), 10) + xpBonus);
      if (!silent) {
        // Show the highest-tier newly unlocked achievement toast!
        var top = newly[newly.length - 1];
        showAchievementToast(top, cardRoot);
        if (top.tier === 'gold' || top.tier === 'mythic') launchConfetti();
        playSfx('win'); vibe('win');
      }
    }
    return newly;
  }

  function recordResult(cardRoot, passed, opts) {
    opts = opts || {};
    refreshSessionDay();
    var tot = parseInt(getPref('sesTot', '0'), 10) + 1;
    var ok = parseInt(getPref('sesOk', '0'), 10) + (passed ? 1 : 0);
    var totRev = parseInt(getPref('totRev', '0'), 10) + 1;
    var st = passed ? (parseInt(getPref('streak', '0'), 10) + 1) : 0;
    var bestSt = Math.max(st, parseInt(getPref('bestStreak', '0'), 10));
    var xpGain = passed ? (opts.xp || (10 + Math.min(15, st * 2))) : 2;
    var xp = parseInt(getPref('xp', '0'), 10) + xpGain;

    setPref('sesTot', tot);
    setPref('sesOk', ok);
    setPref('totRev', totRev);
    setPref('streak', st);
    setPref('bestStreak', bestSt);
    setPref('xp', xp);

    if (opts.kind === 'connect' && passed) setPref('connectWins', parseInt(getPref('connectWins', '0'), 10) + 1);
    if (opts.kind === 'orrery' && passed) setPref('orreryWins', parseInt(getPref('orreryWins', '0'), 10) + 1);

    if (typeof opts.ppScore === 'number') {
      var ppCnt = parseInt(getPref('ppCnt', '0'), 10) + 1;
      var ppSum = parseInt(getPref('ppSum', '0'), 10) + opts.ppScore;
      var ppBest = Math.max(opts.ppScore, parseInt(getPref('ppBest', '0'), 10));
      setPref('ppCnt', ppCnt);
      setPref('ppSum', ppSum);
      setPref('ppBest', ppBest);
      if (opts.ppScore >= 850) setPref('ppHighCnt', parseInt(getPref('ppHighCnt', '0'), 10) + 1);
    }

    var meta = getCardMeta(cardRoot);
    if (meta.key) {
      var wm = readWrongMap();
      var prev = wm[meta.key] ? (wm[meta.key].c || 0) : 0;
      var next = passed ? Math.max(0, prev - 1) : (prev + 1);
      if (next > 0) wm[meta.key] = { c: next, l: meta.label || meta.key };
      else delete wm[meta.key];
      writeWrongMap(wm);
      if (passed) unlockCollectible(meta.key, meta.kind, meta.label, meta.ru);
    }
    checkAchievements(cardRoot, false);
    renderTopBarControls(cardRoot || document.querySelector('.a4'));
  }

  // =========================================================================
  // HEADER CONTROLS + MODALS (Settings Popover & 2-Tab Astra Studio Dashboard)
  // =========================================================================
  function isNightTheme() {
    var b = document.body, d = document.documentElement;
    return !!(
      (b && (b.classList.contains('nightMode') || b.classList.contains('night_mode'))) ||
      (d && (d.classList.contains('nightMode') || d.classList.contains('night_mode'))) ||
      document.querySelector('.nightMode, .night_mode')
    );
  }

  function closeOverlays() {
    var ids = ['a4-settings-pop', 'a4-dash-modal', 'a4-lightbox'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }
    if (document.body) document.body.classList.remove('a4-modal-open');
  }

  function applyCardPrefs(cardRoot) {
    var ruOn = isShowRu();
    var fastOn = isFastMode();
    var typeOn = !fastOn && isTypingOn();
    if (document.body) {
      document.body.classList.toggle('a4-hide-ru', !ruOn);
      document.body.classList.toggle('a4-fast-mode', fastOn);
    }
    var roots = cardRoot ? [cardRoot] : document.querySelectorAll('.a4');
    for (var i = 0; i < roots.length; i++) {
      roots[i].classList.toggle('a4-ru-off', !ruOn);
      roots[i].classList.toggle('a4-fast-mode', fastOn);
      roots[i].classList.toggle('a4-typing-off', !typeOn);
      var tInps = roots[i].querySelectorAll('.a4-input');
      for (var ti = 0; ti < tInps.length; ti++) {
        var ph0 = tInps[ti].getAttribute('data-ph0') || tInps[ti].getAttribute('placeholder') || '';
        if (!tInps[ti].getAttribute('data-ph0')) tInps[ti].setAttribute('data-ph0', ph0);
        tInps[ti].setAttribute('placeholder', ruOn ? ph0 : ph0.replace(/\s*\(EN or [A-Z]{2}\)/i, ''));
      }
    }
  }

  function renderTopBarControls(cardRoot) {
    if (!cardRoot) return;
    refreshSessionDay();
    var header = cardRoot.querySelector('.a4-head');
    if (!header) return;

    var rightWrap = header.querySelector('.a4-head-right');
    if (!rightWrap) {
      rightWrap = document.createElement('div');
      rightWrap.className = 'a4-head-right';
      header.appendChild(rightWrap);
    }

    var meta = getCardMeta(cardRoot);
    var wm = readWrongMap();
    var wc = (meta.key && wm[meta.key]) ? (wm[meta.key].c || 0) : 0;
    var diffEl = rightWrap.querySelector('.a4-diff-pill');
    if (wc >= 2) {
      if (!diffEl) {
        diffEl = document.createElement('span');
        diffEl.className = 'a4-diff-pill';
        diffEl.innerHTML = ic('alert') + '<span>' + esc(T('hard_badge','Hard')) + '</span>';
        rightWrap.insertBefore(diffEl, rightWrap.firstChild);
      }
    } else if (diffEl) {
      diffEl.parentNode.removeChild(diffEl);
    }

    var tot = parseInt(getPref('sesTot', '0'), 10);
    var ok = parseInt(getPref('sesOk', '0'), 10);
    var st = parseInt(getPref('streak', '0'), 10);
    var hud = rightWrap.querySelector('.a4-ses-hud');
    if (!hud) {
      hud = document.createElement('button');
      hud.type = 'button';
      hud.className = 'a4-ses-hud';
      hud.title = T('tt_dashboard','Astra Studio Dashboard & Collection');
      hud.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        playSfx('tap');
        openDashboardModal(cardRoot);
      });
      rightWrap.appendChild(hud);
    }
    var stCls = st >= 10 ? 'a4-st-hot' : (st >= 3 ? 'a4-st-warm' : '');
    hud.innerHTML = '<span>' + ok + '/' + tot + '</span><span class="a4-ses-sep">&middot;</span><span class="a4-streak-grp ' + stCls + '">' + ic('flame') + st + '</span>';

    var gear = rightWrap.querySelector('.a4-gear-btn');
    if (!gear) {
      gear = document.createElement('button');
      gear.type = 'button';
      gear.className = 'a4-gear-btn';
      gear.title = T('settings_title', 'Astra Settings');
      gear.setAttribute('aria-label', T('settings_title','Astra Settings'));
      gear.innerHTML = ic('gear');
      gear.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        playSfx('tap');
        openSettingsModal(cardRoot);
      });
      rightWrap.appendChild(gear);
    }
  }

  function openSettingsModal(cardRoot) {
    if (document.getElementById('a4-settings-pop')) { closeOverlays(); return; }
    closeOverlays();

    var vMode = getVoiceEngine();
    var lat = getObsLat();
    var fastOn = isFastMode();
    var soundOn = getPref('sound', '1') !== '0';
    var hapOn = isHapticOn();
    var spinOn = getPref('spin', '1') !== '0';
    var typeOn = isTypingOn();
    var ruOn = isShowRu();

    var wrap = document.createElement('div');
    wrap.id = 'a4-settings-pop';
    wrap.className = 'a4-modal-backdrop';
    wrap.innerHTML =
      '<div class="a4-sheet" role="dialog" aria-modal="true">' +
        '<div class="a4-sheet-head">' +
          '<span class="a4-sheet-title">' + ic('gear') + '<span>' + esc(T('settings_title', 'Astra Settings')) + '</span></span>' +
          '<button type="button" class="a4-icon-close" aria-label="' + esc(T('tt_close','Close')) + '">' + ic('x') + '</button>' +
        '</div>' +
        '<div class="a4-sheet-body">' +
          '<div class="a4-set-block">' +
            '<div class="a4-set-label">' + esc(T('voice_label', 'Pronunciation Voice')) + '</div>' +
            '<div class="a4-mseg" data-seg="voice">' +
              '<button type="button" class="a4-mseg-btn' + (vMode === 'hd' ? ' active' : '') + '" data-val="hd">' + esc(T('voice_hd', 'HD Neural')) + '</button>' +
              '<button type="button" class="a4-mseg-btn' + (vMode === 'offline' ? ' active' : '') + '" data-val="offline">' + esc(T('voice_off', 'Offline OS')) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="a4-set-block">' +
            '<div class="a4-set-label">' + esc(T('lat_label', 'Sky Observer Latitude')) + '</div>' +
            '<div class="a4-mseg a4-mseg-3" data-seg="lat">' +
              '<button type="button" class="a4-mseg-btn' + (lat === 45 ? ' active' : '') + '" data-val="45">' + esc(T('lat_n', '45°N')) + '</button>' +
              '<button type="button" class="a4-mseg-btn' + (lat === 0 ? ' active' : '') + '" data-val="0">' + esc(T('lat_eq', '0° Eq')) + '</button>' +
              '<button type="button" class="a4-mseg-btn' + (lat === -35 ? ' active' : '') + '" data-val="-35">' + esc(T('lat_s', '35°S')) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="a4-set-row"><span>' + esc(T('sfx', 'Sound Effects (SFX)')) + '</span><button type="button" class="a4-switch' + (soundOn ? ' on' : '') + '" data-toggle="sound"></button></div>' +
          '<div class="a4-set-row"><span>' + esc(T('haptic', 'Haptic Feedback')) + '</span><button type="button" class="a4-switch' + (hapOn ? ' on' : '') + '" data-toggle="haptic"></button></div>' +
          '<div class="a4-set-row"><span>' + esc(T('spin', 'Auto-Rotate 3D Planets')) + '</span><button type="button" class="a4-switch' + (spinOn ? ' on' : '') + '" data-toggle="spin"></button></div>' +
          '<div class="a4-set-row"><span>' + esc(T('fast', 'Fast Review Mode (3-sec cards)')) + '</span><button type="button" class="a4-switch' + (fastOn ? ' on' : '') + '" data-toggle="fast"></button></div>' +
          '<div class="a4-set-row"><span>' + esc(T('typing', 'Typing Input Bar')) + '</span><button type="button" class="a4-switch' + (typeOn ? ' on' : '') + '" data-toggle="typing"></button></div>' +
          ((typeof A4_LOC === 'undefined' || !A4_LOC || A4_LOC.defaultOn !== 'off') ? '<div class="a4-set-row"><span>' + esc((typeof A4_LOC !== 'undefined' && A4_LOC && A4_LOC.label) || 'Russian Translations (RU)') + '</span><button type="button" class="a4-switch' + (ruOn ? ' on' : '') + '" data-toggle="ru"></button></div>' : '') +
          '<div class="a4-set-foot">' + esc(T('foot', 'Astra v1.2.1 · Interactive 3D Astronomy')) + '<br>' + esc(T('data_credits','Data & Imagery: NASA, ESA, ESO, NOIRLab, Solar System Scope')) + '</div>' +
        '</div>' +
      '</div>';

    if (isNightTheme()) wrap.classList.add('a4-is-night');
    (document.body || document.documentElement).appendChild(wrap);
    if (document.body) document.body.classList.add('a4-modal-open');

    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeOverlays(); });
    wrap.querySelector('.a4-icon-close').addEventListener('click', function () { playSfx('tap'); closeOverlays(); });

    var segBtns = wrap.querySelectorAll('.a4-mseg-btn');
    for (var i = 0; i < segBtns.length; i++) {
      segBtns[i].addEventListener('click', function () {
        var par = this.parentNode;
        var kind = par.getAttribute('data-seg');
        var val = this.getAttribute('data-val');
        var sibs = par.querySelectorAll('.a4-mseg-btn');
        for (var j = 0; j < sibs.length; j++) sibs[j].classList.toggle('active', sibs[j] === this);
        if (kind === 'voice') setPref('voice', val);
        else if (kind === 'lat') {
          setPref('lat', val);
          var skyEls = document.querySelectorAll('[data-a4="sky"]');
          for (var s = 0; s < skyEls.length; s++) if (A4.mountSky) A4.mountSky(skyEls[s]);
        }
        playSfx('tap'); vibe('tap');
      });
    }

    var swBtns = wrap.querySelectorAll('.a4-switch');
    for (var k = 0; k < swBtns.length; k++) {
      swBtns[k].addEventListener('click', function () {
        var on = !this.classList.contains('on');
        this.classList.toggle('on', on);
        var key = this.getAttribute('data-toggle');
        setPref(key, on ? '1' : '0');
        applyCardPrefs(cardRoot);
        if (key === 'ru') {
          var skyEls = document.querySelectorAll('[data-a4="sky"]');
          for (var s = 0; s < skyEls.length; s++) if (skyEls[s].__a4Sky) skyEls[s].__a4Sky.paint();
        }
        if (key === 'fast') {
          var spinEff = isAutoRotate();
          var plElsF = document.querySelectorAll('[data-a4="planet"]');
          for (var pf = 0; pf < plElsF.length; pf++) {
            if (plElsF[pf].__a4Planet && plElsF[pf].__a4Planet.mode !== 'pinpoint') {
              plElsF[pf].__a4Planet.autoSpin = spinEff;
              if (plElsF[pf].__a4Planet.btnSpin) plElsF[pf].__a4Planet.btnSpin.classList.toggle('active', spinEff);
            }
          }
        }
        if (key === 'spin') {
          var plEls = document.querySelectorAll('[data-a4="planet"]');
          for (var p = 0; p < plEls.length; p++) {
            if (plEls[p].__a4Planet && plEls[p].__a4Planet.mode !== 'pinpoint') {
              plEls[p].__a4Planet.autoSpin = on;
              if (plEls[p].__a4Planet.btnSpin) plEls[p].__a4Planet.btnSpin.classList.toggle('active', on);
            }
          }
        }
        playSfx('tap'); vibe('tap');
      });
    }
  }

  function openDashboardModal(cardRoot, initialTab) {
    closeOverlays();
    refreshSessionDay();
    checkAchievements(cardRoot, true);

    var tot = parseInt(getPref('sesTot', '0'), 10);
    var ok = parseInt(getPref('sesOk', '0'), 10);
    var st = parseInt(getPref('streak', '0'), 10);
    var bestSt = parseInt(getPref('bestStreak', '0'), 10);
    var xp = parseInt(getPref('xp', '0'), 10);
    var rk = getRankInfo(xp);
    var acc = tot ? Math.round((ok / tot) * 100) : 0;
    var ppCnt = parseInt(getPref('ppCnt', '0'), 10);
    var ppSum = parseInt(getPref('ppSum', '0'), 10);
    var ppBest = parseInt(getPref('ppBest', '0'), 10);
    var ppAvg = ppCnt ? Math.round(ppSum / ppCnt) : 0;

    var wm = readWrongMap();
    var hardList = Object.keys(wm).map(function (k) {
      return { key: k, label: wm[k].l || k, count: wm[k].c || 0 };
    }).filter(function (x) { return x.count >= 2; }).sort(function (a, b) { return b.count - a.count; });

    var catalog = buildCatalog();
    var colMap = readCollection();
    var unlockedCount = 0;
    for (var ci = 0; ci < catalog.length; ci++) if (colMap[catalog[ci].key]) unlockedCount++;

    var achList = A4.ACHIEVEMENTS || [];
    var achEarned = readAchievements();
    var achCount = 0;
    for (var ai = 0; ai < achList.length; ai++) if (achEarned[achList[ai].id]) achCount++;

    var r = 24, circ = 2 * Math.PI * r;
    var dashOff = circ * (1 - acc / 100);
    var startTab = initialTab || 'overview';

    var hardHtml = hardList.length
      ? hardList.slice(0, 14).map(function (item) {
          return '<span class="a4-hard-chip" data-hkey="' + esc(item.key) + '"><span>' + esc(item.label) + '</span><em>' + item.count + '&times;</em><button type="button" class="a4-hard-del" title="' + esc(T('tt_clear','Clear')) + '">&times;</button></span>';
        }).join('')
      : '<div class="a4-dash-empty">' + esc(T('no_difficult', 'No difficult items right now. Clear skies!')) + '</div>';

    var wrap = document.createElement('div');
    wrap.id = 'a4-dash-modal';
    wrap.className = 'a4-modal-backdrop';
    wrap.innerHTML =
      '<div class="a4-sheet a4-dash-sheet" role="dialog" aria-modal="true">' +
        '<div class="a4-sheet-head">' +
          '<span class="a4-sheet-title">' + ic('trophy') + '<span>Astra Studio</span></span>' +
          '<button type="button" class="a4-icon-close" aria-label="' + esc(T('tt_close','Close')) + '">' + ic('x') + '</button>' +
        '</div>' +
        '<div class="a4-sheet-body">' +
          '<div class="a4-mseg a4-mseg-3" data-dtabs="1" style="margin-bottom:12px">' +
            '<button type="button" class="a4-mseg-btn' + (startTab === 'overview' ? ' active' : '') + '" data-dtab="overview">' + esc(T('tab_overview', 'Overview')) + '</button>' +
            '<button type="button" class="a4-mseg-btn' + (startTab === 'collection' ? ' active' : '') + '" data-dtab="collection">' + esc(T('tab_atlas', 'Atlas')) + ' (' + unlockedCount + '/' + catalog.length + ')</button>' +
            '<button type="button" class="a4-mseg-btn' + (startTab === 'achievements' ? ' active' : '') + '" data-dtab="achievements">' + esc(T('tab_awards', 'Awards')) + ' (' + achCount + '/' + achList.length + ')</button>' +
          '</div>' +

          // TAB 1: OVERVIEW
          '<div class="a4-dpanel' + (startTab === 'overview' ? ' active' : '') + '" data-dpanel="overview">' +
            '<div class="a4-rank-bar">' +
              '<div style="flex:1">' +
                '<div style="display:flex;justify-content:space-between;align-items:baseline">' +
                  '<span class="a4-rank-title">' + esc(rk.cur.name) + (isShowRu() && rk.cur.ru ? ' &middot; ' + esc(rk.cur.ru) : '') + '</span>' +
                  '<span class="a4-rank-xp">' + xp.toLocaleString() + ' XP' + (rk.next ? (' / ' + rk.next.min) : '') + '</span>' +
                '</div>' +
                '<div class="a4-xp-track"><div class="a4-xp-fill" style="width:' + rk.pct + '%"></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="a4-dash-grid">' +
              '<div class="a4-dash-card a4-dash-acc">' +
                '<svg class="a4-ring" viewBox="0 0 60 60" width="54" height="54">' +
                  '<circle class="a4-ring-bg" cx="30" cy="30" r="' + r + '"/>' +
                  '<circle class="a4-ring-fg" cx="30" cy="30" r="' + r + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + dashOff.toFixed(1) + '"/>' +
                '</svg>' +
                '<div class="a4-dash-val">' + (tot ? (acc + '%') : '&mdash;') + '</div>' +
                '<div class="a4-dash-lbl">' + ok + ' / ' + tot + ' ' + esc(T('today', 'today')) + '</div>' +
              '</div>' +
              '<div class="a4-dash-card">' +
                '<div class="a4-dash-val">' + st + '</div>' +
                '<div class="a4-dash-lbl">' + esc(T('streak', 'Streak')) + '</div>' +
                '<div class="a4-dash-sub">' + esc(T('best', 'Best:')) + ' ' + bestSt + '</div>' +
              '</div>' +
              '<div class="a4-dash-card">' +
                '<div class="a4-dash-val">' + (ppCnt ? ppAvg.toLocaleString() : '&mdash;') + '</div>' +
                '<div class="a4-dash-lbl">' + esc(T('pp_avg', 'Pinpoint Avg')) + '</div>' +
                '<div class="a4-dash-sub">' + esc(T('best', 'Best:')) + ' ' + (ppCnt ? ppBest.toLocaleString() : '&mdash;') + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="a4-ov-awards" id="a4-ov-awards" title="' + esc(T('tt_open_ach','Open Achievements')) + '">' +
              '<div class="a4-ov-aw-left">' +
                '<div class="a4-dash-sec-title" style="margin:0">' + esc(T('achievements', 'Achievements')) + '</div>' +
                '<div class="a4-ov-aw-sub">' + achCount + ' / ' + achList.length + ' ' + esc(T('unlocked', 'unlocked')) + '</div>' +
              '</div>' +
              '<div class="a4-ov-aw-icons" id="a4-ov-aw-icons"></div>' +
            '</div>' +
            '<div class="a4-dash-sec-title">' + esc(T('difficult', 'Difficult Items')) + ' (' + hardList.length + ')</div>' +
            '<div class="a4-hard-list">' + hardHtml + '</div>' +
            '<div class="a4-dash-foot">' +
              '<button type="button" class="a4-btn a4-dash-reset">' + esc(T('reset_session', 'Reset Session')) + '</button>' +
            '</div>' +
          '</div>' +

          // TAB 2: DETAILED COSMIC ATLAS / COLLECTION (112 UNIQUE ICONS!)
          '<div class="a4-dpanel' + (startTab === 'collection' ? ' active' : '') + '" data-dpanel="collection">' +
            '<div class="a4-mseg a4-mseg-5" data-cfilter="1">' +
              '<button type="button" class="a4-mseg-btn active" data-cat="all">' + esc(T('cat_all', 'All')) + '</button>' +
              '<button type="button" class="a4-mseg-btn" data-cat="world">' + esc(T('cat_world', 'Worlds')) + '</button>' +
              '<button type="button" class="a4-mseg-btn" data-cat="surface">' + esc(T('cat_surface', 'Surface')) + '</button>' +
              '<button type="button" class="a4-mseg-btn" data-cat="con">' + esc(T('cat_con', 'Sky Map')) + '</button>' +
              '<button type="button" class="a4-mseg-btn" data-cat="star">' + esc(T('cat_star', 'Stars+')) + '</button>' +
            '</div>' +
            '<div class="a4-col-sbar">' +
              '<input type="text" class="a4-col-search" id="a4-col-search" placeholder="' + esc(T('search_ph', 'Filter by name...')) + '" autocomplete="off" spellcheck="false">' +
            '</div>' +
            '<div class="a4-col-prog"><span id="a4-col-lbl"></span><span id="a4-col-pct"></span></div>' +
            '<div class="a4-xp-track"><div class="a4-xp-fill" id="a4-col-fill" style="width:0%"></div></div>' +
            '<div class="a4-col-inspect" id="a4-col-inspect" style="display:none"></div>' +
            '<div class="a4-col-grid" id="a4-col-grid"></div>' +
          '</div>' +

          // TAB 3: ACHIEVEMENTS GALLERY (18 TIERED EMBLEMS!)
          '<div class="a4-dpanel' + (startTab === 'achievements' ? ' active' : '') + '" data-dpanel="achievements">' +
            '<div class="a4-mseg a4-mseg-3" data-afilter="1">' +
              '<button type="button" class="a4-mseg-btn active" data-af="all">' + esc(T('ach_all', 'All')) + ' (' + achList.length + ')</button>' +
              '<button type="button" class="a4-mseg-btn" data-af="unlocked">' + esc(T('ach_earned', 'Earned')) + ' (' + achCount + ')</button>' +
              '<button type="button" class="a4-mseg-btn" data-af="locked">' + esc(T('ach_locked', 'Locked')) + ' (' + (achList.length - achCount) + ')</button>' +
            '</div>' +
            '<div class="a4-col-prog"><span id="a4-ach-lbl"></span><span id="a4-ach-pct"></span></div>' +
            '<div class="a4-xp-track"><div class="a4-xp-fill a4-xp-gold" id="a4-ach-fill" style="width:0%"></div></div>' +
            '<div class="a4-ach-list" id="a4-ach-list"></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (isNightTheme()) wrap.classList.add('a4-is-night');
    (document.body || document.documentElement).appendChild(wrap);
    if (document.body) document.body.classList.add('a4-modal-open');

    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeOverlays(); });
    wrap.querySelector('.a4-icon-close').addEventListener('click', function () { playSfx('tap'); closeOverlays(); });

    // Render 3 preview badges inside Overview's Achievements strip
    var ovIcons = wrap.querySelector('#a4-ov-aw-icons');
    if (ovIcons && achList.length) {
      var prevAchs = achList.slice().sort(function (a, b) {
        var ea = achEarned[a.id] ? (achEarned[a.id].ts || 1) : 0;
        var eb = achEarned[b.id] ? (achEarned[b.id].ts || 1) : 0;
        return eb - ea;
      }).slice(0, 4);
      for (var oi = 0; oi < prevAchs.length; oi++) {
        var ocv = document.createElement('canvas'); ocv.className = 'a4-ov-aw-cv';
        ovIcons.appendChild(ocv);
        if (A4.paintAchievementBadge) A4.paintAchievementBadge(ocv, prevAchs[oi], !!achEarned[prevAchs[oi].id], 32);
      }
    }

    var curCat = 'all', curQuery = '', colRendered = false, achRendered = false;

    function openInspector(it) {
      var box = wrap.querySelector('#a4-col-inspect');
      if (!box) return;
      var ruOn = isShowRu();
      box.innerHTML =
        '<canvas class="a4-ins-cv"></canvas>' +
        '<div class="a4-ins-info">' +
          '<div class="a4-ins-en">' + esc(it.label) + '</div>' +
          (ruOn && it.ru ? '<div class="a4-ins-ru">' + esc(it.ru) + '</div>' : '') +
          (it.hook ? '<div class="a4-ins-hook">' + esc(ruOn && it.hookRu ? it.hookRu : it.hook) + '</div>' : '') +
        '</div>' +
        '<button type="button" class="a4-ins-close" title="' + esc(T('tt_close_preview','Close preview')) + '">&times;</button>';
      box.style.display = 'flex';
      paintCollectionBadge(box.querySelector('.a4-ins-cv'), it, true, 92);
      box.querySelector('.a4-ins-close').addEventListener('click', function () { box.style.display = 'none'; playSfx('tap'); });
    }

    function renderCollectionGrid() {
      var q = a4NormSearch(curQuery);
      var list = catalog.filter(function (it) {
        if (curCat === 'world' && it.kind !== 'world') return false;
        if (curCat === 'surface' && it.kind !== 'surface') return false;
        if (curCat === 'con' && it.skyKind !== 'con') return false;
        if (curCat === 'star' && it.skyKind !== 'star' && it.skyKind !== 'ds') return false;
        if (q) {
          var hay = a4NormSearch(it.label + ' ' + (it.ru || '') + ' ' + (it.hook || ''));
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
      list.sort(function (a, b) { return (colMap[b.key] ? 1 : 0) - (colMap[a.key] ? 1 : 0); });
      var un = 0;
      for (var i = 0; i < list.length; i++) if (colMap[list[i].key]) un++;
      var pct = list.length ? Math.round((un / list.length) * 100) : 0;
      wrap.querySelector('#a4-col-lbl').textContent = T('col_discovered','Discovered:') + ' ' + un + ' / ' + list.length;
      wrap.querySelector('#a4-col-pct').textContent = pct + '%';
      wrap.querySelector('#a4-col-fill').style.width = pct + '%';

      var grid = wrap.querySelector('#a4-col-grid');
      grid.innerHTML = '';
      var ruOn = isShowRu();
      for (var j = 0; j < list.length; j++) {
        (function (it) {
          var isU = !!colMap[it.key];
          var card = document.createElement('div');
          card.className = 'a4-col-card' + (isU ? ' is-unlocked' : ' is-locked');
          card.title = isU ? (it.label + (it.ru ? ' (' + it.ru + ')' : '') + ' — ' + T('col_tap_inspect','tap to inspect')) : T('col_undiscovered','Undiscovered — review this card to unlock');
          var cv = document.createElement('canvas');
          cv.className = 'a4-col-cv';
          card.appendChild(cv);
          var nm = document.createElement('div');
          nm.className = 'a4-col-name';
          nm.textContent = isU ? it.label : '???';
          card.appendChild(nm);
          if (isU && ruOn && it.ru) {
            var sub = document.createElement('div');
            sub.className = 'a4-col-sub';
            sub.textContent = it.ru;
            card.appendChild(sub);
          }
          if (isU) {
            card.addEventListener('click', function () { playSfx('tap'); openInspector(it); });
          }
          grid.appendChild(card);
          paintCollectionBadge(cv, it, isU, 56);
        })(list[j]);
      }
      if (!list.length) grid.innerHTML = '<div class="a4-dash-empty" style="grid-column:1/-1;text-align:center">' + esc(T('col_no_match','No matching objects')) + '</div>';
    }

    function renderAchievements(filter) {
      var ruOn = isShowRu();
      var totalXpEarned = 0;
      for (var k = 0; k < achList.length; k++) if (achEarned[achList[k].id]) totalXpEarned += achList[k].xp;
      var pct = achList.length ? Math.round((achCount / achList.length) * 100) : 0;
      wrap.querySelector('#a4-ach-lbl').textContent = T('ach_earned_lbl', 'Earned:') + ' ' + achCount + ' / ' + achList.length + ' (+' + totalXpEarned + ' XP)';
      wrap.querySelector('#a4-ach-pct').textContent = pct + '%';
      wrap.querySelector('#a4-ach-fill').style.width = pct + '%';

      var filtered = achList.filter(function (a) {
        var u = !!achEarned[a.id];
        return filter === 'all' || (filter === 'unlocked' && u) || (filter === 'locked' && !u);
      });
      // Unlocked first, then closest to completion
      filtered.sort(function (a, b) {
        var ua = achEarned[a.id] ? 1 : 0, ub = achEarned[b.id] ? 1 : 0;
        if (ua !== ub) return ub - ua;
        var pa = Math.min(1, getAchievementProgress(a.id) / a.goal);
        var pb = Math.min(1, getAchievementProgress(b.id) / b.goal);
        return pb - pa;
      });

      var listEl = wrap.querySelector('#a4-ach-list');
      listEl.innerHTML = '';
      for (var i = 0; i < filtered.length; i++) {
        var a = filtered[i], isU = !!achEarned[a.id];
        var prog = Math.min(a.goal, getAchievementProgress(a.id));
        var pPct = Math.round((prog / a.goal) * 100);
        var row = document.createElement('div');
        row.className = 'a4-ach-row a4-tier-' + a.tier + (isU ? ' is-earned' : ' is-locked');
        row.innerHTML =
          '<canvas class="a4-ach-cv"></canvas>' +
          '<div class="a4-ach-body">' +
            '<div class="a4-ach-top">' +
              '<span class="a4-ach-name">' + esc(a.en) + '</span>' +
              '<span class="a4-ach-xp">+' + a.xp + ' XP</span>' +
            '</div>' +
            (ruOn && a.ru ? '<div class="a4-ach-ru">' + esc(a.ru) + '</div>' : '') +
            '<div class="a4-ach-desc">' + esc(ruOn && a.descRu ? a.descRu : a.descEn) + '</div>' +
            '<div class="a4-ach-pwrap">' +
              '<div class="a4-ach-ptrack"><div class="a4-ach-pfill" style="width:' + (isU ? 100 : pPct) + '%"></div></div>' +
              '<span class="a4-ach-pval">' + (isU ? '&#10003; ' + esc(T('ach_earned_badge','Earned')) : (prog + ' / ' + a.goal)) + '</span>' +
            '</div>' +
          '</div>';
        listEl.appendChild(row);
        if (A4.paintAchievementBadge) A4.paintAchievementBadge(row.querySelector('.a4-ach-cv'), a, isU, 52);
      }
      if (!filtered.length) listEl.innerHTML = '<div class="a4-dash-empty" style="text-align:center;padding:16px 0">' + esc(T('ach_empty_filter','No achievements in this filter yet.')) + '</div>';
    }

    function switchTab(nm) {
      var dTabs = wrap.querySelectorAll('[data-dtabs] .a4-mseg-btn');
      var dPanels = wrap.querySelectorAll('.a4-dpanel');
      for (var j = 0; j < dTabs.length; j++) dTabs[j].classList.toggle('active', dTabs[j].getAttribute('data-dtab') === nm);
      for (var j2 = 0; j2 < dPanels.length; j2++) dPanels[j2].classList.toggle('active', dPanels[j2].getAttribute('data-dpanel') === nm);
      if (nm === 'collection' && !colRendered) { colRendered = true; renderCollectionGrid(); }
      if (nm === 'achievements' && !achRendered) { achRendered = true; renderAchievements('all'); }
    }

    if (startTab !== 'overview') switchTab(startTab);

    var dTabs = wrap.querySelectorAll('[data-dtabs] .a4-mseg-btn');
    for (var ti = 0; ti < dTabs.length; ti++) {
      dTabs[ti].addEventListener('click', function () {
        switchTab(this.getAttribute('data-dtab'));
        playSfx('tap');
      });
    }
    var ovAw = wrap.querySelector('#a4-ov-awards');
    if (ovAw) ovAw.addEventListener('click', function () { playSfx('tap'); switchTab('achievements'); });

    var cTabs = wrap.querySelectorAll('[data-cfilter] .a4-mseg-btn');
    for (var fi = 0; fi < cTabs.length; fi++) {
      cTabs[fi].addEventListener('click', function () {
        for (var j = 0; j < cTabs.length; j++) cTabs[j].classList.toggle('active', cTabs[j] === this);
        curCat = this.getAttribute('data-cat');
        renderCollectionGrid();
        playSfx('tap');
      });
    }
    var cSearch = wrap.querySelector('#a4-col-search');
    if (cSearch) {
      cSearch.addEventListener('input', function () { curQuery = this.value; renderCollectionGrid(); });
      cSearch.addEventListener('keydown', function (e) { e.stopPropagation(); });
      cSearch.addEventListener('keyup', function (e) { e.stopPropagation(); });
      cSearch.addEventListener('keypress', function (e) { e.stopPropagation(); });
    }

    var aTabs = wrap.querySelectorAll('[data-afilter] .a4-mseg-btn');
    for (var afi = 0; afi < aTabs.length; afi++) {
      aTabs[afi].addEventListener('click', function () {
        for (var j = 0; j < aTabs.length; j++) aTabs[j].classList.toggle('active', aTabs[j] === this);
        renderAchievements(this.getAttribute('data-af'));
        playSfx('tap');
      });
    }

    var delBtns = wrap.querySelectorAll('.a4-hard-del');
    for (var di = 0; di < delBtns.length; di++) {
      delBtns[di].addEventListener('click', function () {
        var chip = this.closest('.a4-hard-chip');
        var hk = chip && chip.getAttribute('data-hkey');
        if (hk) {
          var curMap = readWrongMap();
          delete curMap[hk];
          writeWrongMap(curMap);
          if (chip.parentNode) chip.parentNode.removeChild(chip);
          renderTopBarControls(cardRoot);
          playSfx('tap');
        }
      });
    }

    var resetBtn = wrap.querySelector('.a4-dash-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        setPref('sesTot', '0');
        setPref('sesOk', '0');
        setPref('streak', '0');
        playSfx('tap');
        renderTopBarControls(cardRoot);
        closeOverlays();
      });
    }
  }

  // =========================================================================
  // INTERACTIVE CONTROLLERS (TTS, Typing, Connect-the-Stars, Pinpoint, Orrery)
  // =========================================================================
  function mountTTS(cardRoot) {
    var btns = cardRoot.querySelectorAll('.a4-tts-btn[data-tts]');
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        if (btn.__a4TtsBound) return;
        btn.__a4TtsBound = true;
        btn.innerHTML = ic('vol');
        btn.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          speakText(btn.getAttribute('data-tts') || '', btn.getAttribute('data-lang') || 'en', btn);
        });
      })(btns[i]);
    }
  }

  function normAns(s) {
    var str = String(s || '').toLowerCase().replace(/\u00df/g, 'ss').replace(/\u0451/g, '\u0435');
    try { if (typeof str.normalize === 'function') str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    return str.replace(/[^a-z0-9\u0400-\u04ff\u0370-\u03ff\u4e00-\u9fff]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    var m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    var dp = [];
    for (var i = 0; i <= m; i++) { dp[i] = [i]; }
    for (var j = 1; j <= n; j++) dp[0][j] = j;
    for (var i2 = 1; i2 <= m; i2++) {
      for (var j2 = 1; j2 <= n; j2++) {
        dp[i2][j2] = Math.min(dp[i2 - 1][j2] + 1, dp[i2][j2 - 1] + 1, dp[i2 - 1][j2 - 1] + (a[i2 - 1] === b[j2 - 1] ? 0 : 1));
      }
    }
    return dp[m][n];
  }

  function mountTyping(cardRoot, el) {
    var accepted = (el.getAttribute('data-accepted') || '').split('|').map(normAns).filter(Boolean);
    var inp = el.querySelector('.a4-input');
    var btn = el.querySelector('.a4-check-btn');
    var fb = el.querySelector('.a4-type-fb');
    if (!inp || !btn || !fb) return;
    var scored = false;

    function check() {
      var val = normAns(inp.value);
      if (!val) return;
      var best = 99;
      for (var i = 0; i < accepted.length; i++) {
        var a = accepted[i];
        if (val === a) { best = 0; break; }
        if (a.length >= 4 && (a.indexOf(val) !== -1 || val.indexOf(a) !== -1) && Math.abs(a.length - val.length) <= 3) { best = 1; break; }
        var d = lev(val, a);
        if (d < best) best = d;
      }
      var maxTol = val.length <= 4 ? 0 : (val.length <= 7 ? 1 : 2);
      if (best <= maxTol) {
        fb.className = 'a4-type-fb ok';
        fb.textContent = best === 0 ? T('type_exact', 'Exact match!') : T('type_close', 'Close enough — accepted!');
        playSfx('hit'); vibe('hit');
        if (!scored) { scored = true; recordResult(cardRoot, true, { xp: 15 }); }
      } else {
        fb.className = 'a4-type-fb bad';
        fb.textContent = T('type_bad', 'Not quite — try again or flip card.');
        playSfx('miss'); vibe('miss');
        if (!scored) { scored = true; recordResult(cardRoot, false); }
      }
    }
    btn.addEventListener('click', check);
    inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); check(); } });
    inp.addEventListener('keyup', function (e) { e.stopPropagation(); });
    inp.addEventListener('keypress', function (e) { e.stopPropagation(); });
  }

  function mountConnect(cardRoot, el) {
    var cid = (el.getAttribute('data-target') || '').trim();
    var c = (typeof A4_CONS !== 'undefined') ? A4_CONS[cid] : null;
    if (!c) return;
    el.innerHTML = '';
    var stage = document.createElement('div'); stage.className = 'a4-draw-stage';
    var cv = document.createElement('canvas'); cv.className = 'a4-draw-cv';
    stage.appendChild(cv); el.appendChild(stage);

    var hud = document.createElement('div'); hud.className = 'a4-hud-bar';
    hud.innerHTML =
      '<div class="a4-hud-status">' + esc(T('conn_prompt', 'Connect the stars of')) + ' <b>' + esc(c.en) + '</b></div>' +
      '<div class="a4-hud-btns"><button type="button" class="a4-btn" data-act="hint">' + esc(T('conn_hint', 'Hint')) + '</button><button type="button" class="a4-btn" data-act="reveal">' + esc(T('conn_show', 'Show')) + '</button></div>';
    el.appendChild(hud);

    var ctx = cv.getContext('2d'), status = hud.querySelector('.a4-hud-status');
    var req = {}, drawn = {}, totalReq = 0, hintEdge = null, selIdx = -1, completed = false;
    for (var i = 0; i < c.l.length; i++) {
      var a = Math.min(c.l[i][0], c.l[i][1]), b = Math.max(c.l[i][0], c.l[i][1]), k = a + '-' + b;
      if (!req[k]) { req[k] = [a, b]; totalReq++; }
    }

    var pts = [], W = 340, H = 315, dpr = 1;
    function layout() {
      var rect = stage.getBoundingClientRect();
      W = Math.max(240, Math.round(rect.width || 340)); H = Math.max(240, Math.round(rect.height || 315));
      dpr = Math.min(2, root.devicePixelRatio || 1);
      cv.width = W * dpr; cv.height = H * dpr;
      var D2R = Math.PI / 180;
      var rl0 = (c.c[0] || 0) * D2R, rp0 = (c.c[1] || 0) * D2R;
      var sl0 = Math.sin(rl0), cl0 = Math.cos(rl0), sp0 = Math.sin(rp0), cp0 = Math.cos(rp0);
      var raw = [], minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
      for (var j = 0; j < c.s.length; j++) {
        var rl = c.s[j][0] * D2R, rp = c.s[j][1] * D2R, cp = Math.cos(rp);
        var vx = cp * Math.cos(rl), vy = cp * Math.sin(rl), vz = Math.sin(rp);
        var sx0 = vx * sl0 - vy * cl0;
        var sy0 = -vx * sp0 * cl0 - vy * sp0 * sl0 + vz * cp0;
        var sz0 = vx * cp0 * cl0 + vy * cp0 * sl0 + vz * sp0;
        var den = Math.max(0.35, 1 + sz0);
        var rx = sx0 / den, ry = -sy0 / den;
        raw.push([rx, ry, c.s[j][2], c.s[j][3], c.s[j][4]]);
        if (rx < minX) minX = rx; if (rx > maxX) maxX = rx;
        if (ry < minY) minY = ry; if (ry > maxY) maxY = ry;
      }
      var sc = Math.min((W - 76) / Math.max(0.05, maxX - minX), (H - 76) / Math.max(0.05, maxY - minY));
      var ox = W * 0.5 - (minX + maxX) * 0.5 * sc, oy = H * 0.5 - (minY + maxY) * 0.5 * sc;
      pts = raw.map(function (p) { return { x: ox + p[0] * sc, y: oy + p[1] * sc, mag: p[2], sp: p[3], lbl: p[4] }; });
    }

    function paint() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (hintEdge) {
        ctx.save(); ctx.strokeStyle = 'rgba(251,191,36,0.72)'; ctx.lineWidth = 2.2;
        if (ctx.setLineDash) ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(pts[hintEdge[0]].x, pts[hintEdge[0]].y); ctx.lineTo(pts[hintEdge[1]].x, pts[hintEdge[1]].y); ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = completed ? '#4ADE80' : '#38BDF8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      var dks = Object.keys(drawn);
      for (var d = 0; d < dks.length; d++) {
        var e = drawn[dks[d]];
        ctx.moveTo(pts[e[0]].x, pts[e[0]].y); ctx.lineTo(pts[e[1]].x, pts[e[1]].y);
      }
      ctx.stroke();

      for (var s = 0; s < pts.length; s++) {
        var p = pts[s], rad = Math.max(3.2, 6.2 - p.mag * 0.6);
        if (s === selIdx) {
          ctx.beginPath(); ctx.arc(p.x, p.y, rad + 8, 0, Math.PI * 2);
          ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 1.6; ctx.stroke();
        }
        var rgb = (A4.SPEC_RGB && A4.SPEC_RGB[p.sp]) || [226, 232, 240];
        var g = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, rad * 2.5);
        g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.4, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, rad * 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(p.x, p.y, rad * 0.65, 0, Math.PI * 2); ctx.fill();
      }
    }

    function updateStatus() {
      var n = Object.keys(drawn).length;
      if (n >= totalReq) {
        status.innerHTML = '<b style="color:var(--ok)">&#10003; ' + esc(T('conn_complete','Constellation Complete!')) + '</b> (' + n + '/' + totalReq + ')';
        if (!completed) {
          completed = true;
          playSfx('win'); vibe('win'); launchConfetti();
          recordResult(cardRoot, true, { xp: 25, kind: 'connect' });
        }
      } else {
        status.innerHTML = esc(T('conn_connected','Connected:')) + ' <b>' + n + ' / ' + totalReq + '</b> ' + esc(T('conn_lines','lines'));
      }
    }

    cv.addEventListener('pointerdown', function (e) {
      if (completed) return;
      var rect = cv.getBoundingClientRect(), x = e.clientX - rect.left, y = e.clientY - rect.top;
      var best = -1, bestD = 26;
      for (var s = 0; s < pts.length; s++) {
        var d = Math.hypot(pts[s].x - x, pts[s].y - y);
        if (d < bestD) { bestD = d; best = s; }
      }
      if (best === -1) { selIdx = -1; paint(); return; }
      if (selIdx === -1) { selIdx = best; playSfx('tap'); paint(); return; }
      if (selIdx === best) { selIdx = -1; paint(); return; }
      var a = Math.min(selIdx, best), b = Math.max(selIdx, best), k = a + '-' + b;
      if (req[k] && !drawn[k]) {
        drawn[k] = [a, b]; hintEdge = null;
        var cnt = Object.keys(drawn).length;
        playSfx('step', cnt); vibe('step');
        selIdx = best;
        updateStatus();
      } else {
        playSfx('miss'); vibe('miss');
        selIdx = best;
      }
      paint();
    });

    hud.querySelector('[data-act="hint"]').addEventListener('click', function () {
      if (completed) return;
      var ks = Object.keys(req);
      for (var i = 0; i < ks.length; i++) {
        if (!drawn[ks[i]]) { hintEdge = req[ks[i]]; playSfx('hint'); vibe('hint'); paint(); break; }
      }
    });
    hud.querySelector('[data-act="reveal"]').addEventListener('click', function () {
      var ks = Object.keys(req);
      for (var i = 0; i < ks.length; i++) drawn[ks[i]] = req[ks[i]];
      completed = true; hintEdge = null; selIdx = -1;
      status.innerHTML = esc(T('orr_revealed', 'Revealed:')) + ' <b>' + esc(c.en) + '</b>';
      playSfx('hint'); paint();
    });

    layout(); paint(); updateStatus();
  }

  function mountPinpointHUD(cardRoot, stageEl, hudEl, isSky) {
    var status = hudEl.querySelector('.a4-hud-status');
    var btnHint = hudEl.querySelector('[data-act="hint"]');
    var btnGive = hudEl.querySelector('[data-act="giveup"]');
    var evName = isSky ? 'astra-sky-pinpoint-update' : 'astra-pinpoint-update';
    var scored = false;

    stageEl.addEventListener(evName, function (e) {
      var pp = e.detail; if (!pp) return;
      if (pp.locked) {
        if (btnHint) btnHint.disabled = true;
        if (btnGive) btnGive.disabled = true;
        if (pp.gaveUp) {
          status.innerHTML = '<span style="color:var(--bad)">' + esc(T('pp_revealed','Revealed')) + '</span> &middot; 0 ' + esc(T('pp_pts','pts'));
          playSfx('miss'); vibe('miss');
          if (!scored) { scored = true; recordResult(cardRoot, false, { ppScore: 0 }); }
        } else {
          var distTxt = isSky ? (pp.distDeg + esc(T('pp_deg_off','° off'))) : (pp.distKm.toLocaleString() + ' ' + esc(T('pp_km_off','km off')) + ' (' + esc(pp.dir) + ')');
          status.innerHTML = '<b style="color:' + pp.color + '">' + esc(pp.tier) + '</b> &middot; ' + pp.score + '/1000 &middot; ' + distTxt;
          var passed = pp.score >= 600;
          if (pp.score >= 900) { playSfx('win'); vibe('win'); launchConfetti(); }
          else if (passed) { playSfx('hit'); vibe('hit'); }
          else { playSfx('miss'); vibe('miss'); }
          if (!scored) { scored = true; recordResult(cardRoot, passed, { ppScore: pp.score, xp: Math.max(5, Math.round(pp.score / 35)) }); }
        }
      } else {
        playSfx('hint'); vibe('hint');
        status.textContent = T('pp_radar_1','Radar hint') + ' ' + pp.hints + '/2 ' + T('pp_radar_2','active — tap inside the circle!');
        if (pp.hints >= 2 && btnHint) btnHint.disabled = true;
      }
    });

    if (btnHint) btnHint.addEventListener('click', function () {
      var inst = isSky ? stageEl.__a4Sky : stageEl.__a4Planet;
      if (inst && inst.pinpointHint) inst.pinpointHint();
    });
    if (btnGive) btnGive.addEventListener('click', function () {
      var inst = isSky ? stageEl.__a4Sky : stageEl.__a4Planet;
      if (inst && inst.pinpointGiveUp) inst.pinpointGiveUp();
    });
  }

  function mountOrreryHUD(cardRoot, stageEl, hudEl) {
    var btnGive = hudEl ? hudEl.querySelector('[data-act="giveup"]') : null;
    var status = hudEl ? hudEl.querySelector('.a4-hud-status') : null;
    var scored = false;

    stageEl.addEventListener('astra-orrery-result', function (e) {
      var d = e.detail; if (!d) return;
      if (btnGive) btnGive.disabled = true;
      if (d.ok) {
        if (status) status.innerHTML = '<b style="color:var(--ok)">&#10003; ' + esc(T('orr_found','Found on 3D Orrery!')) + '</b>';
        playSfx('win'); vibe('win'); launchConfetti();
        if (!scored) { scored = true; recordResult(cardRoot, true, { xp: 20, kind: 'orrery' }); }
      } else {
        if (status) status.innerHTML = '<span style="color:var(--bad)">' + esc(T('orr_highlighted','Target highlighted in 3D')) + '</span>';
        playSfx('miss'); vibe('miss');
        if (!scored) { scored = true; recordResult(cardRoot, false); }
      }
    });

    if (btnGive) btnGive.addEventListener('click', function () {
      if (stageEl.__a4Orrery && stageEl.__a4Orrery.revealTarget) stageEl.__a4Orrery.revealTarget();
    });
  }

  function mountFeatureChips(cardRoot) {
    var chips = cardRoot.querySelectorAll('.a4-chip[data-fid]');
    var planetEl = cardRoot.querySelector('[data-a4="planet"]');
    if (!chips.length || !planetEl) return;
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        var fid = this.getAttribute('data-fid');
        for (var j = 0; j < chips.length; j++) chips[j].classList.toggle('active', chips[j] === this);
        if (planetEl.__a4Planet && planetEl.__a4Planet.focusFeature) planetEl.__a4Planet.focusFeature(fid);
        playSfx('pin'); vibe('pin');
      });
    }
  }


  // =========================================================================
  // REAL PHOTOGRAPH CARD + FULLSCREEN ZOOMABLE LIGHTBOX (Astra 4.1)
  // =========================================================================
  function openLightbox(url, caption, credit) {
    closeOverlays();
    var old = document.getElementById('a4-lightbox');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var lb = document.createElement('div');
    lb.id = 'a4-lightbox';
    lb.innerHTML =
      '<div class="a4-lb-stage">' +
        '<img src="' + esc(url) + '" alt="' + esc(caption) + '">' +
      '</div>' +
      '<div class="a4-lb-footer">' +
        '<div class="a4-lb-meta">' +
          '<div>' + esc(caption) + '</div>' +
          (credit ? '<small>' + esc(credit) + '</small>' : '') +
        '</div>' +
        '<div class="a4-lb-hud">' +
          '<button type="button" class="a4-lb-btn" data-lb="zoom">' + esc(T('lb_zoom','Zoom')) + '</button>' +
          '<button type="button" class="a4-lb-btn" data-lb="close">' + esc(T('lb_close','Close')) + '</button>' +
        '</div>' +
      '</div>';
    (document.body || document.documentElement).appendChild(lb);
    if (document.body) document.body.classList.add('a4-modal-open');

    function closeLb() {
      if (lb.parentNode) lb.parentNode.removeChild(lb);
      if (document.body) document.body.classList.remove('a4-modal-open');
    }
    var stage = lb.querySelector('.a4-lb-stage');
    var img = lb.querySelector('img');
    var zoomBtn = lb.querySelector('[data-lb="zoom"]');
    function toggleZoom() {
      var z = lb.classList.toggle('is-zoomed');
      if (zoomBtn) zoomBtn.textContent = z ? T('lb_reset','Reset') : T('lb_zoom','Zoom');
      playSfx('tap');
    }
    img.addEventListener('click', function (e) { e.stopPropagation(); toggleZoom(); });
    zoomBtn.addEventListener('click', function (e) { e.stopPropagation(); toggleZoom(); });
    lb.querySelector('[data-lb="close"]').addEventListener('click', function (e) { e.stopPropagation(); playSfx('tap'); closeLb(); });
    stage.addEventListener('click', function (e) { if (e.target === stage) closeLb(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  }
  A4.openLightbox = openLightbox;

  function mountRealPhoto(cardRoot) {
    var box = cardRoot.querySelector('[data-a4="real-photo"]');
    if (!box) return;
    var key = (box.getAttribute('data-photo-key') || '').trim();
    var meta = (typeof A4_PHOTO_META !== 'undefined' && A4_PHOTO_META[key]) || {};

    // Priority 1: User manually pasted/attached an image into Anki's editable {{Photo}} field!
    var manualImg = box.querySelector('.a4-manual-photo img');
    if (manualImg && manualImg.getAttribute('src')) {
      var mSrc = manualImg.getAttribute('src');
      var mCap = meta.cap || cardRoot.getAttribute('data-item-label') || T('photo_custom_cap','Custom Photograph');
      box.innerHTML =
        '<div class="a4-photo-head">' +
          '<span class="a4-photo-title">' + esc(T('photo_title','Real Photograph')) + '</span>' +
          '<span class="a4-photo-cred">' + esc(T('photo_custom','Custom Photo')) + '</span>' +
        '</div>' +
        '<div class="a4-photo-frame">' +
          '<img src="' + esc(mSrc) + '" alt="' + esc(mCap) + '" loading="lazy">' +
          '<span class="a4-photo-zoom-pill">' + esc(T('photo_tap_zoom','Tap to zoom')) + '</span>' +
        '</div>' +
        (mCap ? '<div class="a4-photo-cap">' + esc(mCap) + '</div>' : '');
      box.classList.add('is-ready');
      var mFrame = box.querySelector('.a4-photo-frame');
      if (mFrame) {
        mFrame.addEventListener('click', function () {
          playSfx('tap');
          openLightbox(mSrc, mCap, T('photo_custom','Custom Photo'));
        });
      }
      return;
    }

    // Priority 2: Auto-probed NASA / ESA / Hubble / JWST / ESO photograph from upgrade_astra_textures.py
    if (!key) return;
    var phId = (typeof A4_PHOTOS !== 'undefined' && A4_PHOTOS[key]) ? A4_PHOTOS[key] : null;
    if (!phId || !A4.probePhoto) return;
    A4.probePhoto(phId, function (url) {
      if (!url) return;
      var cap = meta.cap || cardRoot.getAttribute('data-item-label') || '';
      var cred = meta.cred || 'NASA / ESA';
      box.innerHTML =
        '<div class="a4-photo-head">' +
          '<span class="a4-photo-title">' + esc(T('photo_title','Real Photograph')) + '</span>' +
          '<span class="a4-photo-cred">' + esc(cred) + '</span>' +
        '</div>' +
        '<div class="a4-photo-frame">' +
          '<img src="' + esc(url) + '" alt="' + esc(cap) + '" loading="lazy">' +
          '<span class="a4-photo-zoom-pill">' + esc(T('photo_tap_zoom','Tap to zoom')) + '</span>' +
        '</div>' +
        (cap ? '<div class="a4-photo-cap">' + esc(cap) + '</div>' : '');
      box.classList.add('is-ready');
      var frame = box.querySelector('.a4-photo-frame');
      if (frame) {
        frame.addEventListener('click', function () {
          playSfx('tap');
          openLightbox(url, cap, cred);
        });
      }
    });
  }

  function mountWorldSwitcher(cardRoot) {
    if (!cardRoot || cardRoot.getAttribute('data-side') !== 'back') return;
    if (cardRoot.getAttribute('data-item-kind') !== 'world') return;
    var stageWrap = cardRoot.querySelector('.a4-stage-wrap');
    var planetEl = stageWrap && stageWrap.querySelector('[data-a4="planet"]');
    if (!stageWrap || !planetEl || stageWrap.querySelector('.a4-wseg')) return;
    var bodyId = (planetEl.getAttribute('data-body') || '').trim();
    if (!bodyId) return;

    var seg = document.createElement('div');
    seg.className = 'a4-seg a4-wseg';
    seg.innerHTML =
      '<button type="button" class="a4-sgt active" data-wm="globe">' + esc(T('tab_globe', '3D Globe')) + '</button>' +
      '<button type="button" class="a4-sgt" data-wm="orrery">' + esc(T('tab_orrery', 'Solar System')) + '</button>';
    stageWrap.appendChild(seg);

    var orrEl = null;
    var btns = seg.querySelectorAll('.a4-sgt');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        e.stopPropagation();
        var wm = this.getAttribute('data-wm');
        for (var j = 0; j < btns.length; j++) btns[j].classList.toggle('active', btns[j] === this);
        playSfx('tap');
        if (wm === 'orrery') {
          planetEl.style.display = 'none';
          if (planetEl.__a4Planet) { planetEl.__a4Planet.destroy(); planetEl.__a4Planet = null; }
          if (!orrEl) {
            orrEl = document.createElement('div');
            orrEl.setAttribute('data-a4', 'orrery');
            orrEl.setAttribute('data-mode', 'explore');
            orrEl.setAttribute('data-target', bodyId);
            stageWrap.appendChild(orrEl);
          }
          orrEl.style.display = 'block';
          if (A4.mountOrrery) A4.mountOrrery(orrEl);
        } else {
          if (orrEl) {
            if (orrEl.__a4Orrery) { orrEl.__a4Orrery.destroy(); orrEl.__a4Orrery = null; }
            orrEl.style.display = 'none';
          }
          planetEl.style.display = 'block';
          if (A4.mountPlanet) A4.mountPlanet(planetEl);
        }
      });
    }
  }

  // =========================================================================
  // MAIN BOOTSTRAPPER
  // =========================================================================
  A4.boot = function (rootEl) {
    var cardRoot = rootEl || document.querySelector('.a4');
    if (!cardRoot) return;
    stopAllTTS();
    closeOverlays();
    applyCardPrefs(cardRoot);

    // Auto-unlock item in Collection whenever viewing the Back of a card!
    if (cardRoot.getAttribute('data-side') === 'back') {
      var meta = getCardMeta(cardRoot);
      if (meta.key && meta.kind) {
        if (unlockCollectible(meta.key, meta.kind, meta.label, meta.ru)) checkAchievements(cardRoot, false);
      }
    }

    renderTopBarControls(cardRoot);
    mountTTS(cardRoot);

    var planets = cardRoot.querySelectorAll('[data-a4="planet"]');
    for (var i = 0; i < planets.length; i++) if (A4.mountPlanet) A4.mountPlanet(planets[i]);

    var orreries = cardRoot.querySelectorAll('[data-a4="orrery"]');
    for (var j = 0; j < orreries.length; j++) if (A4.mountOrrery) A4.mountOrrery(orreries[j]);

    var skies = cardRoot.querySelectorAll('[data-a4="sky"]');
    for (var k = 0; k < skies.length; k++) if (A4.mountSky) A4.mountSky(skies[k]);

    var connects = cardRoot.querySelectorAll('[data-a4="connect"]');
    for (var m = 0; m < connects.length; m++) mountConnect(cardRoot, connects[m]);

    var typings = cardRoot.querySelectorAll('[data-a4="typing"]');
    for (var t = 0; t < typings.length; t++) mountTyping(cardRoot, typings[t]);

    var ppHud = cardRoot.querySelector('[data-a4="pp-hud"]');
    if (ppHud) {
      var pStage = cardRoot.querySelector('[data-a4="planet"]');
      var sStage = cardRoot.querySelector('[data-a4="sky"]');
      if (pStage) mountPinpointHUD(cardRoot, pStage, ppHud, false);
      else if (sStage) mountPinpointHUD(cardRoot, sStage, ppHud, true);
    }

    var orrHud = cardRoot.querySelector('[data-a4="orr-hud"]');
    if (orrHud && orreries.length) mountOrreryHUD(cardRoot, orreries[0], orrHud);

    mountFeatureChips(cardRoot);
    mountWorldSwitcher(cardRoot);
    mountRealPhoto(cardRoot);
  };
})(window);

/* The one file to edit.
   Add a project: copy a line in "projects", change it, save.
     n name   d one short line   u live link   g group letter
     own true if it opens only when signed in, so the link test skips it (optional)
     k extra search words (optional)   added date built (optional, shows "New" for 30 days)
   No live link? Leave out u, set g:"G", and give s one of the keys in "shelves".
     c public code link (optional)
*/
window.DIRECTORY = {
  tested: "2026-12-26",

  groups: {
    A: "Main projects",
    B: "Apps and tools",
    C: "Games and events",
    D: "School and study",
    E: "Client websites",
    F: "Concept websites",
    G: "No live link"
  },

  notes: {
    F: "Designed by Mamar on its own initiative. The businesses named here did not order them."
  },

  shelves: {
    down: "Address is down",
    staff: "Sign-in for staff, link kept off this page",
    app: "Phone, tablet or car app, no web page",
    local: "Runs on a computer, or still an idea"
  },

  projects: [
    // A: the first eight get number keys 1 to 8
    { g:"A", n:"Mamar", d:"Web studio: sites, booking, iPhone apps", u:"https://mamar.site/", k:"ممر studio agency" },
    { g:"A", n:"INVTRA", d:"Event invitations over WhatsApp", u:"https://invtra.store/", k:"انفيترا invitations wedding qr" },
    { g:"A", n:"ZOOOT", d:"Arabic streetwear store", u:"https://zooot.shop/", k:"زوووط zoot hoodie sirwal shop" },
    { g:"A", n:"Uslub Al-Umran", d:"Engineering consultancy, Makkah and Jeddah", u:"https://www.uslub-sa.com/", k:"أسلوب العمران uslub alomran client" },
    { g:"A", n:"APEX XI", d:"Football cards and club manager", u:"https://projects.mamar.site/fc27/", k:"fc27 football game" },
    { g:"A", n:"APEX Grand Prix", d:"Browser racing, 30 cars, 8 circuits", u:"https://projects.mamar.site/apex-grand-prix/", k:"f1 racing game" },
    { g:"A", n:"Jeddah 1:1", d:"The whole city, to drive in BeamNG", u:"https://projects.mamar.site/JeddahBG/", k:"جدة beamng map jeddahbg", added:"2026-12-23" },
    { g:"A", n:"AGS Homework Hub", d:"School homework platform, demo", u:"https://projects.mamar.site/Ags-homework/", k:"school homework" },

    { g:"B", n:"QRShield", d:"Scans QR codes and checks they are safe", u:"https://projects.mamar.site/QRShield/", k:"qr scanner" },
    { g:"B", n:"Jeddah Life", d:"City guide, slow to start", u:"https://jeddah-life.onrender.com/", k:"جدة city guide places" },
    { g:"B", n:"Lumora Studio", d:"Design editor with AI, slow to start", u:"https://lumora-studio.onrender.com/", k:"canva design photo editor" },
    { g:"B", n:"SCENEFORGE", d:"Film planner: scripts, storyboards, shot lists", u:"https://sceneforge-2hi3.onrender.com/", k:"film movie" },
    { g:"B", n:"What If Lab", d:"Change the rules of reality and simulate it", u:"https://projects.mamar.site/whatif/", k:"science simulation" },
    { g:"B", n:"DopaCart", d:"Pretend shopping, no real money", u:"https://projects.mamar.site/DopaCart/", k:"shop store" },
    { g:"B", n:"PlateWorth", d:"Estimates what a Saudi car and plate are worth", u:"https://projects.mamar.site/Plate-Worth/", k:"plate worth car لوحة" },
    { g:"B", n:"Qari Studio", d:"Records Quran recitation and cleans up the voice", u:"https://projects.mamar.site/Qari-Studio/", k:"قارئ quran voice" },
    { g:"B", n:"The Ledger", d:"Tracks subscriptions shared with friends", u:"https://projects.mamar.site/ledger/", k:"subscriptions money" },
    { g:"B", n:"Evolve", d:"Real-life XP and habits", u:"https://projects.mamar.site/Evolve/", k:"habits rpg xp" },
    { g:"B", n:"Friday", d:"AI assistant with chat, voice and camera", u:"https://projects.mamar.site/Friday/", k:"ai assistant jarvis" },
    { g:"B", n:"Mamar booking demos", d:"Barber, car wash and karting, all invented", u:"https://mamar.site/demo/", k:"booking حجز ward lamaa sura" },
    { g:"B", n:"MomExpress", d:"Delivery app for the family", u:"https://projects.mamar.site/Mom-express/", k:"mom delivery" },
    { g:"B", n:"Calnow", d:"Food log shared between two phones", u:"https://projects.mamar.site/calnow/", k:"calories food" },
    { g:"B", n:"Expiry Tracker", d:"How long opened products still last", u:"https://projects.mamar.site/expiry-tracker/", k:"dairy food" },
    { g:"B", n:"CAMLINK", d:"iPhone as camera, iPad as monitor", u:"https://projects.mamar.site/camlink/", k:"camera ipad monitor" },
    { g:"B", n:"Smart Camera", d:"Helps with pose and framing", u:"https://projects.mamar.site/Smart-camera/", k:"camera photo ai" },
    { g:"B", n:"LUMA LUT Camera", d:"Camera with live color grading", u:"https://projects.mamar.site/lut-camera/", k:"lut camera filter" },
    { g:"B", n:"Room Guard", d:"Camera that knows who belongs at home", u:"https://projects.mamar.site/human-recognistion-v1/", k:"human recognition camera security" },
    { g:"B", n:"HeadTrack", d:"Head tracking in the browser", u:"https://projects.mamar.site/HeadTrack/", k:"head tracking sim" },
    { g:"B", n:"AgeLens", d:"Guesses age from a photo", u:"https://projects.mamar.site/AgeLens/", k:"age face" },
    { g:"B", n:"FaceScan AI", d:"Scores face geometry", u:"https://projects.mamar.site/FACERATE/", k:"facerate face" },
    { g:"B", n:"Apex/Line", d:"Turns a kart track photo into a braking map", u:"https://projects.mamar.site/apex-line/", k:"karting track" },
    { g:"B", n:"G923 iPad Bridge Tester", d:"Tests a racing wheel with an iPad", u:"https://projects.mamar.site/G923-iPad-Bridge-Compatibility-Tester/", k:"logitech wheel" },
    { g:"B", n:"TikTok Upload Prep", d:"Export settings for 4K at 120 fps", u:"https://projects.mamar.site/4k-120fps/", k:"tiktok video 4k" },

    { g:"C", n:"LAPIT", d:"Open-wheel racing through Jeddah at sunset", u:"https://projects.mamar.site/lapit/", k:"f1 racing red sea circuit", added:"2026-12-25" },
    { g:"C", n:"UNDERTOW", d:"Free-roam driving and pursuit in Port Sol", u:"https://projects.mamar.site/undertow/", k:"open world driving", added:"2026-12-25" },
    { g:"C", n:"DopaCart: Black Market", d:"Shop and business simulation", u:"https://dopacart-black-market.onrender.com/", k:"dopacart game" },
    { g:"C", n:"APEX XI, second server", d:"The same game on Render", u:"https://fc27.onrender.com/", k:"fc27 football" },
    { g:"C", n:"WORLDSTATE", d:"War and politics simulator, opens in my Claude account", own:true, u:"https://claude.ai/artifact/QfBBLauwuZdbu72ANwNu8K", k:"war geopolitics" },
    { g:"C", n:"Zappy FC", d:"Sign-up page for the FC 27 Pro Clubs team", u:"https://zappyfc.online/", k:"fc27 clubs team" },
    { g:"C", n:"Imposter", d:"Party game on one phone", u:"https://projects.mamar.site/Imposter-game/", k:"party family" },
    { g:"C", n:"Squad Auction", d:"Bid for football players", u:"https://projects.mamar.site/Best-team/", k:"football best team" },
    { g:"C", n:"Sweatpants vs Dory", d:"Six-a-side match page", u:"https://projects.mamar.site/sweatpants-vs-dory/", k:"football match" },
    { g:"C", n:"Grand Prix Drift Night", d:"Family drift night sign-up", u:"https://projects.mamar.site/AGP/", k:"agp karting" },
    { g:"C", n:"Baby Boy Gift Registry", d:"Guests pick a gift so nobody doubles up", u:"https://projects.mamar.site/BabyDrop/", k:"babydrop baby gift" },

    { g:"D", n:"Grade 8 Maths Revision", d:"Lessons, quizzes and exam questions", u:"https://projects.mamar.site/maths-study/", k:"math study exam", added:"2026-12-25" },
    { g:"D", n:"Grade 8 Science Revision", d:"Biology, chemistry and physics", u:"https://projects.mamar.site/science-study/", k:"science study exam", added:"2026-12-19" },
    { g:"D", n:"Classroom Monitor", d:"Camera concept that flags classroom behaviour", u:"https://projects.mamar.site/algorithm-concept/", k:"student camera algorithm" },

    { g:"E", n:"Kleza Car Wash", d:"Al Sharafiyah, Jeddah", u:"https://projects.mamar.site/kleza/", k:"كليزا مغسلة car wash" },
    { g:"E", n:"Eco Car Wash", d:"Mishrifah, Jeddah", u:"https://projects.mamar.site/ecocarwash/", k:"ايكو مغسلة car wash" },
    { g:"E", n:"Alkhayyal Salon", d:"Barber, Al Zahra, Jeddah", u:"https://projects.mamar.site/Saloon-Alkhayyal/", k:"صالون الخيال barber" },
    { g:"E", n:"High End Care", d:"Barber, Al Rawdah, Jeddah", u:"https://projects.mamar.site/High-End-Care/", k:"العناية الرفيعة barber" },

    { g:"F", n:"VO1DSH3D", d:"Clothing shop", u:"https://projects.mamar.site/voidshed/", k:"voidshed clothes shop", added:"2026-12-24" },
    { g:"F", n:"Moos 21 Barber", d:"Al Shakireen, Jeddah", u:"https://projects.mamar.site/Moos-21-Barber/", k:"موس ٢١ barber", added:"2026-12-17" },
    { g:"F", n:"Haircube", d:"Barber with booking", u:"https://projects.mamar.site/haircube/", k:"barber" },
    { g:"F", n:"H Alami", d:"Barber with booking", u:"https://projects.mamar.site/H-alami/", k:"barber" },
    { g:"F", n:"Majed Barbershop", d:"Jeddah", u:"https://projects.mamar.site/Majed-Barbershop/", k:"ماجد barber صالون" },
    { g:"F", n:"Nice & Special", d:"Barber, Al Salamah", u:"https://projects.mamar.site/Nice-and-Special/", k:"barber" },
    { g:"F", n:"Nine Minutes Barber", d:"Al Salamah, Jeddah", u:"https://projects.mamar.site/Nine-Minutes-Barber/", k:"barber" },
    { g:"F", n:"OCHO Salon", d:"Barber, Al Marwah", u:"https://projects.mamar.site/OCHO-Salon/", k:"barber" },
    { g:"F", n:"Gent Spa", d:"Men's grooming and spa", u:"https://projects.mamar.site/Gent-Spa/", k:"barber spa" },
    { g:"F", n:"Al Shamel Car Wash", d:"24 hours, Al Rabwa", u:"https://projects.mamar.site/Al-Shamel-Car-Wash/", k:"الشامل مغسلة" },
    { g:"F", n:"CLUB WASH", d:"Car wash, Jeddah", u:"https://projects.mamar.site/CLUB-WASH/", k:"مغسلة car wash" },
    { g:"F", n:"Double Q Car Wash", d:"Automatic, Al Marwah", u:"https://projects.mamar.site/Double-Q-Car-Wash/", k:"مغسلة" },
    { g:"F", n:"Fly Wash", d:"Mobile car wash", u:"https://projects.mamar.site/Fly-Wash/", k:"مغسلة" },
    { g:"F", n:"Yazan Car Wash", d:"Jeddah", u:"https://projects.mamar.site/YAZAN-Car-Wash/", k:"يزن مغسلة car wash" },
    { g:"F", n:"Al Naqaa Detailing", d:"Al Marwah, Jeddah", u:"https://projects.mamar.site/Al-Naqaa-Detailing/", k:"النقاء car wash detailing" },
    { g:"F", n:"Triple One", d:"Tint, paint protection, ceramic", u:"https://projects.mamar.site/Triple-One/", k:"ppf film" },
    { g:"F", n:"Viper Smart Films", d:"Tint and paint protection", u:"https://projects.mamar.site/Viper-Smart-Films/", k:"ppf film" },
    { g:"F", n:"Golden Tahani Laundry", d:"24 hours, Al Rawdah", u:"https://projects.mamar.site/Golden-Tahani-Laundry/", k:"مغسلة ملابس" },
    { g:"F", n:"Jeddah Kart", d:"Go-kart track", u:"https://projects.mamar.site/jeddah-kart/", k:"karting كارتنج" },
    { g:"F", n:"AGS Contracting", d:"Contracting company", u:"https://projects.mamar.site/ags/", k:"مقاولات" },
    { g:"F", n:"Saqya", d:"Water charity template", u:"https://projects.mamar.site/place-holder/", k:"سقيا charity placeholder" },
    { g:"F", n:"Uslub, first version", d:"The pitch that came before uslub-sa.com", u:"https://projects.mamar.site/Uslub/", k:"أسلوب العمران" },

    { g:"G", s:"down", n:"Exam Timer", d:"examtimer.art does not load", c:"https://github.com/ahmedps520-svg/exam-timer" },
    { g:"G", s:"down", n:"The Noir website", d:"noir.website does not load", k:"noir" },
    { g:"G", s:"down", n:"Lumora's own address", d:"lumorastudio.website does not load. The app is in group B" },
    { g:"G", s:"down", n:"DopaCart's old address", d:"dopacart.com is up for sale. The app is in group B" },

    { g:"G", s:"staff", n:"Alfikr Alsaad attendance", d:"Web, iPhone and Android", k:"الفكر الصاعد alfikr" },
    { g:"G", s:"staff", n:"Uslub attendance", d:"Web and iPhone", k:"أسلوب العمران uslub" },
    { g:"G", s:"staff", n:"AGS Dismissal", d:"School pick-up queue", k:"ags school" },
    { g:"G", s:"staff", n:"Mamar Email Formatter", d:"Internal tool" },

    { g:"G", s:"app", n:"Lisan", d:"iPhone keyboard that translates as you type", c:"https://github.com/ahmedps520-svg/lisan-keyboard", k:"لسان translate" },
    { g:"G", s:"app", n:"The Noir", d:"iPhone app", c:"https://github.com/ahmedps520-svg/noir" },
    { g:"G", s:"app", n:"Emberline", d:"AI video editor for PC, iPhone and iPad", c:"https://github.com/ahmedps520-svg/emberline", k:"video" },
    { g:"G", s:"app", n:"RAWFACE", d:"iPhone app", c:"https://github.com/ahmedps520-svg/RAWFACE" },
    { g:"G", s:"app", n:"OMNIA", d:"Local AI workstation for iPad Pro", c:"https://github.com/ahmedps520-svg/OMNIA" },
    { g:"G", s:"app", n:"iDeck", d:"Steam games on iPad", c:"https://github.com/ahmedps520-svg/iDeck" },
    { g:"G", s:"app", n:"MASAR", d:"Jeddah driving simulator for iPad Pro", c:"https://github.com/ahmedps520-svg/MASAR", k:"مسار" },
    { g:"G", s:"app", n:"macOS on iPad", d:"Virtual Mac on an iPad Pro", c:"https://github.com/ahmedps520-svg/macos" },
    { g:"G", s:"app", n:"Car Browser", d:"Android app for a Changan car screen", c:"https://github.com/ahmedps520-svg/car-app-android" },
    { g:"G", s:"app", n:"CarPlay video and browser", d:"iPhone app", c:"https://github.com/ahmedps520-svg/apple-car-play-ipa" },
    { g:"G", s:"app", n:"MLX Swift playgrounds", d:"AI experiments on iPad", c:"https://github.com/ahmedps520-svg/Mlx-swift-playground" },

    { g:"G", s:"local", n:"REVOLT", d:"Racing game" },
    { g:"G", s:"local", n:"FORGEBASE", d:"Backend for other projects" },
    { g:"G", s:"local", n:"TV home screen and party games", d:"For the Sony and LG TVs", k:"dub night android tv os" },
    { g:"G", s:"local", n:"Highway Rush", d:"Scratch racing game" },
    { g:"G", s:"local", n:"Restroom Entry Monitor", d:"Visit timer prototype" },
    { g:"G", s:"local", n:"The Ahmed Daily", d:"Morning newspaper, printed at home" },
    { g:"G", s:"local", n:"Ags haven", d:"Discord server", k:"discord minecraft" },
    { g:"G", s:"local", n:"Minecraft server app", d:"Hosts servers on Windows" },
    { g:"G", s:"local", n:"BeamNG server", d:"Multiplayer hosting" },
    { g:"G", s:"local", n:"Fortnite Creative map", d:"Private map" },
    { g:"G", s:"local", n:"OpenClaw setup", d:"AI agent on a Windows PC" },
    { g:"G", s:"local", n:"Saudi desert shooter", d:"Early idea", c:"https://github.com/ahmedps520-svg/Saudi-dessert", k:"saqr saudi dessert" }
  ]
};

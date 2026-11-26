/* ============================================================

   DATA — 225 real Indian destinations with accessibility scores

============================================================ */

const PLACES = [{"name":"Konark Sun Temple","location":"Konark, Odisha","state":"Odisha","description":"The Konark Sun Temple is a magnificent 13th-century temple designed in the shape of a giant chariot and is a UNESCO World Heritage Site.","category":"Heritage","lat":19.8876,"lng":86.0945,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":80,"cognitive":75,"age":80}}},{"name":"Jagannath Temple","location":"Puri, Odisha","state":"Odisha","description":"The Jagannath Temple is one of India's major pilgrimage destinations and is famous for the annual Rath Yatra.","category":"Religious","lat":19.8049,"lng":85.8179,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":80,"hearing":75,"cognitive":70,"age":80}}},{"name":"Lingaraj Temple","location":"Bhubaneswar, Odisha","state":"Odisha","description":"Lingaraj Temple is one of the oldest and most important temples in Bhubaneswar, showcasing the distinctive Kalinga style of architecture.","category":"Religious","lat":20.238,"lng":85.8339,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":80,"hearing":75,"cognitive":70,"age":65}}},{"name":"Udayagiri and Khandagiri Caves","location":"Bhubaneswar, Odisha","state":"Odisha","description":"The Udayagiri and Khandagiri Caves are ancient rock-cut caves associated with Jain traditions and the history of ancient Kalinga.","category":"Heritage","lat":20.2617,"lng":85.7868,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":75,"cognitive":65,"age":55}}},{"name":"Chilika Lake","location":"Odisha","state":"Odisha","description":"Chilika Lake is a large brackish water lagoon famous for migratory birds, dolphins and its scenic coastal landscape.","category":"Nature","lat":19.7,"lng":85.32,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":65,"visual":80,"hearing":75,"cognitive":80,"age":70}}},{"name":"Dhauli Shanti Stupa","location":"Dhauli, Odisha","state":"Odisha","description":"Dhauli Shanti Stupa is a prominent Buddhist peace monument associated with Emperor Ashoka and the spread of Buddhism.","category":"Heritage","lat":20.1928,"lng":85.839,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":85,"hearing":80,"cognitive":85,"age":85}}},{"name":"Barabati Fort","location":"Cuttack, Odisha","state":"Odisha","description":"Barabati Fort is a historic fort associated with the medieval history of Cuttack and the Ganga dynasty.","category":"Heritage","lat":20.48,"lng":85.87,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":65,"hearing":65,"cognitive":75,"age":75}}},{"name":"Similipal National Park","location":"Mayurbhanj, Odisha","state":"Odisha","description":"Similipal National Park is a large forested protected area known for waterfalls, wildlife and rich biodiversity.","category":"Nature","lat":21.6,"lng":86.5,"bestTime":"November - June","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":75,"hearing":70,"cognitive":65,"age":50}}},{"name":"Raghurajpur Artist Village","location":"Puri, Odisha","state":"Odisha","description":"Raghurajpur is a heritage crafts village famous for Pattachitra paintings, traditional handicrafts and cultural traditions.","category":"Culture","lat":19.883,"lng":85.85,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":true},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":70,"visual":75,"hearing":65,"cognitive":80,"age":75}}},{"name":"Barunei Hills","location":"Khurda, Odisha","state":"Odisha","description":"Barunei Hills are a scenic and culturally significant destination known for forests, temples and historical associations.","category":"Nature","lat":20.18,"lng":85.62,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":60,"hearing":60,"cognitive":60,"age":45}}},{"name":"Dassam Falls","location":"Ranchi, Jharkhand","state":"Jharkhand","description":"Dassam Falls is a scenic waterfall on the Kanchi River surrounded by forested landscapes.","category":"Nature","lat":23.014,"lng":85.419,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":70,"hearing":60,"cognitive":60,"age":50}}},{"name":"Hundru Falls","location":"Ranchi, Jharkhand","state":"Jharkhand","description":"Hundru Falls is one of Jharkhand's most famous waterfalls, created where the Subarnarekha River drops dramatically over a rocky edge.","category":"Nature","lat":23.45,"lng":85.6,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":70,"hearing":60,"cognitive":60,"age":50}}},{"name":"Jonha Falls","location":"Ranchi, Jharkhand","state":"Jharkhand","description":"Jonha Falls is a picturesque waterfall surrounded by forests and rocky terrain near Ranchi.","category":"Nature","lat":23.25,"lng":85.78,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":70,"hearing":60,"cognitive":60,"age":50}}},{"name":"Rock Garden Ranchi","location":"Ranchi, Jharkhand","state":"Jharkhand","description":"Rock Garden is a popular recreational attraction in Ranchi built around natural rock formations and landscaped areas.","category":"Nature","lat":23.407,"lng":85.32,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":true},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":75,"hearing":65,"cognitive":85,"age":80}}},{"name":"Jagannath Temple Ranchi","location":"Ranchi, Jharkhand","state":"Jharkhand","description":"Jagannath Temple in Ranchi is a historic temple situated on a hill and known for its annual Rath Yatra.","category":"Religious","lat":23.34,"lng":85.29,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":80,"hearing":75,"cognitive":70,"age":65}}},{"name":"Betla National Park","location":"Latehar, Jharkhand","state":"Jharkhand","description":"Betla National Park is a wildlife destination known for forests, elephants, tigers, waterfalls and diverse wildlife.","category":"Nature","lat":23.89,"lng":84.19,"bestTime":"November - April","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":75,"hearing":70,"cognitive":75,"age":55}}},{"name":"Deoghar Baidyanath Temple","location":"Deoghar, Jharkhand","state":"Jharkhand","description":"Baidyanath Temple is one of the important Hindu pilgrimage destinations and is associated with the Jyotirlinga tradition.","category":"Religious","lat":24.485,"lng":86.695,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":80,"hearing":75,"cognitive":75,"age":80}}},{"name":"Parasnath Hill","location":"Giridih, Jharkhand","state":"Jharkhand","description":"Parasnath Hill is a major Jain pilgrimage destination surrounded by forested hills and temples.","category":"Religious","lat":23.96,"lng":86.15,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":40,"visual":75,"hearing":70,"cognitive":60,"age":40}}},{"name":"Maluti Temples","location":"Dumka, Jharkhand","state":"Jharkhand","description":"The Maluti Temples are a historic group of terracotta temples known for their traditional architecture and intricate artwork.","category":"Heritage","lat":24.05,"lng":87.8,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":true},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":65,"visual":75,"hearing":60,"cognitive":75,"age":70}}},{"name":"Usri Falls","location":"Giridih, Jharkhand","state":"Jharkhand","description":"Usri Falls is a scenic waterfall surrounded by rocky terrain and greenery and is a popular nature attraction in Jharkhand.","category":"Nature","lat":24.21,"lng":86.35,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":70,"hearing":60,"cognitive":60,"age":50}}},{"name":"Victoria Memorial","location":"Kolkata, West Bengal","state":"West Bengal","description":"Victoria Memorial is a grand marble monument and museum surrounded by beautiful gardens in Kolkata.","category":"Heritage","lat":22.5448,"lng":88.3426,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":95,"visual":90,"hearing":90,"cognitive":90,"age":95}}},{"name":"Howrah Bridge","location":"Kolkata, West Bengal","state":"West Bengal","description":"Howrah Bridge is one of Kolkata's most recognizable landmarks and an important engineering landmark over the Hooghly River.","category":"Heritage","lat":22.5958,"lng":88.2636,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":false},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":false,"restArea":false,"lowWalkingDistance":true},"scores":{"mobility":65,"visual":65,"hearing":60,"cognitive":70,"age":65}}},{"name":"Indian Museum","location":"Kolkata, West Bengal","state":"West Bengal","description":"Indian Museum is one of India's oldest and largest museums, featuring collections of archaeology, art, fossils and cultural history.","category":"Museum","lat":22.5579,"lng":88.3501,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":90,"cognitive":90,"age":95}}},{"name":"Dakshineswar Kali Temple","location":"Kolkata, West Bengal","state":"West Bengal","description":"Dakshineswar Kali Temple is a famous riverside Hindu temple dedicated to Goddess Kali and associated with Ramakrishna Paramahamsa.","category":"Religious","lat":22.655,"lng":88.357,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":80,"hearing":75,"cognitive":75,"age":85}}},{"name":"Belur Math","location":"Howrah, West Bengal","state":"West Bengal","description":"Belur Math is the headquarters of the Ramakrishna Math and Mission and is known for its distinctive architecture and peaceful surroundings.","category":"Religious","lat":22.6324,"lng":88.3528,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":90,"age":95}}},{"name":"Darjeeling Himalayan Railway","location":"Darjeeling, West Bengal","state":"West Bengal","description":"The Darjeeling Himalayan Railway is a historic mountain railway famous for its scenic journey through the hills.","category":"Heritage","lat":27.041,"lng":88.2663,"bestTime":"March - May","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":65,"visual":85,"hearing":75,"cognitive":80,"age":75}}},{"name":"Sundarbans National Park","location":"South 24 Parganas, West Bengal","state":"West Bengal","description":"Sundarbans National Park is a UNESCO World Heritage Site and famous for mangrove forests and Bengal tigers.","category":"Nature","lat":21.9497,"lng":88.8988,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":75,"cognitive":65,"age":55}}},{"name":"Bishnupur Terracotta Temples","location":"Bishnupur, West Bengal","state":"West Bengal","description":"Bishnupur is famous for its historic terracotta temples and distinctive Bengali architecture.","category":"Heritage","lat":23.073,"lng":87.32,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":85,"hearing":75,"cognitive":80,"age":80}}},{"name":"St. Paul's Cathedral","location":"Kolkata, West Bengal","state":"West Bengal","description":"St. Paul's Cathedral is a historic Anglican cathedral known for its Gothic Revival architecture and peaceful surroundings.","category":"Heritage","lat":22.5448,"lng":88.3425,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":true,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":75,"hearing":65,"cognitive":85,"age":90}}},{"name":"Kalighat Kali Temple","location":"Kolkata, West Bengal","state":"West Bengal","description":"Kalighat Kali Temple is one of Kolkata's most important Hindu temples and an important pilgrimage destination.","category":"Religious","lat":22.5215,"lng":88.342,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":false},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":75,"hearing":70,"cognitive":55,"age":50}}},{"name":"Mahabodhi Temple","location":"Bodh Gaya, Bihar","state":"Bihar","description":"The Mahabodhi Temple is an important Buddhist pilgrimage site associated with the enlightenment of Gautama Buddha.","category":"Religious","lat":24.695,"lng":84.9911,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":85,"age":90}}},{"name":"Nalanda University Ruins","location":"Nalanda, Bihar","state":"Bihar","description":"The ruins of Nalanda represent one of the ancient world's great centres of learning and Buddhist scholarship.","category":"Heritage","lat":25.1368,"lng":85.4431,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":85,"hearing":80,"cognitive":85,"age":85}}},{"name":"Rajgir","location":"Rajgir, Bihar","state":"Bihar","description":"Rajgir is an ancient city associated with Buddhist and Jain traditions and surrounded by scenic hills.","category":"Heritage","lat":25.028,"lng":85.42,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":85,"hearing":80,"cognitive":80,"age":65}}},{"name":"Vaishali","location":"Vaishali, Bihar","state":"Bihar","description":"Vaishali is an ancient historical site associated with Buddhism, Jainism and the early republican traditions of India.","category":"Heritage","lat":25.99,"lng":85.13,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":85,"hearing":80,"cognitive":85,"age":85}}},{"name":"Patna Museum","location":"Patna, Bihar","state":"Bihar","description":"Patna Museum houses important archaeological, historical and artistic collections from Bihar and surrounding regions.","category":"Museum","lat":25.6093,"lng":85.1376,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":90,"age":95}}},{"name":"Golghar","location":"Patna, Bihar","state":"Bihar","description":"Golghar is a historic granary in Patna built during the British period and is one of the city's iconic landmarks.","category":"Heritage","lat":25.62,"lng":85.14,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":true},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":70,"hearing":65,"cognitive":80,"age":75}}},{"name":"Sher Shah Suri Tomb","location":"Sasaram, Bihar","state":"Bihar","description":"The tomb of Sher Shah Suri is a magnificent historical monument surrounded by a large water tank.","category":"Heritage","lat":24.949,"lng":84,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":75,"cognitive":80,"age":80}}},{"name":"Vikramshila Ruins","location":"Bhagalpur, Bihar","state":"Bihar","description":"Vikramshila was a major ancient Buddhist university and its archaeological remains preserve an important centre of learning.","category":"Heritage","lat":25.3,"lng":87.27,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":80,"hearing":75,"cognitive":80,"age":75}}},{"name":"Jal Mandir Pawapuri","location":"Pawapuri, Bihar","state":"Bihar","description":"Jal Mandir is a beautiful Jain temple situated in the middle of a lotus-filled water body and associated with Lord Mahavira.","category":"Religious","lat":25.09,"lng":85.65,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":85,"hearing":80,"cognitive":85,"age":90}}},{"name":"Mundeshwari Devi Temple","location":"Kaimur, Bihar","state":"Bihar","description":"Mundeshwari Devi Temple is an ancient temple situated on a hill and is considered one of India's old surviving temple structures.","category":"Religious","lat":24.99,"lng":83.61,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":75,"hearing":70,"cognitive":65,"age":50}}},{"name":"Taj Mahal","location":"Agra, Uttar Pradesh","state":"Uttar Pradesh","description":"The Taj Mahal is one of India's most famous monuments and a UNESCO World Heritage Site.","category":"Heritage","lat":27.1751,"lng":78.0421,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":95,"visual":90,"hearing":90,"cognitive":85,"age":95}}},{"name":"Agra Fort","location":"Agra, Uttar Pradesh","state":"Uttar Pradesh","description":"Agra Fort is a massive historic fort and UNESCO World Heritage Site that played an important role in Mughal history.","category":"Heritage","lat":27.1795,"lng":78.0211,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":85,"hearing":85,"cognitive":85,"age":90}}},{"name":"Fatehpur Sikri","location":"Fatehpur Sikri, Uttar Pradesh","state":"Uttar Pradesh","description":"Fatehpur Sikri is a historic Mughal city known for its monumental architecture and UNESCO World Heritage status.","category":"Heritage","lat":27.0945,"lng":77.6679,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":80,"visual":85,"hearing":85,"cognitive":80,"age":75}}},{"name":"Varanasi Ghats","location":"Varanasi, Uttar Pradesh","state":"Uttar Pradesh","description":"The ghats of Varanasi along the Ganges are famous for their spiritual traditions, ceremonies and cultural significance.","category":"Culture","lat":25.3176,"lng":83.0107,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":false},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":80,"hearing":75,"cognitive":60,"age":50}}},{"name":"Sarnath","location":"Sarnath, Uttar Pradesh","state":"Uttar Pradesh","description":"Sarnath is an important Buddhist pilgrimage site where Gautama Buddha is traditionally said to have delivered his first sermon.","category":"Heritage","lat":25.381,"lng":83.022,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":90,"age":90}}},{"name":"Bara Imambara","location":"Lucknow, Uttar Pradesh","state":"Uttar Pradesh","description":"Bara Imambara is a historic architectural complex in Lucknow famous for its grand halls and distinctive Awadhi architecture.","category":"Heritage","lat":26.869,"lng":80.912,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":80,"hearing":75,"cognitive":65,"age":60}}},{"name":"Ayodhya Ram Mandir","location":"Ayodhya, Uttar Pradesh","state":"Uttar Pradesh","description":"Ram Mandir is a major Hindu pilgrimage destination in Ayodhya and an important contemporary religious landmark.","category":"Religious","lat":26.795,"lng":82.199,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":true},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":95,"visual":95,"hearing":90,"cognitive":90,"age":95}}},{"name":"Jhansi Fort","location":"Jhansi, Uttar Pradesh","state":"Uttar Pradesh","description":"Jhansi Fort is a historic hilltop fort associated with Rani Lakshmibai and the history of the Indian Rebellion of 1857.","category":"Heritage","lat":25.4589,"lng":78.5799,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":80,"hearing":75,"cognitive":65,"age":55}}},{"name":"Chitrakoot","location":"Chitrakoot, Uttar Pradesh","state":"Uttar Pradesh","description":"Chitrakoot is a culturally significant pilgrimage destination associated with the Ramayana and surrounded by forests, rivers and temples.","category":"Religious","lat":25.2,"lng":80.86,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":80,"hearing":75,"cognitive":80,"age":70}}},{"name":"Dudhwa National Park","location":"Lakhimpur Kheri, Uttar Pradesh","state":"Uttar Pradesh","description":"Dudhwa National Park is a wildlife destination known for its forests, grasslands, tigers, elephants and diverse birdlife.","category":"Nature","lat":28.5,"lng":80.65,"bestTime":"November - April","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":75,"hearing":70,"cognitive":75,"age":55}}},{"name":"Meenakshi Amman Temple","location":"Madurai, Tamil Nadu","state":"Tamil Nadu","description":"Meenakshi Amman Temple is a historic Hindu temple famous for its colorful gopurams, intricate sculptures and Dravidian architecture.","category":"Religious","lat":9.9195,"lng":78.1193,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":75,"visual":85,"hearing":80,"cognitive":75,"age":75}}},{"name":"Hampi","location":"Hampi, Karnataka","state":"Karnataka","description":"Hampi is a UNESCO World Heritage Site featuring the spectacular ruins of the Vijayanagara Empire, ancient temples and historic monuments.","category":"Heritage","lat":15.335,"lng":76.46,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":80,"hearing":80,"cognitive":70,"age":60}}},{"name":"Marina Beach","location":"Chennai, Tamil Nadu","state":"Tamil Nadu","description":"Marina Beach is one of India's longest urban beaches and a major attraction in Chennai known for its coastline, promenade and sunrise views.","category":"Nature","lat":13.05,"lng":80.2824,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":70,"hearing":75,"cognitive":80,"age":85}}},{"name":"City Palace","location":"Udaipur, Rajasthan","state":"Rajasthan","description":"The City Palace of Udaipur is a magnificent palace complex overlooking Lake Pichola and showcasing the royal heritage of Mewar.","category":"Heritage","lat":24.5764,"lng":73.6835,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":80,"visual":90,"hearing":85,"cognitive":85,"age":80}}},{"name":"Agra Fort","location":"Agra, Uttar Pradesh","state":"Uttar Pradesh","description":"Agra Fort is a historic Mughal fort built primarily of red sandstone and is an important UNESCO World Heritage Site.","category":"Heritage","lat":27.1795,"lng":78.0211,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":85,"visual":85,"hearing":85,"cognitive":80,"age":80}}},{"name":"Jallianwala Bagh","location":"Amritsar, Punjab","state":"Punjab","description":"Jallianwala Bagh is a historic memorial in Amritsar that commemorates the victims of the 1919 massacre.","category":"Heritage","lat":31.62,"lng":74.88,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":85,"age":90}}},{"name":"Darjeeling Himalayan Railway","location":"Darjeeling, West Bengal","state":"West Bengal","description":"The Darjeeling Himalayan Railway is a historic mountain railway famous for its scenic journey through the hills of Darjeeling.","category":"Heritage","lat":27.041,"lng":88.2663,"bestTime":"October - December","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":80,"hearing":80,"cognitive":85,"age":80}}},{"name":"Khajuraho Temples","location":"Khajuraho, Madhya Pradesh","state":"Madhya Pradesh","description":"The Khajuraho Group of Monuments is a UNESCO World Heritage Site famous for its beautifully carved temples and remarkable medieval architecture.","category":"Heritage","lat":24.8318,"lng":79.9199,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":90,"hearing":85,"cognitive":85,"age":85}}},{"name":"Mahabalipuram","location":"Mahabalipuram, Tamil Nadu","state":"Tamil Nadu","description":"Mahabalipuram is a UNESCO World Heritage Site known for its ancient rock-cut temples, sculptures and Shore Temple along the Bay of Bengal.","category":"Heritage","lat":12.6169,"lng":80.1927,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":90,"hearing":85,"cognitive":85,"age":85}}},{"name":"Tirumala Tirupati Temple","location":"Tirupati, Andhra Pradesh","state":"Andhra Pradesh","description":"Tirumala Tirupati Temple is one of India's most visited pilgrimage destinations and is dedicated to Lord Venkateswara.","category":"Religious","lat":13.6833,"lng":79.3472,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":true},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":85,"visual":90,"hearing":90,"cognitive":80,"age":85}}},{"name":"Tawang Monastery","location":"Tawang, Arunachal Pradesh","state":"Arunachal Pradesh","description":"Tawang Monastery is one of the largest Buddhist monasteries in India and is surrounded by the spectacular Himalayan landscape.","category":"Religious","lat":27.586,"lng":91.859,"bestTime":"March - October","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":80,"hearing":75,"cognitive":70,"age":50}}},{"name":"Chitrakote Falls","location":"Bastar, Chhattisgarh","state":"Chhattisgarh","description":"Chitrakote Falls is a spectacular waterfall on the Indravati River, often called the Niagara Falls of India because of its broad horseshoe shape.","category":"Nature","lat":19.204,"lng":81.698,"bestTime":"July - October","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":70,"hearing":75,"cognitive":75,"age":55}}},{"name":"Basilica of Bom Jesus","location":"Old Goa, Goa","state":"Goa","description":"The Basilica of Bom Jesus is a historic church in Old Goa and an important example of Portuguese colonial architecture.","category":"Heritage","lat":15.5009,"lng":73.911,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":90,"age":90}}},{"name":"Kurukshetra","location":"Kurukshetra, Haryana","state":"Haryana","description":"Kurukshetra is an important historical and pilgrimage destination traditionally associated with the Mahabharata and the Bhagavad Gita.","category":"Religious","lat":29.9695,"lng":76.8783,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":90,"age":90}}},{"name":"Rohtang Pass","location":"Manali, Himachal Pradesh","state":"Himachal Pradesh","description":"Rohtang Pass is a spectacular Himalayan mountain pass known for snow-covered landscapes, glaciers and panoramic mountain views.","category":"Nature","lat":32.371,"lng":77.248,"bestTime":"May - October","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":35,"visual":65,"hearing":70,"cognitive":60,"age":40}}},{"name":"Betla National Park","location":"Latehar, Jharkhand","state":"Jharkhand","description":"Betla National Park is a beautiful wildlife destination known for forests, waterfalls, wildlife and the historic Palamu Forts.","category":"Nature","lat":23.887,"lng":84.19,"bestTime":"November - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":75,"hearing":75,"cognitive":75,"age":55}}},{"name":"Loktak Lake","location":"Moirang, Manipur","state":"Manipur","description":"Loktak Lake is the largest freshwater lake in northeastern India and is famous for its floating phumdis and scenic landscape.","category":"Nature","lat":24.55,"lng":93.7833,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":60,"visual":75,"hearing":75,"cognitive":80,"age":70}}},{"name":"Living Root Bridges","location":"Cherrapunji, Meghalaya","state":"Meghalaya","description":"The living root bridges of Meghalaya are remarkable natural structures created by guiding the roots of rubber fig trees across streams and valleys.","category":"Nature","lat":25.27,"lng":91.73,"bestTime":"October - April","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":30,"visual":75,"hearing":70,"cognitive":60,"age":35}}},{"name":"Aizawl","location":"Aizawl, Mizoram","state":"Mizoram","description":"Aizawl is the capital of Mizoram, situated among green hills and known for its scenic viewpoints, local culture and surrounding landscapes.","category":"Culture","lat":23.7271,"lng":92.7176,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":75,"hearing":75,"cognitive":80,"age":70}}},{"name":"Kohima","location":"Kohima, Nagaland","state":"Nagaland","description":"Kohima is the capital of Nagaland and is known for its beautiful hills, indigenous Naga culture and historic sites.","category":"Culture","lat":25.6751,"lng":94.1086,"bestTime":"October - May","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":75,"hearing":75,"cognitive":80,"age":70}}},{"name":"Chilika Lake","location":"Odisha","state":"Odisha","description":"Chilika Lake is a large brackish water lagoon famous for migratory birds, dolphins and its rich coastal ecosystem.","category":"Nature","lat":19.7,"lng":85.32,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":65,"visual":80,"hearing":80,"cognitive":80,"age":70}}},{"name":"City Palace Udaipur","location":"Udaipur, Rajasthan","state":"Rajasthan","description":"City Palace Udaipur is a magnificent palace complex overlooking Lake Pichola and showcasing the royal heritage of Mewar.","category":"Heritage","lat":24.5764,"lng":73.6835,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":85,"visual":90,"hearing":85,"cognitive":85,"age":80}}},{"name":"Tsomgo Lake","location":"Gangtok, Sikkim","state":"Sikkim","description":"Tsomgo Lake is a high-altitude glacial lake surrounded by Himalayan mountains and is one of Sikkim's popular natural attractions.","category":"Nature","lat":27.374,"lng":88.765,"bestTime":"April - June","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":35,"visual":70,"hearing":70,"cognitive":60,"age":40}}},{"name":"Meenakshi Amman Temple","location":"Madurai, Tamil Nadu","state":"Tamil Nadu","description":"Meenakshi Amman Temple is a historic Hindu temple famous for its elaborate Dravidian architecture, towering gopurams and detailed sculptures.","category":"Religious","lat":9.9195,"lng":78.1193,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":80,"visual":90,"hearing":85,"cognitive":80,"age":75}}},{"name":"Neermahal Palace","location":"Melaghar, Tripura","state":"Tripura","description":"Neermahal Palace is a beautiful former royal palace located in the middle of Rudrasagar Lake and combines Indian and Mughal architectural styles.","category":"Heritage","lat":23.4937,"lng":91.315,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":65,"visual":80,"hearing":80,"cognitive":80,"age":70}}},{"name":"Agra Fort","location":"Agra, Uttar Pradesh","state":"Uttar Pradesh","description":"Agra Fort is a historic Mughal fortress built primarily of red sandstone and is recognized as a UNESCO World Heritage Site.","category":"Heritage","lat":27.1795,"lng":78.0211,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":85,"visual":90,"hearing":85,"cognitive":85,"age":80}}},{"name":"Valley of Flowers","location":"Chamoli, Uttarakhand","state":"Uttarakhand","description":"Valley of Flowers National Park is famous for its alpine meadows, colorful flowers and spectacular Himalayan scenery.","category":"Nature","lat":30.728,"lng":79.605,"bestTime":"July - September","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":25,"visual":70,"hearing":70,"cognitive":55,"age":30}}},{"name":"Darjeeling","location":"Darjeeling, West Bengal","state":"West Bengal","description":"Darjeeling is a famous Himalayan hill station known for tea gardens, mountain views, the Darjeeling Himalayan Railway and colonial heritage.","category":"Hill Station","lat":27.041,"lng":88.2663,"bestTime":"March - May","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":80,"hearing":80,"cognitive":80,"age":65}}},{"name":"Visakhapatnam","location":"Visakhapatnam, Andhra Pradesh","state":"Andhra Pradesh","description":"Visakhapatnam is a coastal city known for its beaches, hills, natural beauty and important cultural attractions.","category":"Nature","lat":17.6868,"lng":83.2185,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":80,"hearing":85,"cognitive":85,"age":85}}},{"name":"Majuli","location":"Majuli, Assam","state":"Assam","description":"Majuli is a river island in the Brahmaputra known for its Satras, traditional Assamese culture, festivals and scenic landscapes.","category":"Culture","lat":27.0016,"lng":94.2243,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":80,"hearing":75,"cognitive":80,"age":65}}},{"name":"Nalanda University Ruins","location":"Nalanda, Bihar","state":"Bihar","description":"The ancient Nalanda University ruins represent one of the world's earliest major residential universities and an important center of Buddhist learning.","category":"Heritage","lat":25.1357,"lng":85.4439,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":90,"hearing":85,"cognitive":90,"age":85}}},{"name":"Barnawapara Wildlife Sanctuary","location":"Baloda Bazar, Chhattisgarh","state":"Chhattisgarh","description":"Barnawapara Wildlife Sanctuary is a forested wildlife destination known for diverse flora, fauna and peaceful natural surroundings.","category":"Nature","lat":21.295,"lng":82.51,"bestTime":"November - June","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":75,"hearing":75,"cognitive":75,"age":50}}},{"name":"Somnath Temple","location":"Somnath, Gujarat","state":"Gujarat","description":"Somnath Temple is one of India's important pilgrimage sites and is traditionally regarded as the first among the twelve Jyotirlinga shrines.","category":"Religious","lat":20.888,"lng":70.401,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":true},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":90,"cognitive":90,"age":90}}},{"name":"Sultanpur National Park","location":"Gurugram, Haryana","state":"Haryana","description":"Sultanpur National Park is a popular bird sanctuary known for migratory birds and its peaceful wetland ecosystem.","category":"Nature","lat":28.461,"lng":76.889,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":80,"cognitive":85,"age":80}}},{"name":"Shimla","location":"Shimla, Himachal Pradesh","state":"Himachal Pradesh","description":"Shimla is a famous Himalayan hill station known for colonial architecture, scenic mountain views and historic attractions.","category":"Hill Station","lat":31.1048,"lng":77.1734,"bestTime":"March - June","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":85,"hearing":85,"cognitive":85,"age":70}}},{"name":"Palamu Fort","location":"Latehar, Jharkhand","state":"Jharkhand","description":"Palamu Fort consists of historic fortifications in the Palamu region and reflects the architectural and cultural history of the area.","category":"Heritage","lat":23.85,"lng":84.19,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":35,"visual":70,"hearing":75,"cognitive":60,"age":40}}},{"name":"Hampi","location":"Vijayanagara, Karnataka","state":"Karnataka","description":"Hampi is a UNESCO World Heritage Site featuring the spectacular ruins of the Vijayanagara Empire, temples, monuments and ancient markets.","category":"Heritage","lat":15.335,"lng":76.46,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":90,"hearing":85,"cognitive":70,"age":50}}},{"name":"Munnar","location":"Idukki, Kerala","state":"Kerala","description":"Munnar is a scenic hill station famous for tea plantations, misty mountains, forests and cool pleasant weather.","category":"Hill Station","lat":10.0889,"lng":77.0595,"bestTime":"September - May","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":80,"hearing":80,"cognitive":85,"age":70}}},{"name":"Khajuraho Temples","location":"Khajuraho, Madhya Pradesh","state":"Madhya Pradesh","description":"The Khajuraho Group of Monuments is a UNESCO World Heritage Site famous for its magnificent temples, sculptures and Nagara-style architecture.","category":"Heritage","lat":24.8318,"lng":79.9199,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":90,"hearing":85,"cognitive":85,"age":85}}},{"name":"Elephanta Caves","location":"Mumbai, Maharashtra","state":"Maharashtra","description":"The Elephanta Caves are ancient rock-cut cave temples located on Elephanta Island and are famous for their impressive sculptures.","category":"Heritage","lat":18.9633,"lng":72.9315,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":false},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":40,"visual":80,"hearing":80,"cognitive":65,"age":45}}},{"name":"Loktak Lake","location":"Moirang, Manipur","state":"Manipur","description":"Loktak Lake is the largest freshwater lake in Northeast India and is famous for its floating phumdis and unique natural ecosystem.","category":"Nature","lat":24.55,"lng":93.8,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":60,"visual":85,"hearing":80,"cognitive":80,"age":70}}},{"name":"Living Root Bridges","location":"Cherrapunji, Meghalaya","state":"Meghalaya","description":"The living root bridges of Meghalaya are remarkable natural structures created by guiding the roots of rubber fig trees across streams.","category":"Nature","lat":25.27,"lng":91.73,"bestTime":"October - April","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":25,"visual":85,"hearing":75,"cognitive":60,"age":30}}},{"name":"Aizawl","location":"Aizawl, Mizoram","state":"Mizoram","description":"Aizawl is the capital of Mizoram, situated among green hills and known for its scenic views, local culture and traditional heritage.","category":"Culture","lat":23.7271,"lng":92.7176,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":75,"hearing":80,"cognitive":80,"age":65}}},{"name":"Hornbill Festival","location":"Kisama, Nagaland","state":"Nagaland","description":"The Hornbill Festival celebrates the rich cultural heritage of Nagaland through traditional music, dance, food, crafts and indigenous traditions.","category":"Culture","lat":25.6,"lng":94.1,"bestTime":"December","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":80,"cognitive":75,"age":80}}},{"name":"Chilika Lake","location":"Odisha","state":"Odisha","description":"Chilika Lake is a large brackish water lagoon famous for migratory birds, dolphins, fishing communities and scenic boat rides.","category":"Nature","lat":19.7,"lng":85.3,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":60,"visual":85,"hearing":80,"cognitive":80,"age":70}}},{"name":"Jallianwala Bagh","location":"Amritsar, Punjab","state":"Punjab","description":"Jallianwala Bagh is a historic memorial in Amritsar that commemorates the victims of the 1919 massacre and serves as an important site of remembrance.","category":"Heritage","lat":31.62,"lng":74.88,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":90,"cognitive":90,"age":90}}},{"name":"City Palace Jaipur","location":"Jaipur, Rajasthan","state":"Rajasthan","description":"City Palace Jaipur is a historic royal complex featuring palaces, courtyards, museums and traditional Rajasthani and Mughal architecture.","category":"Heritage","lat":26.9258,"lng":75.8237,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":80,"visual":90,"hearing":90,"cognitive":85,"age":80}}},{"name":"Tsomgo Lake","location":"Gangtok, Sikkim","state":"Sikkim","description":"Tsomgo Lake is a high-altitude glacial lake surrounded by Himalayan mountains and is one of Sikkim's most popular natural attractions.","category":"Nature","lat":27.3747,"lng":88.761,"bestTime":"October - May","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":35,"visual":85,"hearing":80,"cognitive":80,"age":40}}},{"name":"Tirumala Venkateswara Temple","location":"Tirupati, Andhra Pradesh","state":"Andhra Pradesh","description":"Tirumala Venkateswara Temple is one of India's most visited pilgrimage destinations, located in the Tirumala hills.","category":"Religious","lat":13.6833,"lng":79.3472,"bestTime":"September - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":true},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":90,"cognitive":85,"age":90}}},{"name":"Udayagiri Caves","location":"Vidisha, Madhya Pradesh","state":"Madhya Pradesh","description":"Udayagiri Caves are ancient rock-cut caves containing important Hindu and Jain sculptures and inscriptions.","category":"Heritage","lat":23.525,"lng":77.811,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":80,"hearing":75,"cognitive":65,"age":50}}},{"name":"Kanha National Park","location":"Mandla, Madhya Pradesh","state":"Madhya Pradesh","description":"Kanha National Park is a famous wildlife reserve known for tigers, barasingha, forests and diverse wildlife.","category":"Nature","lat":22.3345,"lng":80.6115,"bestTime":"October - June","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":75,"cognitive":75,"age":55}}},{"name":"Lonavala","location":"Pune, Maharashtra","state":"Maharashtra","description":"Lonavala is a popular hill station known for green valleys, waterfalls, lakes and scenic Western Ghats landscapes.","category":"Hill Station","lat":18.7546,"lng":73.4062,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":80,"hearing":80,"cognitive":85,"age":70}}},{"name":"Panaji","location":"Panaji, Goa","state":"Goa","description":"Panaji is the capital of Goa, known for Portuguese-influenced architecture, colorful streets, churches and the Mandovi River.","category":"Culture","lat":15.4909,"lng":73.8278,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":80,"hearing":85,"cognitive":85,"age":85}}},{"name":"Ooty","location":"Nilgiris, Tamil Nadu","state":"Tamil Nadu","description":"Ooty is a popular hill station known for tea gardens, cool climate, lakes and beautiful Nilgiri Mountain scenery.","category":"Hill Station","lat":11.4102,"lng":76.695,"bestTime":"October - June","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":80,"hearing":80,"cognitive":85,"age":70}}},{"name":"Kanyakumari","location":"Kanyakumari, Tamil Nadu","state":"Tamil Nadu","description":"Kanyakumari is the southernmost point of mainland India and is famous for its ocean views, sunrise and sunset.","category":"Nature","lat":8.0883,"lng":77.5385,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":80,"cognitive":85,"age":80}}},{"name":"Coorg","location":"Kodagu, Karnataka","state":"Karnataka","description":"Coorg is a scenic hill region famous for coffee plantations, forests, waterfalls and beautiful mountain landscapes.","category":"Hill Station","lat":12.3375,"lng":75.8069,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":80,"hearing":80,"cognitive":85,"age":70}}},{"name":"Varkala Beach","location":"Varkala, Kerala","state":"Kerala","description":"Varkala is a coastal destination famous for its dramatic cliffs, Arabian Sea views, beaches and natural springs.","category":"Beach","lat":8.7379,"lng":76.7163,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":85,"hearing":80,"cognitive":80,"age":60}}},{"name":"Rishikesh","location":"Rishikesh, Uttarakhand","state":"Uttarakhand","description":"Rishikesh is a major spiritual and adventure destination situated beside the Ganga and surrounded by Himalayan foothills.","category":"Spiritual","lat":30.0869,"lng":78.2676,"bestTime":"September - November","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":75,"visual":85,"hearing":85,"cognitive":90,"age":75}}},{"name":"Mussoorie","location":"Dehradun, Uttarakhand","state":"Uttarakhand","description":"Mussoorie is a popular Himalayan hill station known for mountain views, colonial heritage and scenic viewpoints.","category":"Hill Station","lat":30.4599,"lng":78.0664,"bestTime":"March - June","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":80,"hearing":80,"cognitive":85,"age":70}}},{"name":"Darjeeling","location":"Darjeeling, West Bengal","state":"West Bengal","description":"Darjeeling is a famous Himalayan hill station known for tea gardens, mountain views and the historic Darjeeling Himalayan Railway.","category":"Hill Station","lat":27.041,"lng":88.2663,"bestTime":"March - May","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":85,"hearing":80,"cognitive":85,"age":65}}},{"name":"Gangtok","location":"Gangtok, Sikkim","state":"Sikkim","description":"Gangtok is the capital of Sikkim and a scenic Himalayan city known for monasteries, mountain views and local culture.","category":"Hill Station","lat":27.3389,"lng":88.6065,"bestTime":"October - May","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":80,"hearing":80,"cognitive":85,"age":70}}},{"name":"Tawang Monastery","location":"Tawang, Arunachal Pradesh","state":"Arunachal Pradesh","description":"Tawang Monastery is one of the largest Buddhist monasteries in India and is surrounded by spectacular Himalayan landscapes.","category":"Religious","lat":27.5861,"lng":91.8594,"bestTime":"March - October","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":40,"visual":85,"hearing":80,"cognitive":75,"age":45}}},{"name":"Matheran","location":"Raigad, Maharashtra","state":"Maharashtra","description":"Matheran is a vehicle-free hill station known for forest trails, viewpoints and peaceful natural surroundings.","category":"Hill Station","lat":18.986,"lng":73.271,"bestTime":"October - May","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":35,"visual":80,"hearing":75,"cognitive":80,"age":45}}},{"name":"Pushkar","location":"Pushkar, Rajasthan","state":"Rajasthan","description":"Pushkar is a historic pilgrimage town known for Pushkar Lake, temples, ghats and the famous annual camel fair.","category":"Religious","lat":26.4897,"lng":74.5511,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":80,"cognitive":80,"age":80}}},{"name":"Mehrangarh Fort","location":"Jodhpur, Rajasthan","state":"Rajasthan","description":"Mehrangarh Fort is one of India's grandest forts, rising above Jodhpur and containing palaces, courtyards and museums.","category":"Heritage","lat":26.2988,"lng":73.018,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":90,"hearing":85,"cognitive":85,"age":70}}},{"name":"Khajjiar","location":"Chamba, Himachal Pradesh","state":"Himachal Pradesh","description":"Khajjiar is a beautiful Himalayan meadow surrounded by forests and mountains and is popularly known as the Mini Switzerland of India.","category":"Nature","lat":32.5534,"lng":76.0593,"bestTime":"March - June","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":85,"hearing":80,"cognitive":80,"age":60}}},{"name":"Pangong Lake","location":"Leh, Ladakh","state":"Ladakh","description":"Pangong Lake is a spectacular high-altitude lake famous for its changing blue colors and dramatic Himalayan surroundings.","category":"Nature","lat":33.7595,"lng":78.667,"bestTime":"May - September","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":30,"visual":90,"hearing":80,"cognitive":65,"age":35}}},{"name":"Elephanta Caves","location":"Mumbai, Maharashtra","state":"Maharashtra","description":"The Elephanta Caves are a UNESCO World Heritage Site known for ancient rock-cut temples and impressive sculptures dedicated mainly to Shiva.","category":"Heritage","lat":18.9633,"lng":72.9315,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":80,"hearing":75,"cognitive":65,"age":55}}},{"name":"Shaniwar Wada","location":"Pune, Maharashtra","state":"Maharashtra","description":"Shaniwar Wada is a historic fortification in Pune that was once the seat of the Peshwas and is an important landmark of Maratha history.","category":"Heritage","lat":18.5196,"lng":73.8553,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":80,"hearing":80,"cognitive":80,"age":75}}},{"name":"Mahabaleshwar","location":"Mahabaleshwar, Maharashtra","state":"Maharashtra","description":"Mahabaleshwar is a scenic hill station in the Western Ghats famous for viewpoints, forests, valleys and pleasant weather.","category":"Nature","lat":17.9307,"lng":73.6477,"bestTime":"October - May","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":80,"hearing":80,"cognitive":80,"age":65}}},{"name":"Lonavala","location":"Lonavala, Maharashtra","state":"Maharashtra","description":"Lonavala is a popular hill station surrounded by lush green valleys, waterfalls, viewpoints and historic attractions.","category":"Nature","lat":18.7546,"lng":73.4062,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":80,"hearing":80,"cognitive":85,"age":75}}},{"name":"Matheran","location":"Matheran, Maharashtra","state":"Maharashtra","description":"Matheran is a hill station known for its forested landscape, viewpoints and peaceful environment away from motor vehicles.","category":"Nature","lat":18.985,"lng":73.2711,"bestTime":"October - May","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":80,"cognitive":80,"age":55}}},{"name":"Ganpatipule","location":"Ratnagiri, Maharashtra","state":"Maharashtra","description":"Ganpatipule is a coastal destination famous for its beach, scenic Konkan landscape and revered Ganpati temple.","category":"Beach","lat":17.1448,"lng":73.2665,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":80,"hearing":80,"cognitive":80,"age":65}}},{"name":"Tarkarli","location":"Sindhudurg, Maharashtra","state":"Maharashtra","description":"Tarkarli is a beautiful coastal destination known for its beaches, clear waters, backwaters and marine activities.","category":"Beach","lat":16.0394,"lng":73.4903,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":80,"hearing":80,"cognitive":80,"age":65}}},{"name":"Statue of Unity","location":"Ekta Nagar, Gujarat","state":"Gujarat","description":"The Statue of Unity is a monumental tribute to Sardar Vallabhbhai Patel and one of India's major modern tourist attractions.","category":"Heritage","lat":21.838,"lng":73.7191,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":true},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":95,"visual":95,"hearing":95,"cognitive":90,"age":95}}},{"name":"Adalaj Stepwell","location":"Adalaj, Gujarat","state":"Gujarat","description":"Adalaj Stepwell is an intricately carved historic stepwell near Ahmedabad, celebrated for its architecture and craftsmanship.","category":"Heritage","lat":23.1677,"lng":72.581,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":85,"hearing":80,"cognitive":75,"age":55}}},{"name":"Somnath Temple","location":"Somnath, Gujarat","state":"Gujarat","description":"Somnath Temple is one of the most revered pilgrimage sites in India and is traditionally regarded as the first of the twelve Jyotirlinga shrines.","category":"Religious","lat":20.888,"lng":70.401,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":true},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":92,"visual":90,"hearing":90,"cognitive":88,"age":92}}},{"name":"Dwarkadhish Temple","location":"Dwarka, Gujarat","state":"Gujarat","description":"Dwarkadhish Temple is a major Hindu pilgrimage site dedicated to Lord Krishna and is an important destination in Gujarat's spiritual tourism circuit.","category":"Religious","lat":22.2376,"lng":68.9674,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":88,"visual":88,"hearing":85,"cognitive":80,"age":88}}},{"name":"Gir National Park","location":"Sasan Gir, Gujarat","state":"Gujarat","description":"Gir National Park is famous for the Asiatic lion and is one of India's most important wildlife destinations.","category":"Nature","lat":21.1243,"lng":70.8242,"bestTime":"December - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":80,"hearing":75,"cognitive":80,"age":60}}},{"name":"Dholavira","location":"Kutch, Gujarat","state":"Gujarat","description":"Dholavira is an ancient Indus Valley Civilization archaeological site known for its sophisticated urban planning, reservoirs and structures.","category":"Heritage","lat":23.8864,"lng":70.212,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":80,"cognitive":70,"age":55}}},{"name":"Pavagadh Hill","location":"Panchmahal, Gujarat","state":"Gujarat","description":"Pavagadh is a historic hill destination known for Kalika Mata Temple, scenic landscapes and its cultural significance.","category":"Religious","lat":22.4669,"lng":73.5314,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":80,"hearing":80,"cognitive":75,"age":60}}},{"name":"Panaji","location":"Panaji, Goa","state":"Goa","description":"Panaji is the capital of Goa, known for Portuguese-influenced architecture, heritage neighbourhoods, churches and the Mandovi River.","category":"Heritage","lat":15.4909,"lng":73.8278,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":85,"hearing":85,"cognitive":90,"age":85}}},{"name":"Basilica of Bom Jesus","location":"Old Goa, Goa","state":"Goa","description":"The Basilica of Bom Jesus is a UNESCO World Heritage Site and one of the most important examples of Baroque architecture in Goa.","category":"Religious","lat":15.5009,"lng":73.911,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":85,"age":90}}},{"name":"Dudhsagar Waterfalls","location":"Goa","state":"Goa","description":"Dudhsagar Waterfalls is a spectacular multi-tiered waterfall surrounded by the forests of the Western Ghats.","category":"Nature","lat":15.3144,"lng":74.3144,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":40,"visual":80,"hearing":75,"cognitive":65,"age":45}}},{"name":"Mehrangarh Fort","location":"Jodhpur, Rajasthan","state":"Rajasthan","description":"Mehrangarh Fort is one of Rajasthan's most impressive forts, rising above Jodhpur and containing palaces, courtyards and museums.","category":"Heritage","lat":26.297,"lng":73.0183,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":90,"hearing":85,"cognitive":80,"age":65}}},{"name":"City Palace Udaipur","location":"Udaipur, Rajasthan","state":"Rajasthan","description":"The City Palace of Udaipur is a magnificent palace complex overlooking Lake Pichola and showcasing the architectural heritage of Mewar.","category":"Heritage","lat":24.5764,"lng":73.6835,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":80,"visual":90,"hearing":90,"cognitive":85,"age":80}}},{"name":"Khajuraho Temples","location":"Khajuraho, Madhya Pradesh","state":"Madhya Pradesh","description":"The Khajuraho Group of Monuments is a UNESCO World Heritage Site famous for its magnificent Hindu and Jain temples and intricate stone sculptures.","category":"Heritage","lat":24.8318,"lng":79.9199,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":90,"hearing":85,"cognitive":85,"age":85}}},{"name":"Orchha Fort","location":"Orchha, Madhya Pradesh","state":"Madhya Pradesh","description":"Orchha Fort is a historic complex on the Betwa River containing palaces, temples and monuments associated with the Bundela rulers.","category":"Heritage","lat":25.3519,"lng":78.64,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":85,"hearing":80,"cognitive":75,"age":60}}},{"name":"Gwalior Fort","location":"Gwalior, Madhya Pradesh","state":"Madhya Pradesh","description":"Gwalior Fort is one of India's most impressive hill forts, featuring historic palaces, temples and remarkable architecture.","category":"Heritage","lat":26.231,"lng":78.1734,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":90,"hearing":85,"cognitive":80,"age":65}}},{"name":"Jai Vilas Palace","location":"Gwalior, Madhya Pradesh","state":"Madhya Pradesh","description":"Jai Vilas Palace is a grand nineteenth-century palace known for its European-inspired architecture, royal interiors and museum collections.","category":"Heritage","lat":26.2037,"lng":78.1574,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":90,"hearing":90,"cognitive":90,"age":85}}},{"name":"Mandu","location":"Mandu, Madhya Pradesh","state":"Madhya Pradesh","description":"Mandu is a historic city famous for its Afghan-style architecture, ancient ruins, palaces, gateways and romantic legends.","category":"Heritage","lat":22.3333,"lng":75.4,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":85,"hearing":80,"cognitive":80,"age":65}}},{"name":"Jahaz Mahal","location":"Mandu, Madhya Pradesh","state":"Madhya Pradesh","description":"Jahaz Mahal is an elegant palace in Mandu built between two lakes, giving it the appearance of a ship floating on water.","category":"Heritage","lat":22.3675,"lng":75.3919,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":85,"hearing":80,"cognitive":75,"age":55}}},{"name":"Mahakaleshwar Temple","location":"Ujjain, Madhya Pradesh","state":"Madhya Pradesh","description":"Mahakaleshwar Temple is one of the twelve Jyotirlinga shrines and one of the most important pilgrimage destinations in Madhya Pradesh.","category":"Religious","lat":23.1828,"lng":75.7682,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":true},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":90,"cognitive":80,"age":90}}},{"name":"Omkareshwar Temple","location":"Omkareshwar, Madhya Pradesh","state":"Madhya Pradesh","description":"Omkareshwar is a sacred island destination on the Narmada River and is home to one of India's twelve Jyotirlinga shrines.","category":"Religious","lat":22.2414,"lng":76.15,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":88,"hearing":85,"cognitive":80,"age":65}}},{"name":"Maheshwar","location":"Maheshwar, Madhya Pradesh","state":"Madhya Pradesh","description":"Maheshwar is a historic town on the Narmada River known for its fort, temples, ghats and traditional handwoven Maheshwari sarees.","category":"Heritage","lat":22.175,"lng":75.587,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":75,"visual":85,"hearing":85,"cognitive":85,"age":75}}},{"name":"Bhimbetka Rock Shelters","location":"Raisen, Madhya Pradesh","state":"Madhya Pradesh","description":"Bhimbetka Rock Shelters are a UNESCO World Heritage Site containing prehistoric rock shelters and ancient paintings that provide evidence of early human life.","category":"Heritage","lat":22.937,"lng":77.611,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":85,"hearing":80,"cognitive":70,"age":50}}},{"name":"Bhojpur Temple","location":"Bhojpur, Madhya Pradesh","state":"Madhya Pradesh","description":"Bhojpur Temple is a historic Shiva temple famous for its massive unfinished architecture and enormous Shiva lingam.","category":"Religious","lat":23.1017,"lng":77.59,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":85,"hearing":80,"cognitive":80,"age":75}}},{"name":"Pachmarhi","location":"Pachmarhi, Madhya Pradesh","state":"Madhya Pradesh","description":"Pachmarhi is a scenic hill station in the Satpura range known for waterfalls, forests, caves, viewpoints and ancient temples.","category":"Nature","lat":22.4675,"lng":78.4346,"bestTime":"October - May","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":85,"hearing":80,"cognitive":85,"age":65}}},{"name":"Bee Falls","location":"Pachmarhi, Madhya Pradesh","state":"Madhya Pradesh","description":"Bee Falls is a scenic waterfall near Pachmarhi surrounded by the natural beauty of the Satpura hills.","category":"Nature","lat":22.458,"lng":78.418,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":40,"visual":80,"hearing":75,"cognitive":65,"age":45}}},{"name":"Bhedaghat","location":"Jabalpur, Madhya Pradesh","state":"Madhya Pradesh","description":"Bhedaghat is famous for its spectacular marble rocks along the Narmada River and is one of the most scenic destinations in central India.","category":"Nature","lat":23.13,"lng":79.8,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":70,"visual":90,"hearing":80,"cognitive":80,"age":70}}},{"name":"Dhuandhar Falls","location":"Bhedaghat, Madhya Pradesh","state":"Madhya Pradesh","description":"Dhuandhar Falls is a powerful waterfall on the Narmada River known for the mist created as the water plunges over the rocks.","category":"Nature","lat":23.1245,"lng":79.802,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":85,"hearing":80,"cognitive":80,"age":75}}},{"name":"Kanha National Park","location":"Mandla, Madhya Pradesh","state":"Madhya Pradesh","description":"Kanha National Park is one of India's renowned wildlife destinations and is known for its forests, grasslands, tigers and barasingha.","category":"Wildlife","lat":22.3345,"lng":80.6115,"bestTime":"October - June","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":80,"hearing":80,"cognitive":80,"age":60}}},{"name":"Bandhavgarh National Park","location":"Umaria, Madhya Pradesh","state":"Madhya Pradesh","description":"Bandhavgarh National Park is a famous wildlife destination known for its tiger population, forests and the historic Bandhavgarh Fort.","category":"Wildlife","lat":23.69,"lng":81.01,"bestTime":"October - June","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":80,"cognitive":80,"age":55}}},{"name":"Pench National Park","location":"Seoni, Madhya Pradesh","state":"Madhya Pradesh","description":"Pench National Park is a wildlife reserve known for tigers, leopards, deer and diverse forest ecosystems.","category":"Wildlife","lat":21.771,"lng":79.3,"bestTime":"October - June","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":80,"cognitive":80,"age":55}}},{"name":"Panna National Park","location":"Panna, Madhya Pradesh","state":"Madhya Pradesh","description":"Panna National Park is a wildlife destination known for its tiger reserve, forests, waterfalls and the Ken River landscape.","category":"Wildlife","lat":24.718,"lng":80.181,"bestTime":"October - June","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":80,"cognitive":80,"age":55}}},{"name":"Amarkantak","location":"Anuppur, Madhya Pradesh","state":"Madhya Pradesh","description":"Amarkantak is a major pilgrimage destination and a scenic highland where the Narmada River originates, surrounded by forests and temples.","category":"Religious","lat":22.6749,"lng":81.752,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":75,"visual":85,"hearing":85,"cognitive":85,"age":70}}},{"name":"City Palace Udaipur","location":"Udaipur, Rajasthan","state":"Rajasthan","description":"City Palace is a magnificent palace complex overlooking Lake Pichola and is one of the major architectural attractions of Udaipur.","category":"Heritage","lat":24.5764,"lng":73.6835,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":80,"visual":85,"hearing":85,"cognitive":80,"age":80}}},{"name":"Lake Pichola","location":"Udaipur, Rajasthan","state":"Rajasthan","description":"Lake Pichola is a historic artificial freshwater lake surrounded by palaces, temples and hills.","category":"Nature","lat":24.5726,"lng":73.677,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":85,"hearing":80,"cognitive":80,"age":80}}},{"name":"Mehrangarh Fort","location":"Jodhpur, Rajasthan","state":"Rajasthan","description":"Mehrangarh Fort is one of India's most impressive hill forts, rising above the historic Blue City of Jodhpur.","category":"Heritage","lat":26.2987,"lng":73.0188,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":90,"hearing":85,"cognitive":70,"age":65}}},{"name":"Jantar Mantar Jaipur","location":"Jaipur, Rajasthan","state":"Rajasthan","description":"Jantar Mantar Jaipur is a historic astronomical observatory containing remarkable stone instruments built to study celestial movements.","category":"Science & Heritage","lat":26.9247,"lng":75.8246,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":90,"hearing":85,"cognitive":85,"age":85}}},{"name":"Jal Mahal","location":"Jaipur, Rajasthan","state":"Rajasthan","description":"Jal Mahal is a beautiful palace located in the middle of Man Sagar Lake and is one of Jaipur's most recognizable landmarks.","category":"Heritage","lat":26.9536,"lng":75.8467,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":80,"hearing":80,"cognitive":85,"age":85}}},{"name":"Blue City Jodhpur","location":"Jodhpur, Rajasthan","state":"Rajasthan","description":"The historic blue-painted neighbourhoods around Mehrangarh Fort give Jodhpur its famous Blue City identity.","category":"Culture","lat":26.2945,"lng":73.0243,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":false},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":false,"quietSpaces":false},"ageRelated":{"seating":false,"restArea":false,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":75,"hearing":75,"cognitive":60,"age":50}}},{"name":"Junagarh Fort","location":"Bikaner, Rajasthan","state":"Rajasthan","description":"Junagarh Fort is a historic fort complex in Bikaner known for its palaces, courtyards and richly decorated interiors.","category":"Heritage","lat":28.0191,"lng":73.317,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":80,"visual":85,"hearing":85,"cognitive":80,"age":75}}},{"name":"Ranthambore National Park","location":"Sawai Madhopur, Rajasthan","state":"Rajasthan","description":"Ranthambore National Park is famous for its wildlife, forests and historic Ranthambore Fort.","category":"Wildlife","lat":26.0173,"lng":76.5026,"bestTime":"October - April","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":80,"hearing":75,"cognitive":80,"age":60}}},{"name":"Ranthambore Fort","location":"Sawai Madhopur, Rajasthan","state":"Rajasthan","description":"Ranthambore Fort is a historic hill fort surrounded by the landscape of Ranthambore National Park.","category":"Heritage","lat":26.018,"lng":76.4635,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":80,"hearing":75,"cognitive":65,"age":50}}},{"name":"Chittorgarh Fort","location":"Chittorgarh, Rajasthan","state":"Rajasthan","description":"Chittorgarh Fort is one of India's largest historic fort complexes and represents the heritage of Mewar.","category":"Heritage","lat":24.8887,"lng":74.6451,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":85,"hearing":80,"cognitive":65,"age":55}}},{"name":"Dilwara Temples","location":"Mount Abu, Rajasthan","state":"Rajasthan","description":"The Dilwara Temples are renowned Jain temples famous for their intricate marble carvings and detailed architecture.","category":"Religious","lat":24.6087,"lng":72.7086,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":90,"hearing":85,"cognitive":85,"age":85}}},{"name":"Nakki Lake","location":"Mount Abu, Rajasthan","state":"Rajasthan","description":"Nakki Lake is a scenic mountain lake surrounded by hills and is one of Mount Abu's popular attractions.","category":"Nature","lat":24.5926,"lng":72.7156,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":80,"hearing":80,"cognitive":85,"age":85}}},{"name":"Sam Sand Dunes","location":"Jaisalmer, Rajasthan","state":"Rajasthan","description":"Sam Sand Dunes offer a spectacular Thar Desert landscape and are known for desert camps, sunsets and cultural experiences.","category":"Nature & Culture","lat":26.8747,"lng":70.5316,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":80,"hearing":75,"cognitive":75,"age":55}}},{"name":"Bundi Palace","location":"Bundi, Rajasthan","state":"Rajasthan","description":"Bundi Palace is a historic palace famous for its Rajput architecture, murals and traditional artwork.","category":"Heritage","lat":25.438,"lng":75.638,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":85,"hearing":80,"cognitive":70,"age":55}}},{"name":"Kumbhalgarh Fort","location":"Rajsamand, Rajasthan","state":"Rajasthan","description":"Kumbhalgarh Fort is a massive historic fort in the Aravalli hills, famous for its extensive defensive walls and Rajput heritage.","category":"Heritage","lat":27.1478,"lng":73.5861,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":85,"hearing":80,"cognitive":65,"age":50}}},{"name":"Kurukshetra","location":"Kurukshetra, Haryana","state":"Haryana","description":"Kurukshetra is a historically and religiously important destination associated with the Mahabharata and the Bhagavad Gita.","category":"Religious & Heritage","lat":29.9695,"lng":76.8783,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":90,"age":90}}},{"name":"Brahma Sarovar","location":"Kurukshetra, Haryana","state":"Haryana","description":"Brahma Sarovar is a large sacred water tank and an important pilgrimage destination in Kurukshetra.","category":"Religious","lat":29.9668,"lng":76.8389,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":80,"hearing":80,"cognitive":85,"age":90}}},{"name":"Jyotisar","location":"Kurukshetra, Haryana","state":"Haryana","description":"Jyotisar is a sacred site traditionally associated with Krishna's teachings to Arjuna in the Bhagavad Gita.","category":"Religious & Heritage","lat":29.9683,"lng":76.8214,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":85,"hearing":85,"cognitive":90,"age":90}}},{"name":"Morni Hills","location":"Panchkula, Haryana","state":"Haryana","description":"Morni Hills is a scenic destination in the Shivalik range known for forests, lakes, trekking and birdwatching.","category":"Nature","lat":30.6833,"lng":77.0833,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":85,"hearing":80,"cognitive":80,"age":65}}},{"name":"Surajkund","location":"Faridabad, Haryana","state":"Haryana","description":"Surajkund is an ancient masonry reservoir dating to the pre-Islamic period and is an important heritage site near Delhi.","category":"Heritage","lat":28.4595,"lng":77.2631,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":85,"hearing":80,"cognitive":85,"age":90}}},{"name":"Tirumala Tirupati","location":"Tirupati, Andhra Pradesh","state":"Andhra Pradesh","description":"Tirumala Tirupati is one of India's most visited pilgrimage destinations, famous for the Sri Venkateswara Temple located on the Tirumala hills.","category":"Religious","lat":13.6833,"lng":79.347,"bestTime":"September - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":85,"visual":85,"hearing":80,"cognitive":80,"age":85}}},{"name":"Araku Valley","location":"Araku, Andhra Pradesh","state":"Andhra Pradesh","description":"Araku Valley is a scenic hill destination known for its coffee plantations, tribal culture, waterfalls and lush green landscapes.","category":"Nature","lat":18.3273,"lng":82.876,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":85,"hearing":80,"cognitive":75,"age":65}}},{"name":"Borra Caves","location":"Visakhapatnam, Andhra Pradesh","state":"Andhra Pradesh","description":"Borra Caves are spectacular limestone caves in the Eastern Ghats featuring unusual rock formations and underground chambers.","category":"Nature","lat":18.28,"lng":83.028,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":75,"hearing":75,"cognitive":65,"age":50}}},{"name":"Lepakshi Temple","location":"Lepakshi, Andhra Pradesh","state":"Andhra Pradesh","description":"Lepakshi is famous for the Veerabhadra Temple, remarkable stone carvings, murals and its large monolithic Nandi sculpture.","category":"Heritage","lat":14.1238,"lng":77.607,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":85,"hearing":80,"cognitive":75,"age":65}}},{"name":"Ramakrishna Beach","location":"Visakhapatnam, Andhra Pradesh","state":"Andhra Pradesh","description":"Ramakrishna Beach is a popular coastal destination in Visakhapatnam known for its long shoreline, sea views and nearby attractions.","category":"Beach","lat":17.7148,"lng":83.323,"bestTime":"October - March","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":80,"cognitive":85,"age":85}}},{"name":"Golconda Fort","location":"Hyderabad, Telangana","state":"Telangana","description":"Golconda Fort is a historic fortress known for its impressive architecture, massive gateways, acoustic system and history of the Qutb Shahi dynasty.","category":"Heritage","lat":17.3833,"lng":78.4011,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":80,"hearing":80,"cognitive":70,"age":60}}},{"name":"Chowmahalla Palace","location":"Hyderabad, Telangana","state":"Telangana","description":"Chowmahalla Palace is a magnificent royal complex that served as the residence of the Nizams of Hyderabad.","category":"Heritage","lat":17.3578,"lng":78.4717,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":90,"hearing":85,"cognitive":85,"age":90}}},{"name":"Ramoji Film City","location":"Hyderabad, Telangana","state":"Telangana","description":"Ramoji Film City is a large entertainment and film-production complex offering themed attractions, gardens, studios and guided tours.","category":"Entertainment","lat":17.2543,"lng":78.6808,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":85,"visual":85,"hearing":85,"cognitive":90,"age":80}}},{"name":"Hussain Sagar Lake","location":"Hyderabad, Telangana","state":"Telangana","description":"Hussain Sagar is a historic lake in Hyderabad famous for its large Buddha statue and scenic waterfront.","category":"Nature","lat":17.4239,"lng":78.4738,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":85,"hearing":80,"cognitive":85,"age":90}}},{"name":"Warangal Fort","location":"Warangal, Telangana","state":"Telangana","description":"Warangal Fort is a historic monument associated with the Kakatiya dynasty and is known for its impressive stone gateways and sculptures.","category":"Heritage","lat":17.9689,"lng":79.5941,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":80,"hearing":80,"cognitive":75,"age":65}}},{"name":"Hampi","location":"Hampi, Karnataka","state":"Karnataka","description":"Hampi is a UNESCO World Heritage landscape filled with ancient temples, monuments, ruins and dramatic boulder-covered scenery.","category":"Heritage","lat":15.335,"lng":76.46,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":85,"hearing":80,"cognitive":70,"age":60}}},{"name":"Badami Caves","location":"Badami, Karnataka","state":"Karnataka","description":"Badami Caves are ancient rock-cut cave temples famous for their sculptures and historic Chalukyan architecture.","category":"Heritage","lat":15.9486,"lng":75.3,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":80,"hearing":80,"cognitive":65,"age":50}}},{"name":"Pattadakal","location":"Pattadakal, Karnataka","state":"Karnataka","description":"Pattadakal is a UNESCO World Heritage Site known for a remarkable collection of early medieval Hindu and Jain temples.","category":"Heritage","lat":15.9486,"lng":75.816,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":80,"cognitive":80,"age":80}}},{"name":"Gol Gumbaz","location":"Vijayapura, Karnataka","state":"Karnataka","description":"Gol Gumbaz is a magnificent 17th-century mausoleum famous for its enormous dome and remarkable whispering gallery.","category":"Heritage","lat":16.8302,"lng":75.71,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":85,"hearing":85,"cognitive":80,"age":80}}},{"name":"Jog Falls","location":"Shivamogga, Karnataka","state":"Karnataka","description":"Jog Falls is one of India's famous waterfalls, where the Sharavathi River drops dramatically through the Western Ghats.","category":"Nature","lat":14.2294,"lng":74.811,"bestTime":"July - October","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":65,"visual":90,"hearing":80,"cognitive":80,"age":65}}},{"name":"Lingaraj Temple","location":"Bhubaneswar, Odisha","state":"Odisha","description":"Lingaraj Temple is one of the most important historic temples in Bhubaneswar and a major example of Kalinga architecture.","category":"Religious","lat":20.238,"lng":85.8339,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":85,"hearing":80,"cognitive":75,"age":60}}},{"name":"Udayagiri and Khandagiri Caves","location":"Bhubaneswar, Odisha","state":"Odisha","description":"Udayagiri and Khandagiri Caves are ancient rock-cut caves associated with Jain history and Odisha's early architectural heritage.","category":"Heritage","lat":20.2617,"lng":85.7868,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":80,"hearing":80,"cognitive":65,"age":50}}},{"name":"Chilika Lake","location":"Odisha","state":"Odisha","description":"Chilika Lake is a vast coastal lagoon famous for migratory birds, dolphins, fishing communities and beautiful wetland scenery.","category":"Nature","lat":19.7,"lng":85.3,"bestTime":"November - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":90,"hearing":80,"cognitive":85,"age":80}}},{"name":"Barabati Fort","location":"Cuttack, Odisha","state":"Odisha","description":"Barabati Fort is a historic fort in Cuttack associated with the medieval history of Odisha and the Ganga dynasty.","category":"Heritage","lat":20.481,"lng":85.868,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":80,"hearing":80,"cognitive":80,"age":80}}},{"name":"Nandankanan Zoological Park","location":"Bhubaneswar, Odisha","state":"Odisha","description":"Nandankanan Zoological Park is a major wildlife destination known for its zoological collections, botanical surroundings and conservation programs.","category":"Wildlife","lat":20.3974,"lng":85.8062,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":85,"visual":85,"hearing":80,"cognitive":90,"age":80}}},{"name":"Shaniwar Wada","location":"Pune, Maharashtra","state":"Maharashtra","description":"Shaniwar Wada is a historic fortification and former residence of the Peshwas in Pune, known for its Maratha-era architecture and history.","category":"Heritage","lat":18.5196,"lng":73.8553,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":80,"hearing":85,"cognitive":80,"age":85}}},{"name":"Aga Khan Palace","location":"Pune, Maharashtra","state":"Maharashtra","description":"Aga Khan Palace is an important historical landmark in Pune associated with India's freedom movement and Mahatma Gandhi.","category":"Heritage","lat":18.552,"lng":73.9016,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":92,"visual":90,"hearing":88,"cognitive":90,"age":92}}},{"name":"Sinhagad Fort","location":"Pune, Maharashtra","state":"Maharashtra","description":"Sinhagad Fort is a historic hill fort near Pune famous for its Maratha history and scenic Sahyadri landscape.","category":"Heritage","lat":18.3663,"lng":73.7559,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":75,"hearing":75,"cognitive":65,"age":55}}},{"name":"Khadakwasla Dam","location":"Pune, Maharashtra","state":"Maharashtra","description":"Khadakwasla Dam is a popular scenic destination near Pune situated on the Mutha River and surrounded by green landscapes.","category":"Nature","lat":18.4396,"lng":73.7641,"bestTime":"July - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":70,"visual":65,"hearing":65,"cognitive":80,"age":75}}},{"name":"Dagdusheth Ganpati Temple","location":"Pune, Maharashtra","state":"Maharashtra","description":"Dagdusheth Ganpati Temple is one of Pune's most famous religious landmarks and is dedicated to Lord Ganesha.","category":"Religious","lat":18.5165,"lng":73.8562,"bestTime":"August - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":false},"visual":{"audioGuide":false,"braille":true,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":80,"visual":75,"hearing":70,"cognitive":75,"age":80}}},{"name":"Pataleshwar Cave Temple","location":"Pune, Maharashtra","state":"Maharashtra","description":"Pataleshwar Cave Temple is an ancient rock-cut temple in central Pune dedicated to Lord Shiva.","category":"Religious","lat":18.5286,"lng":73.8497,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":80,"hearing":70,"cognitive":80,"age":75}}},{"name":"Lal Mahal","location":"Pune, Maharashtra","state":"Maharashtra","description":"Lal Mahal is a historic landmark in Pune associated with Chhatrapati Shivaji Maharaj and the early history of the Marathas.","category":"Heritage","lat":18.5184,"lng":73.855,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":82,"visual":80,"hearing":82,"cognitive":85,"age":85}}},{"name":"Shivneri Fort","location":"Junnar, Maharashtra","state":"Maharashtra","description":"Shivneri Fort is a historic hill fort near Junnar and is traditionally recognized as the birthplace of Chhatrapati Shivaji Maharaj.","category":"Heritage","lat":19.199,"lng":73.8553,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":45,"visual":80,"hearing":80,"cognitive":65,"age":50}}},{"name":"Bhimashankar Temple","location":"Pune, Maharashtra","state":"Maharashtra","description":"Bhimashankar is an important pilgrimage destination in the Sahyadri hills and one of the twelve Jyotirlinga temples.","category":"Religious","lat":19.0728,"lng":73.535,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":60,"visual":75,"hearing":70,"cognitive":80,"age":60}}},{"name":"Lonavala","location":"Lonavala, Maharashtra","state":"Maharashtra","description":"Lonavala is a popular hill station in the Sahyadri mountains known for its valleys, waterfalls, viewpoints and pleasant scenery.","category":"Nature","lat":18.7546,"lng":73.4062,"bestTime":"July - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":72,"visual":70,"hearing":68,"cognitive":82,"age":75}}},{"name":"Khandala","location":"Khandala, Maharashtra","state":"Maharashtra","description":"Khandala is a scenic hill station near Lonavala known for green valleys, viewpoints and the Sahyadri landscape.","category":"Nature","lat":18.758,"lng":73.377,"bestTime":"July - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":70,"visual":68,"hearing":65,"cognitive":80,"age":72}}},{"name":"Karla Caves","location":"Lonavala, Maharashtra","state":"Maharashtra","description":"Karla Caves are ancient Buddhist rock-cut caves near Lonavala, famous for their historic architecture and large chaitya hall.","category":"Heritage","lat":18.7826,"lng":73.4721,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":40,"visual":80,"hearing":80,"cognitive":65,"age":45}}},{"name":"Bhaja Caves","location":"Lonavala, Maharashtra","state":"Maharashtra","description":"Bhaja Caves are ancient Buddhist rock-cut caves located near Lonavala and are known for their historic stupas and cave architecture.","category":"Heritage","lat":18.7176,"lng":73.4787,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":40,"visual":78,"hearing":78,"cognitive":65,"age":45}}},{"name":"Mahabaleshwar","location":"Mahabaleshwar, Maharashtra","state":"Maharashtra","description":"Mahabaleshwar is a famous hill station in the Western Ghats known for valleys, viewpoints, waterfalls, forests and strawberry farms.","category":"Nature","lat":17.9307,"lng":73.6477,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":75,"visual":72,"hearing":68,"cognitive":82,"age":78}}},{"name":"Panchgani","location":"Panchgani, Maharashtra","state":"Maharashtra","description":"Panchgani is a scenic hill station surrounded by five hills and is known for viewpoints, valleys and strawberry farms.","category":"Nature","lat":17.9244,"lng":73.8008,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":76,"visual":72,"hearing":68,"cognitive":82,"age":78}}},{"name":"Matheran","location":"Matheran, Maharashtra","state":"Maharashtra","description":"Matheran is a hill station known for its viewpoints, forested landscape and vehicle-free environment.","category":"Nature","lat":18.986,"lng":73.2716,"bestTime":"October - May","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":70,"hearing":65,"cognitive":82,"age":58}}},{"name":"Kaas Plateau","location":"Satara, Maharashtra","state":"Maharashtra","description":"Kaas Plateau is a natural heritage landscape in the Western Ghats famous for seasonal wildflowers and biodiversity.","category":"Nature","lat":17.7183,"lng":73.8227,"bestTime":"August - October","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":85,"hearing":65,"cognitive":80,"age":55}}},{"name":"Trimbakeshwar Temple","location":"Trimbakeshwar, Maharashtra","state":"Maharashtra","description":"Trimbakeshwar Temple is an important pilgrimage site near Nashik and one of the twelve Jyotirlinga temples.","category":"Religious","lat":19.9322,"lng":73.5304,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":78,"visual":75,"hearing":70,"cognitive":78,"age":80}}},{"name":"Mahalakshmi Temple Kolhapur","location":"Kolhapur, Maharashtra","state":"Maharashtra","description":"Mahalakshmi Temple is one of Kolhapur's most important religious and architectural landmarks and a major pilgrimage destination.","category":"Religious","lat":16.7047,"lng":74.2433,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":82,"hearing":82,"cognitive":80,"age":88}}},{"name":"Deekshabhoomi","location":"Nagpur, Maharashtra","state":"Maharashtra","description":"Deekshabhoomi is a major Buddhist monument in Nagpur and an important landmark associated with the Buddhist movement in India.","category":"Religious","lat":21.1189,"lng":79.066,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":92,"visual":90,"hearing":88,"cognitive":90,"age":92}}},{"name":"Sitabuldi Fort","location":"Nagpur, Maharashtra","state":"Maharashtra","description":"Sitabuldi Fort is a historic fort located in the heart of Nagpur and is associated with the history of the Battle of Sitabuldi.","category":"Heritage","lat":21.1497,"lng":79.0806,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":55,"visual":75,"hearing":75,"cognitive":70,"age":60}}},{"name":"Ambazari Lake","location":"Nagpur, Maharashtra","state":"Maharashtra","description":"Ambazari Lake is one of Nagpur's popular recreational destinations, surrounded by gardens and walking areas.","category":"Nature","lat":21.1358,"lng":79.0415,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":82,"visual":65,"hearing":65,"cognitive":82,"age":88}}},{"name":"Futala Lake","location":"Nagpur, Maharashtra","state":"Maharashtra","description":"Futala Lake is a well-known recreational spot in Nagpur, popular for its scenic surroundings, evening views and promenade.","category":"Nature","lat":21.1504,"lng":79.0366,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":false},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":85,"visual":65,"hearing":65,"cognitive":80,"age":88}}},{"name":"Dragon Palace Temple","location":"Kamptee, Maharashtra","state":"Maharashtra","description":"Dragon Palace Temple is a prominent Buddhist temple in Kamptee near Nagpur, known for its peaceful surroundings and distinctive architecture.","category":"Religious","lat":21.2369,"lng":79.1972,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":92,"visual":88,"hearing":85,"cognitive":90,"age":92}}},{"name":"Ramtek Temple","location":"Ramtek, Maharashtra","state":"Maharashtra","description":"Ramtek is a historic pilgrimage destination near Nagpur, famous for its ancient temple complex and hilltop setting.","category":"Religious","lat":21.3956,"lng":79.3271,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":62,"visual":78,"hearing":78,"cognitive":72,"age":65}}},{"name":"Khindsi Lake","location":"Ramtek, Maharashtra","state":"Maharashtra","description":"Khindsi Lake is a scenic lake near Ramtek surrounded by greenery and is popular for nature-based recreation.","category":"Nature","lat":21.403,"lng":79.302,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":false,"braille":false,"tactileModel":false},"hearing":{"captions":false,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":68,"visual":65,"hearing":65,"cognitive":80,"age":72}}},{"name":"Nagardhan Fort","location":"Nagardhan, Maharashtra","state":"Maharashtra","description":"Nagardhan Fort is a historic fort near Ramtek associated with the Bhonsle period and the history of the Nagpur region.","category":"Heritage","lat":21.3692,"lng":79.2835,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":false,"clearSignage":false,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":72,"hearing":72,"cognitive":62,"age":55}}},{"name":"Sevagram Ashram","location":"Wardha, Maharashtra","state":"Maharashtra","description":"Sevagram Ashram is a historic site associated with Mahatma Gandhi and India's freedom movement.","category":"Heritage","lat":20.7374,"lng":78.6685,"bestTime":"October - February","accessibility":{"mobility":{"wheelchair":true,"ramp":true,"accessibleToilet":true,"parking":true},"visual":{"audioGuide":true,"braille":true,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":true,"restArea":true,"lowWalkingDistance":true},"scores":{"mobility":90,"visual":88,"hearing":88,"cognitive":92,"age":92}}},{"name":"Bor Wildlife Sanctuary","location":"Wardha, Maharashtra","state":"Maharashtra","description":"Bor Wildlife Sanctuary is a protected forest area near Wardha known for wildlife, forests and nature experiences.","category":"Nature","lat":20.9667,"lng":78.5333,"bestTime":"November - April","accessibility":{"mobility":{"wheelchair":false,"ramp":false,"accessibleToilet":false,"parking":true},"visual":{"audioGuide":true,"braille":false,"tactileModel":true},"hearing":{"captions":true,"writtenGuide":true,"signLanguage":false},"cognitive":{"easyNavigation":true,"clearSignage":true,"quietSpaces":true},"ageRelated":{"seating":false,"restArea":true,"lowWalkingDistance":false},"scores":{"mobility":50,"visual":78,"hearing":75,"cognitive":78,"age":55}}}];


const PLACE_IMAGES = {"Konark Sun Temple":"Image folder/konark sun temple.jpg","Jagannath Temple":"Image folder/jagannath temple.jpg","Lingaraj Temple":"Image folder/lingaraj temple.jpeg","Udayagiri and Khandagiri Caves":"Image folder/udaygiri and khandagiri caves.jpeg","Chilika Lake":"Image folder/chilika lake.jpg","Dhauli Shanti Stupa":"Image folder/dhauli shanti stupa.jpeg","Barabati Fort":"Image folder/barabati fort.jpg","Similipal National Park":"Image folder/simlipal national park.jpg","Raghurajpur Artist Village":"Image folder/Raghurajpur artist village.jpeg","Barunei Hills":"Image folder/barunei hills.jpg","Dassam Falls":"Image folder/Dassam falls.jpeg","Hundru Falls":"Image folder/Hundru falls.jpeg","Jonha Falls":"Image folder/Jonha Falls.jpeg","Rock Garden Ranchi":"Image folder/Rock garden Ranchi.jpg","Jagannath Temple Ranchi":"Image folder/Jagannath temple Ranchi.jpeg","Betla National Park":"Image folder/Betla national park.jpeg","Deoghar Baidyanath Temple":"Image folder/Deoghar Baidyanath Temple.jpg","Parasnath Hill":"Image folder/Parasnath Hill.jpg","Maluti Temples":"Image folder/Maluti temple.jpeg","Usri Falls":"Image folder/Usri Falls.jpeg","Victoria Memorial":"Image folder/victoria memorial.jpg","Howrah Bridge":"Image folder/Howrah Bridge.jpeg","Indian Museum":"Image folder/Indian museum.jpeg","Dakshineswar Kali Temple":"Image folder/Dakshineswar kali temple.jpeg","Belur Math":"Image folder/Belur math.jpeg","Darjeeling Himalayan Railway":"Image folder/darjeeling himalayan railway.jpg","Sundarbans National Park":"Image folder/Sundarbans National Park.jpeg","Bishnupur Terracotta Temples":"Image folder/Bishnupur Teracotta Temples.jpeg","St. Paul's Cathedral":"Image folder/St.Paul's Cathedral.jpeg","Kalighat Kali Temple":"Image folder/Kalighat Kali Temple.jpeg","Mahabodhi Temple":"Image folder/Mahabodhi Temple.jpg","Nalanda University Ruins":"Image folder/Nalanda University Ruins.jpeg","Rajgir":"Image folder/Rajgir.jpeg","Vaishali":"Image folder/Vaishali.jpeg","Patna Museum":"Image folder/Patna Museum.jpeg","Golghar":"Image folder/Golghar.jpeg","Sher Shah Suri Tomb":"Image folder/Shae Shah Suri Tomb.jpeg","Vikramshila Ruins":"Image folder/Vikramshila Ruins.jpeg","Jal Mandir Pawapuri":"Image folder/Jal Mandir Pawapuri.jpeg","Mundeshwari Devi Temple":"Image folder/Mundeshwari Devi Temple.jpeg","Taj Mahal":"Image folder/Taj Mahal.jpg","Agra Fort":"Image folder/Agra Fort.jpeg","Fatehpur Sikri":"Image folder/Fatehpur Sikri.jpeg","Varanasi Ghats":"Image folder/Varanasi Ghats.jpeg","Sarnath":"Image folder/Sarnath.jpeg","Bara Imambara":"Image folder/Bara Imambara.jpeg","Ayodhya Ram Mandir":"Image folder/Ayodhya Ram Mandir.jpeg","Jhansi Fort":"Image folder/Jhansi Fort.jpeg","Chitrakoot":"Image folder/Chitrakoot.jpeg","Dudhwa National Park":"Image folder/Dudhwa National Park.jpeg","Meenakshi Amman Temple":"Image folder/Meenakshi Amman Temple.jpeg","Hampi":"Image folder/Hampi.jpeg","Marina Beach":"Image folder/Marina Beach.jpeg","City Palace":"Image folder/City Palace Udaipur.jpeg","Jallianwala Bagh":"Image folder/JALLIANWALA BAGH.jpeg","Khajuraho Temples":"Image folder/Khajuraho Temple.jpeg","Mahabalipuram":"Image folder/MAHABALIPURAM.jpeg","Tirumala Tirupati Temple":"Image folder/tirupati temple.jpg","Tawang Monastery":"Image folder/TAWANG MONASTRY.jpeg","Chitrakote Falls":"Image folder/Chittorgarh Fort.webp","Basilica of Bom Jesus":"Image folder/Basilica of Bom Jesus.jpeg","Kurukshetra":"Image folder/Kurukshetra.jpg","Rohtang Pass":"Image folder/rohtang pass.jpg","Loktak Lake":"Image folder/LOKTAK LAKE.jpeg","Living Root Bridges":"Image folder/LIVING ROOT BRIDGES.jpeg","Aizawl":"Image folder/AIZWAL.jpeg","Kohima":"Image folder/kohima.jpg","City Palace Udaipur":"Image folder/City Palace Udaipur.jpeg","Tsomgo Lake":"Image folder/TSOMGO LAKE.jpeg","Neermahal Palace":"Image folder/neermahal palace.jpg","Valley of Flowers":"Image folder/valley of flowers.jpg","Darjeeling":"Image folder/DARJEELING.jpeg","Visakhapatnam":"Image folder/visakhapatnam.jpg","Majuli":"Image folder/majuli.jpg","Barnawapara Wildlife Sanctuary":"Image folder/Bandhavgarh National Park.jpg","Somnath Temple":"Image folder/SOMNATH TEMPLE.jpeg","Sultanpur National Park":"Image folder/sultanpur national park.jpg","Shimla":"Image folder/shimla.jpg","Palamu Fort":"Image folder/palamu fort.jpg","Munnar":"Image folder/Mandu.jpeg","Elephanta Caves":"Image folder/Elephanta Caves.jpeg","Hornbill Festival":"Image folder/HORNBILL FESTIVAL.jpeg","City Palace Jaipur":"Image folder/City Palace jaipur.jpeg","Tirumala Venkateswara Temple":"Image folder/TIRUMALA VENKATESHWAR TEMPLE.jpeg","Udayagiri Caves":"Image folder/UDAYAGIRI CAVES.jpeg","Kanha National Park":"Image folder/Kanha National Park.jpeg","Lonavala":"Image folder/LONAVALA.jpeg","Panaji":"Image folder/panaji.jpg","Ooty":"Image folder/OOTY.jpeg","Kanyakumari":"Image folder/KANYAKUMARI.jpeg","Coorg":"Image folder/COORG.jpeg","Varkala Beach":"Image folder/VARKALA BEACH.jpeg","Rishikesh":"Image folder/RISHIKESH.jpeg","Mussoorie":"Image folder/MUSSOORIE.jpeg","Gangtok":"Image folder/GANGTOK.jpeg","Matheran":"Image folder/Matheran.jpeg","Pushkar":"Image folder/PUSHKAR.jpeg","Mehrangarh Fort":"Image folder/mehrangarh fort.jpg","Khajjiar":"Image folder/KHAJJIAR.jpeg","Pangong Lake":"Image folder/PANGONG LAKE.jpeg","Shaniwar Wada":"Image folder/SHANIWAR WADA.jpeg","Mahabaleshwar":"Image folder/MAHABALESHWAR.jpeg","Shirdi":"Image folder/SHIRDI.jpeg","Ganpatipule":"Image folder/GANPATI PULE.jpeg","Tarkarli":"Image folder/TARKARLI.jpeg","Statue of Unity":"Image folder/STATUE OF UNITY.jpeg","Adalaj Stepwell":"Image folder/ADALAJ STEPWELL.jpeg","Dwarkadhish Temple":"Image folder/DWARKADHISH TEMPLE.jpeg","Gir National Park":"Image folder/GIR NATIONAL PARK.jpeg","Dholavira":"Image folder/Dholavira_Kutch.png","Pavagadh Hill":"Image folder/pavagadh hill.jpeg","Dudhsagar Waterfalls":"Image folder/Dudhsagar Waterfalls.jpeg","Orchha Fort":"Image folder/Orchaa Fort.jpeg","Gwalior Fort":"Image folder/Gwalior Fort.jpeg","Jai Vilas Palace":"Image folder/Jai Vilas Palace.jpeg","Mandu":"Image folder/Mandu.jpeg","Jahaz Mahal":"Image folder/Jahaz Mahal.jpeg","Mahakaleshwar Temple":"Image folder/Mahakaleshwar Temple.jpeg","Omkareshwar Temple":"Image folder/Omkareshwar Temple.jpeg","Maheshwar":"Image folder/Maheshwar.jpeg","Bhimbetka Rock Shelters":"Image folder/Bhimbetka Rock Shelters.jpeg","Bhojpur Temple":"Image folder/Bhojpur Temple.jpeg","Pachmarhi":"Image folder/Pachmarhi.jpeg","Bee Falls":"Image folder/Bee Falls.jpeg","Bhedaghat":"Image folder/Bhedaghat.jpeg","Dhuandhar Falls":"Image folder/Dhuandhar Falls.jpeg","Bandhavgarh National Park":"Image folder/Bandhavgarh National Park.jpg","Pench National Park":"Image folder/Pench National Park.webp","Panna National Park":"Image folder/Panna Natinoal Park.jpeg","Amarkantak":"Image folder/Amarkantak.png","Lake Pichola":"Image folder/Lake Pichola.jpeg","Jantar Mantar Jaipur":"Image folder/jantar mantar jaipur.jpeg","Jal Mahal":"Image folder/Jal Mahal.jpeg","Blue City Jodhpur":"Image folder/Blue City Jhodhpur.jpeg","Junagarh Fort":"Image folder/Junagarh Fort.jpeg","Ranthambore National Park":"Image folder/Ranthambore National Park.jpg","Ranthambore Fort":"Image folder/Ranthambore Fort.jpeg","Chittorgarh Fort":"Image folder/Chittorgarh Fort.webp","Dilwara Temples":"Image folder/Dilwara Temple.jpg","Nakki Lake":"Image folder/Nakki Lake.webp","Sam Sand Dunes":"Image folder/Sam Sand Dunes.webp","Bundi Palace":"Image folder/Bundi Palace.webp","Kumbhalgarh Fort":"Image folder/kumbhalgarh fort.jpg","Brahma Sarovar":"Image folder/Brahma Sarovar.jpeg","Jyotisar":"Image folder/Jyotisar.jpg","Morni Hills":"Image folder/Morni Hills.jpg","Surajkund":"Image folder/Surajkund.webp","Tirumala Tirupati":"Image folder/TIRUMALA VENKATESHWAR TEMPLE.jpeg","Araku Valley":"Image folder/ARAKU VALLEY.jpeg","Borra Caves":"Image folder/BORRA CAVES.jpeg","Lepakshi Temple":"Image folder/LEPAKSHI TEMPLE.jpeg","Ramakrishna Beach":"Image folder/RAMAKRISHNA BEACH.jpeg","Golconda Fort":"Image folder/GOLCONDA FORTT.jpeg","Chowmahalla Palace":"Image folder/CHOWMAHALLA PALACE.jpeg","Ramoji Film City":"Image folder/RAMOJI FILM CITY.jpeg","Hussain Sagar Lake":"Image folder/hussain sagar.jpg","Warangal Fort":"Image folder/warangal fort.jpg","Badami Caves":"Image folder/badami caves.jpg","Pattadakal":"Image folder/pattadakal.jpg","Gol Gumbaz":"Image folder/Golghar.jpeg","Jog Falls":"Image folder/jog falls.jpg","Nandankanan Zoological Park":"Image folder/nandankanan zoo.jpg","Aga Khan Palace":"Image folder/aga khan palace.jpg","Sinhagad Fort":"Image folder/Sitabuldi Fort.jpeg","Khadakwasla Dam":"Image folder/khadakwasla dam.jpg","Dagdusheth Ganpati Temple":"Image folder/dagdusheth ganpati temple.jpg","Pataleshwar Cave Temple":"Image folder/pataleshwar cave temple.jpg","Lal Mahal":"Image folder/Lal Mahal.jpeg","Shivneri Fort":"Image folder/Shivneri Fort.jpeg","Bhimashankar Temple":"Image folder/Bhimashankar Temple.jpeg","Khandala":"Image folder/Khandala.jpeg","Karla Caves":"Image folder/karla caves.jpg","Bhaja Caves":"Image folder/Bhaja Caves.jpeg","Panchgani":"Image folder/Panchgani.jpeg","Kaas Plateau":"Image folder/Kaas Plateau.jpeg","Trimbakeshwar Temple":"Image folder/Trimbakeshwar Temple.jpeg","Shirdi Sai Baba Temple":"Image folder/SHIRDI.jpeg","Mahalakshmi Temple Kolhapur":"Image folder/Mahalakshmi Temple Kolhapur.jpeg","Deekshabhoomi":"Image folder/Deekshabhoomi.jpeg","Sitabuldi Fort":"Image folder/Sitabuldi Fort.jpeg","Ambazari Lake":"Image folder/Ambazari Lake.jpeg","Futala Lake":"Image folder/Futala Lake.jpeg","Dragon Palace Temple":"Image folder/Dragon Palace Temple.jpeg","Ramtek Temple":"Image folder/Ramtek temple.jpeg","Khindsi Lake":"Image folder/Khindsi lake.jpeg","Nagardhan Fort":"Image folder/Nagardhan fort.jpeg","Sevagram Ashram":"Image folder/Sevagram ashram.jpeg","Bor Wildlife Sanctuary":"Image folder/Bor wildlife sanctuary.jpeg"};

// Attach image paths from the project image folder to the destination dataset.
PLACES.forEach(function(place){ if (PLACE_IMAGES[place.name]) place.image = PLACE_IMAGES[place.name]; });

const CATEGORY_COLORS = {

  'Heritage':'#B23F27','Religious':'#8A4FBF','Nature':'#3C7A56','Culture':'#1E3A5C',

  'Museum':'#C68A1E','Hill Station':'#2C7A73','Beach':'#1E8FB2','Spiritual':'#8A4FBF',

  'Wildlife':'#4A7A2C','Science & Heritage':'#B23F27','Nature & Culture':'#3C7A56',

  'Religious & Heritage':'#8A4FBF','Entertainment':'#E0921F'

};

function catColor(cat){ return CATEGORY_COLORS[cat] || '#5B5140'; }



/* ============================================================

   STATE

============================================================ */

let activeFilter = 'all';

let searchText = '';

let shownCount = 12;

const PAGE_SIZE = 12;

let map = null;

let markerByName = {};

let googleMarkers = [];

let infoWindow = null;


/* ============================================================

   SCORING HELPERS

============================================================ */

function getScore(place, cat){

  const s = place.accessibility && place.accessibility.scores;

  if(!s) return 0;

  if(cat === 'all'){

    return Math.round((s.mobility + s.visual + s.hearing + s.cognitive + s.age) / 5);

  }

  return s[cat] || 0;

}

function scoreClass(v){ return v >= 75 ? 'good' : v >= 55 ? 'ok' : 'low'; }


/* ============================================================

   FILTER / SEARCH / RENDER

============================================================ */

function computeList(){

  let list = PLACES.filter(p => {

    if(searchText){

      const t = searchText.toLowerCase();

      if(!(p.name.toLowerCase().includes(t) || p.location.toLowerCase().includes(t) || p.state.toLowerCase().includes(t))) return false;

    }

    return true;

  });

  if(activeFilter === 'all'){

    list = list.slice().sort((a,b) => a.name.localeCompare(b.name));

  } else {

    list = list.slice().sort((a,b) => getScore(b, activeFilter) - getScore(a, activeFilter));

  }

  return list;

}


function escapeHtml(text){

  const d = document.createElement('div');

  d.textContent = text == null ? '' : String(text);

  return d.innerHTML;

}


function ticketCard(place){

  const color = catColor(place.category);

  const s = place.accessibility.scores;

  const cats = [

    ['mobility','♿'], ['visual','👁️'], ['hearing','🦻'], ['cognitive','🧠'], ['age','👴']

  ];

  const chips = cats.map(([key, icon]) => {

    const v = s[key] || 0;

    return `<span class="score-chip ${scoreClass(v)}">${icon} ${v}</span>`;

  }).join('');

  return `

  <article class="ticket" id="card-${escapeHtml(place.name).replace(/[^a-zA-Z0-9]/g,'')}">

    ${place.image ? `<div class="ticket-image-wrap"><img class="ticket-image" src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('image-missing')"></div>` : ''}

    <div class="ticket-top" style="background:linear-gradient(135deg, ${color}, ${color}CC)">

      <span class="tcat">${escapeHtml(place.category)}</span>

      <h3>${escapeHtml(place.name)}</h3>

      <div class="ticket-punch" aria-hidden="true"></div>

    </div>

    <div class="ticket-body">

      <span class="ticket-loc">📍 ${escapeHtml(place.location)}</span>

      <p class="ticket-desc">${escapeHtml(place.description)}</p>

      <div class="score-row">${chips}</div>

    </div>

    <div class="ticket-foot">

      <span>Best time: ${escapeHtml(place.bestTime || '—')}</span>

      <button type="button" onclick="focusPlace('${escapeJs(place.name)}')">View on map →</button>

    </div>

  </article>`;

}

function escapeJs(s){ return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'"); }


function renderCards(){

  const list = computeList();

  const shown = list.slice(0, shownCount);

  const grid = document.getElementById('placeCards');

  grid.innerHTML = shown.length

    ? shown.map(ticketCard).join('')

    : `<p class="board-empty" style="grid-column:1/-1">No destinations match your search yet — try another place, city or state.</p>`;


  document.getElementById('placeCount').textContent = `${list.length} place${list.length===1?'':'s'} shown`;


  const filterLabel = {

    all:'all destinations', mobility:'mobility-friendly destinations', visual:'visual-friendly destinations',

    hearing:'hearing-friendly destinations', cognitive:'cognitive-friendly destinations', age:'age-friendly destinations'

  }[activeFilter];

  const searchNote = searchText ? ` matching “${searchText}”` : '';

  document.getElementById('filterStatusText').textContent =

    `Showing ${Math.min(shownCount, list.length)} of ${list.length} ${filterLabel}${searchNote}${activeFilter==='all' ? ', sorted A–Z.' : ', sorted by score.'}`;


  const loadWrap = document.getElementById('loadMoreWrap');

  loadWrap.innerHTML = shownCount < list.length

    ? `<button class="btn btn-ghost" onclick="loadMore()">Show more (${list.length - shownCount} left)</button>`

    : '';


  updateMapMarkers(list);

}


function loadMore(){ shownCount += PAGE_SIZE; renderCards(); }


function filterAccessibility(type){

  activeFilter = type; shownCount = PAGE_SIZE;

  document.querySelectorAll('#filterChips .chip').forEach(c => c.classList.toggle('active', c.dataset.filter === type));

  renderCards();

}


function searchPlaces(){

  searchText = document.getElementById('searchInput').value.trim();

  shownCount = PAGE_SIZE;

  renderCards();

}

function clearSearch(){

  document.getElementById('searchInput').value = '';

  searchText = '';

  shownCount = PAGE_SIZE;

  renderCards();

}

document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('searchInput').addEventListener('keydown', e => { if(e.key === 'Enter') searchPlaces(); });

});


/* ============================================================

   TRIP PLANNER

============================================================ */

function createAccessibleTrip(){

  const type = document.getElementById('plannerAccessibility').value;

  const days = parseInt(document.getElementById('tripDays').value, 10);

  const perDay = 3;

  let pool = PLACES.slice().sort((a,b) => getScore(b, type) - getScore(a, type));

  let threshold = type === 'all' ? 0 : 60;

  let qualifying = pool.filter(p => getScore(p, type) >= threshold);

  let note = '';

  if(qualifying.length < days * perDay){

    qualifying = pool;

    note = type !== 'all' ? ' (expanded beyond top-scoring matches to fill your itinerary)' : '';

  }

  const used = new Set();

  const dayLists = [];

  for(let d = 0; d < days; d++){

    const dayPlaces = [];

    for(const p of qualifying){

      if(dayPlaces.length >= perDay) break;

      if(used.has(p.name)) continue;

      used.add(p.name);

      dayPlaces.push(p);

    }

    dayLists.push(dayPlaces);

  }

  const board = document.getElementById('tripResult');

  const label = {all:'Any accessibility', mobility:'Mobility friendly', visual:'Visual friendly', hearing:'Hearing friendly', cognitive:'Cognitive friendly', age:'Age friendly'}[type];

  board.innerHTML = `

    <p style="color:var(--marigold);font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;margin-bottom:14px">

      ${days}-day itinerary · ${label}${note}

    </p>

    ${dayLists.map((list, i) => `

      <div class="board-day">

        <div class="board-day-label">Day ${i+1}</div>

        ${list.length ? list.map(p => `

          <div class="board-row">

            <span class="b-name">${escapeHtml(p.name)}</span>

            <span class="b-meta">${escapeHtml(p.state)} · score ${getScore(p, type)}</span>

          </div>`).join('') : `<div class="board-row"><span class="b-name" style="opacity:.6">No further destinations available</span></div>`}

      </div>`).join('')}

  `;

  board.scrollIntoView({behavior:'smooth', block:'nearest'});

}


/* ============================================================

   SMART RECOMMENDATIONS

============================================================ */

function getSmartRecommendations(type){

  const top = PLACES.slice().sort((a,b) => getScore(b, type) - getScore(a, type)).slice(0, 6);

  document.getElementById('recommendResults').innerHTML = top.map(ticketCard).join('');

  document.getElementById('recommend').scrollIntoView({behavior:'smooth', block:'start'});

}


/* ============================================================

   NEARBY ACCESSIBLE FACILITIES — DESTINATION PROPERTY

   Added to EVERY destination in PLACES.

============================================================ */


const FACILITY_TYPES = [

  { key: "hospital", label: "🏥 Hospitals", search: "hospital" },

  { key: "pharmacy", label: "💊 Pharmacies", search: "pharmacy" },

  { key: "toilet", label: "🚻 Accessible Toilets", search: "accessible toilet" },

  { key: "parking", label: "🅿️ Accessible Parking", search: "accessible parking" },

  { key: "restaurant", label: "🍴 Restaurants", search: "restaurant" },

  { key: "hotel", label: "🏨 Hotels", search: "hotel" }

];


function buildNearbyFacilitiesProperty(place) {

  const destination = `${place.name}, ${place.location || place.state || "India"}`;


  return {

    enabled: true,

    destination,

    radiusKm: 10,

    categories: FACILITY_TYPES.map(type => ({

      type: type.key,

      label: type.label,

      searchQuery: `${type.search} near ${destination}`

    }))

  };

}


// This is the actual property added to every existing destination.

PLACES.forEach(place => {

  if (!place.nearbyFacilities) {

    place.nearbyFacilities = buildNearbyFacilitiesProperty(place);

  }

});


/* ============================================================

   NEARBY ACCESSIBLE FACILITIES — UI

============================================================ */


function openNearbyFacilities(placeName) {

  const place = PLACES.find(p => p.name === placeName);


  if (!place || !place.nearbyFacilities) {

    alert("Nearby accessible facilities are not available for this destination.");

    return;

  }


  let panel = document.getElementById("nearbyFacilitiesPanel");


  if (!panel) {

    panel = document.createElement("div");

    panel.id = "nearbyFacilitiesPanel";

    panel.style.cssText = `

      position:fixed;

      right:20px;

      top:90px;

      width:min(420px,calc(100vw - 40px));

      max-height:80vh;

      overflow:auto;

      z-index:99999;

      background:#fff;

      border-radius:16px;

      padding:20px;

      box-shadow:0 12px 40px rgba(0,0,0,.25);

      font-family:Arial,sans-serif;

    `;

    document.body.appendChild(panel);

  }


  const categories = place.nearbyFacilities.categories || [];


  panel.innerHTML = `

    <div style="display:flex;justify-content:space-between;gap:10px;align-items:center">

      <div>

        <div style="font-size:12px;font-weight:800;letter-spacing:.08em;opacity:.65">

          NEARBY SERVICES

        </div>

        <h2 style="margin:4px 0">🏥 Nearby Accessible Facilities</h2>

        <p style="margin:0 0 12px">

          ${escapeHtml(place.name)}

        </p>

      </div>

      <button type="button"

        onclick="document.getElementById('nearbyFacilitiesPanel')?.remove()"

        style="border:0;background:transparent;font-size:24px;cursor:pointer"

        aria-label="Close">

        ×

      </button>

    </div>


    <div style="display:grid;gap:10px">

      ${categories.map(category => `

        <button type="button"

          onclick="searchNearbyFacility('${escapeJs(place.name)}','${escapeJs(category.searchQuery)}')"

          style="

            text-align:left;padding:14px;border:1px solid #e1e5e9;

            border-radius:12px;background:#fafbfc;cursor:pointer;

          ">

          <strong style="display:block;font-size:15px">

            ${category.label}

          </strong>

          <span style="font-size:12px;opacity:.7">

            Find ${escapeHtml(category.searchQuery)}

          </span>

          <span style="float:right">→</span>

        </button>

      `).join("")}

    </div>


    <button type="button"

      onclick="searchAllNearbyFacilities('${escapeJs(place.name)}')"

      style="

        width:100%;margin-top:14px;padding:12px;border:0;

        border-radius:10px;cursor:pointer;

      ">

      🔎 Search All Nearby Facilities

    </button>

  `;


  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });

}


function searchNearbyFacility(placeName, query) {

  const place = PLACES.find(p => p.name === placeName);

  if (!place) return;


  const destination = `${place.lat},${place.lng}`;

  const url =

    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(

      `${query} ${destination}`

    )}`;


  window.open(url, "_blank", "noopener,noreferrer");

}


function searchAllNearbyFacilities(placeName) {

  const place = PLACES.find(p => p.name === placeName);

  if (!place) return;


  const destination = `${place.lat},${place.lng}`;

  const url =

    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(

      `accessible facilities near ${destination}`

    )}`;


  window.open(url, "_blank", "noopener,noreferrer");

}


window.openNearbyFacilities = openNearbyFacilities;

window.searchNearbyFacility = searchNearbyFacility;

window.searchAllNearbyFacilities = searchAllNearbyFacilities;



/* ============================================================

   MAP — GOOGLE MAPS + DESTINATION DETAILS + DIRECTIONS

============================================================ */


function initMap(){

  const mapElement = document.getElementById('map');


  if(!mapElement){

    console.error('Google Maps: #map element was not found.');

    return;

  }


  if(typeof google === 'undefined' || !google.maps){

    console.error('Google Maps JavaScript API did not load.');

    return;

  }


  map = new google.maps.Map(mapElement, {

    center: { lat: 20.5937, lng: 78.9629 },

    zoom: 5,

    mapTypeControl: true,

    streetViewControl: true,

    fullscreenControl: true,

    zoomControl: true,

    gestureHandling: 'greedy'

  });


  infoWindow = new google.maps.InfoWindow();


  buildLegend();

  updateMapMarkers(PLACES);


  window.dispatchEvent(new Event('tourismMapReady'));

}


function buildLegend(){

  const legend = document.getElementById('mapLegend');

  if(!legend) return;


  const cats = [...new Set(PLACES.map(p => p.category).filter(Boolean))];


  legend.innerHTML = cats.map(category =>

    `<span>

      <span class="dot" style="background:${catColor(category)}"></span>

      ${escapeHtml(category)}

    </span>`

  ).join('');

}


function updateMapMarkers(list){

  if(!map || typeof google === 'undefined' || !google.maps) return;


  googleMarkers.forEach(marker => marker.setMap(null));


  googleMarkers = [];

  markerByName = {};


  (list || []).forEach(place => {

    const lat = Number(place.lat);

    const lng = Number(place.lng);


    if(!Number.isFinite(lat) || !Number.isFinite(lng)){

      console.warn('Skipping destination with invalid coordinates:', place.name);

      return;

    }


    const marker = new google.maps.Marker({

      map,

      position: { lat, lng },

      title: place.name,

      animation: null

    });


    marker.addListener('click', () => {

      showPlaceInfo(place, marker);

    });


    googleMarkers.push(marker);

    markerByName[place.name] = marker;

  });

}


/* ============================================================
   DESTINATION INFORMATION WINDOW
   Shows image, facilities, best season and travel distance.
============================================================ */

let userTravelLocation = null;
let locationRequestStarted = false;

function haversineDistanceKm(lat1, lng1, lat2, lng2){
  const R = 6371;
  const toRad = value => value * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(km){
  if(!Number.isFinite(km)) return 'Distance unavailable';
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

function requestUserLocationForMap(){
  if(userTravelLocation || locationRequestStarted) return;
  if(!navigator.geolocation) return;

  locationRequestStarted = true;

  navigator.geolocation.getCurrentPosition(
    position => {
      userTravelLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      locationRequestStarted = false;
    },
    error => {
      console.warn('User location was not available:', error.message);
      locationRequestStarted = false;
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000
    }
  );
}

function getPlaceDistanceText(place){
  if(!userTravelLocation){
    return `
      <div style="padding:9px 10px;background:#f5f7fa;border-radius:9px;margin:8px 0">
        📏 <strong>Distance from you:</strong>
        <span>Allow location access to calculate</span>
      </div>
    `;
  }

  const straightLineKm = haversineDistanceKm(
    userTravelLocation.lat,
    userTravelLocation.lng,
    Number(place.lat),
    Number(place.lng)
  );

  return `
    <div style="padding:9px 10px;background:#f5f7fa;border-radius:9px;margin:8px 0">
      📏 <strong>Distance from you:</strong>
      <span>${formatDistance(straightLineKm)} (approx.)</span>
      <small style="display:block;margin-top:3px;opacity:.75">
        Road distance can vary. Use <b>Get Directions</b> for the exact route.
      </small>
    </div>
  `;
}

function showPlaceInfo(place, marker){

  const accessibility = place.accessibility || {};
  const scores = accessibility.scores || {};

  const scoreValues = [
    Number(scores.mobility) || 0,
    Number(scores.visual) || 0,
    Number(scores.hearing) || 0,
    Number(scores.cognitive) || 0,
    Number(scores.age) || 0
  ];

  const overallScore = typeof getScore === 'function'
    ? getScore(place, 'all')
    : Math.round(scoreValues.reduce((sum, value) => sum + value, 0) / scoreValues.length);

  const lat = Number(place.lat);
  const lng = Number(place.lng);

  const content = `
    <div class="info-window" style="max-width:380px;padding:4px;max-height:70vh;overflow-y:auto">

      ${place.image ? `
        <img
          src="${escapeHtml(place.image)}"
          alt="${escapeHtml(place.name)}"
          style="width:100%;height:180px;object-fit:cover;border-radius:10px;margin-bottom:10px"
          onerror="this.style.display='none'"
        >
      ` : `
        <div style="padding:14px;background:#f3f4f6;border-radius:10px;margin-bottom:10px;text-align:center">
          🏞️ Destination image not available
        </div>
      `}

      <h2 style="margin:0 0 6px">${escapeHtml(place.name)}</h2>

      <p><strong>Location:</strong> 📍 ${escapeHtml(place.location || '')}</p>
      <p><strong>State:</strong> 🗺️ ${escapeHtml(place.state || '')}</p>
      <p>${escapeHtml(place.description || '')}</p>

      <p>
        <strong>Category:</strong>
        🏛️ ${escapeHtml(place.category || 'Tourism')}
      </p>

      <div style="padding:9px 10px;background:#eef8ee;border-radius:9px;margin:8px 0">
        🌤️ <strong>Best time to visit:</strong>
        ${escapeHtml(place.bestTime || 'Any suitable season')}
      </div>

      ${getPlaceDistanceText(place)}

      <hr>

      <h3 style="margin:8px 0">♿ Accessibility & Facilities</h3>

      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px">
        <div>♿ Mobility: <strong>${Number(scores.mobility) || 0}/100</strong></div>
        <div>👁️ Visual: <strong>${Number(scores.visual) || 0}/100</strong></div>
        <div>🦻 Hearing: <strong>${Number(scores.hearing) || 0}/100</strong></div>
        <div>🧠 Cognitive: <strong>${Number(scores.cognitive) || 0}/100</strong></div>
        <div>👴 Age-friendly: <strong>${Number(scores.age) || 0}/100</strong></div>
        <div>⭐ Overall: <strong>${overallScore}/100</strong></div>
      </div>

      <div style="margin-top:10px;line-height:1.65">
        ${feature(accessibility.mobility?.wheelchair, 'Wheelchair access')}
        ${feature(accessibility.mobility?.ramp, 'Ramp / step-free access')}
        ${feature(accessibility.mobility?.accessibleToilet, 'Accessible toilet')}
        ${feature(accessibility.mobility?.parking, 'Accessible parking')}
        ${feature(accessibility.visual?.audioGuide, 'Audio guide')}
        ${feature(accessibility.visual?.braille, 'Braille information')}
        ${feature(accessibility.visual?.tactileModel, 'Tactile model')}
        ${feature(accessibility.hearing?.captions, 'Captions / subtitles')}
        ${feature(accessibility.hearing?.writtenGuide, 'Written guide')}
        ${feature(accessibility.hearing?.signLanguage, 'Sign-language support')}
        ${feature(accessibility.cognitive?.easyNavigation, 'Easy navigation')}
        ${feature(accessibility.cognitive?.clearSignage, 'Clear signage')}
        ${feature(accessibility.cognitive?.quietSpaces, 'Quiet spaces')}
        ${feature(accessibility.ageRelated?.seating, 'Seating available')}
        ${feature(accessibility.ageRelated?.restArea, 'Rest areas')}
        ${feature(accessibility.ageRelated?.lowWalkingDistance, 'Low walking requirement')}
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button
          type="button"
          onclick="focusPlace('${escapeJs(place.name)}')"
          style="padding:8px 12px;border:0;border-radius:8px;cursor:pointer">
          📍 Focus on Map
        </button>

        <button
          type="button"
          onclick="getDirections(${lat}, ${lng}, '${escapeJs(place.name)}')"
          style="padding:8px 12px;border:0;border-radius:8px;cursor:pointer">
          🧭 Get Directions
        </button>

        <button
          type="button"
          onclick="openNearbyFacilities('${escapeJs(place.name)}')"
          style="padding:8px 12px;border:0;border-radius:8px;cursor:pointer">
          🏥 Nearby Accessible Facilities
        </button>
      </div>

    </div>
  `;

  infoWindow.setContent(content);
  infoWindow.open({
    map,
    anchor: marker
  });

  /* Ask for location after opening the card so the browser permission
     prompt does not block the map itself. */
  if(!userTravelLocation && !locationRequestStarted && navigator.geolocation){
    requestUserLocationForMap();

    navigator.geolocation.getCurrentPosition(
      position => {
        userTravelLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        locationRequestStarted = false;
        showPlaceInfo(place, marker);
      },
      () => {
        locationRequestStarted = false;
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    );
  }
}


/* ============================================================

   GOOGLE MAPS REDIRECTION

   Opens Google Maps with the selected destination.

   No Directions API is required for this.

============================================================ */


function getDirections(lat, lng, name){

  const destination =

    Number.isFinite(Number(lat)) && Number.isFinite(Number(lng))

      ? `${Number(lat)},${Number(lng)}`

      : name;


  const url =

    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;


  window.open(url, '_blank', 'noopener,noreferrer');

}


/* ============================================================

   FOCUS DESTINATION ON MAP

============================================================ */


function focusPlace(name){

  if(!map){

    alert('Map is still loading. Please try again.');

    return;

  }


  const place = PLACES.find(p => p.name === name);


  if(!place){

    console.warn('Place not found:', name);

    return;

  }


  const mapSection =

    document.getElementById('map-section') ||

    document.getElementById('map');


  if(mapSection){

    mapSection.scrollIntoView({

      behavior: 'smooth',

      block: 'center'

    });

  }


  let marker = markerByName[name];


  // If the place was hidden by a filter, temporarily restore all markers.

  if(!marker){

    updateMapMarkers(PLACES);

    marker = markerByName[name];

  }


  if(!marker) return;


  map.panTo({

    lat: Number(place.lat),

    lng: Number(place.lng)

  });


  map.setZoom(14);


  marker.setAnimation(google.maps.Animation.BOUNCE);


  setTimeout(() => {

    marker.setAnimation(null);

    showPlaceInfo(place, marker);

  }, 1800);

}


/* ============================================================

   TRANSPORT BOOKING

============================================================ */

function swapTravel(){

  const from = document.getElementById('travelFrom');

  const to = document.getElementById('travelTo');

  const tmp = from.value; from.value = to.value; to.value = tmp;

}

function searchTransport(){

  const from = document.getElementById('travelFrom').value.trim();

  const to = document.getElementById('travelTo').value.trim();

  const date = document.getElementById('travelDate').value;

  const msg = document.getElementById('transportMessage');

  if(!from || !to){

    msg.textContent = 'Please enter both a starting location and a destination.';

    return;

  }

  msg.textContent = `Journey ready: ${from} → ${to}${date ? ' on ' + date : ''}. Choose flight, train or bus below.`;

}

const TRANSPORT_PARTNERS = {

  flight: {name:'ixigo', url:'https://www.ixigo.com/'},

  train: {name:'ConfirmTkt', url:'https://www.confirmtkt.com/'},

  bus: {name:'redBus', url:'https://www.redbus.in/'}

};

function bookTransport(mode){

  const from = document.getElementById('travelFrom').value.trim();

  const to = document.getElementById('travelTo').value.trim();

  const date = document.getElementById('travelDate').value;

  const passengers = document.getElementById('passengers').value;

  const msg = document.getElementById('transportMessage');

  if(!from || !to){

    msg.textContent = 'Please enter both a starting location and a destination before continuing.';

    return;

  }

  const partner = TRANSPORT_PARTNERS[mode];

  document.getElementById('transportRedirect').innerHTML = `

    <div class="redirect-card">

      <h4>${partner.name} — ${escapeHtml(from)} → ${escapeHtml(to)}</h4>

      <p>${date ? escapeHtml(date) + ' · ' : ''}${passengers} passenger${passengers==='1'?'':'s'}. You'll continue to ${partner.name} to search live availability and complete booking.</p>

      <a class="btn btn-dark" href="${partner.url}" target="_blank" rel="noopener">Continue to ${partner.name} ↗</a>

    </div>`;

  msg.textContent = `Opening ${partner.name} for your ${mode} search.`;

}


/* ============================================================

   HOTEL SEARCH → Booking.com

============================================================ */

function findHotels(){

  const dest = document.getElementById('stayDestination').value.trim();

  const checkIn = document.getElementById('stayCheckIn').value;

  const checkOut = document.getElementById('stayCheckOut').value;

  const guests = document.getElementById('stayGuests').value;

  const msg = document.getElementById('staysMessage');

  if(!dest){

    msg.textContent = 'Please enter a destination to search for hotels.';

    return;

  }

  const params = new URLSearchParams({ss: dest, group_adults: guests, no_rooms:'1'});

  if(checkIn) params.set('checkin', checkIn);

  if(checkOut) params.set('checkout', checkOut);

  const url = `https://www.booking.com/searchresults.html?${params.toString()}`;

  document.getElementById('staysRedirect').innerHTML = `

    <div class="redirect-card">

      <h4>Hotels in ${escapeHtml(dest)}</h4>

      <p>${checkIn ? escapeHtml(checkIn) : 'Check-in'} → ${checkOut ? escapeHtml(checkOut) : 'check-out'} · ${guests} guest${guests==='1'?'':'s'}. Continue to Booking.com to see live prices and availability.</p>

      <a class="btn btn-dark" href="${url}" target="_blank" rel="noopener">Continue to Booking.com ↗</a>

    </div>`;

  msg.textContent = `Opening Booking.com for hotels in ${dest}.`;

}


/* ============================================================

   UBER BOOKING

============================================================ */

function bookUber(){

  const pickup = document.getElementById('uberPickup').value.trim();

  const dest = document.getElementById('uberDestination').value.trim();

  const rideType = document.getElementById('uberRideType').value;

  const msg = document.getElementById('uberMessage');

  if(!pickup || !dest){

    msg.textContent = 'Please enter both a pickup location and a destination.';

    return;

  }

  const params = new URLSearchParams({

    action: 'setPickup',

    'pickup[formatted_address]': pickup,

    'dropoff[formatted_address]': dest

  });

  const url = `https://m.uber.com/ul/?${params.toString()}`;

  document.getElementById('uberRedirect').innerHTML = `

    <div class="redirect-card">

      <h4>${rideType.toUpperCase()} — ${escapeHtml(pickup)} → ${escapeHtml(dest)}</h4>

      <p>You'll continue to Uber to confirm your ride type, passengers and price.</p>

      <a class="btn btn-dark" href="${url}" target="_blank" rel="noopener">Continue to Uber ↗</a>

    </div>`;

  msg.textContent = 'Opening Uber to request your ride.';

}


/* ============================================================

   ACCESSIBILITY TOOLBAR

============================================================ */

const panel = () => document.getElementById('a11yPanel');

document.getElementById('a11yToggle').addEventListener('click', function(){

  const open = panel().classList.toggle('open');

  this.setAttribute('aria-expanded', open ? 'true' : 'false');

});

let textScale = 1;

function applyScale(){ document.documentElement.style.setProperty('--scale', textScale.toFixed(2)); }

function increaseText(){ textScale = Math.min(1.5, textScale + 0.1); applyScale(); }

function decreaseText(){ textScale = Math.max(0.85, textScale - 0.1); applyScale(); }

function resetText(){ textScale = 1; applyScale(); }

function toggleHighContrast(){

  const on = document.body.classList.toggle('high-contrast');

  document.getElementById('contrastBtn').setAttribute('aria-pressed', on ? 'true' : 'false');

}

function readPage(){

  if(!('speechSynthesis' in window)){ alert('Text-to-speech is not supported in this browser.'); return; }

  window.speechSynthesis.cancel();

  const text = document.getElementById('main').innerText;

  const utter = new SpeechSynthesisUtterance(text);

  utter.rate = 1;

  window.speechSynthesis.speak(utter);

}

function stopReading(){

  if('speechSynthesis' in window) window.speechSynthesis.cancel();

}



/* ============================================================

   ACCESSIBILITY FEATURE HELPER

============================================================ */

function feature(value, text){

  return value

    ? `<span class="feature yes">${escapeHtml(text)} ✓</span>`

    : `<span class="feature no">${escapeHtml(text)} ✕</span>`;

}


/* ============================================================

   BOOT

============================================================ */

function startGoogleMapWhenReady(){

  let attempts = 0;

  const maxAttempts = 100;


  const timer = setInterval(() => {

    attempts++;


    if(typeof google !== 'undefined' && google.maps){

      clearInterval(timer);

      initMap();

      return;

    }


    if(attempts >= maxAttempts){

      clearInterval(timer);

      console.error('Google Maps JavaScript API did not load.');

    }

  }, 100);

}


document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('statPlaces').textContent = PLACES.length;

  document.getElementById('statStates').textContent = new Set(PLACES.map(p=>p.state)).size;

  renderCards();

  startGoogleMapWhenReady();

});


window.initMap = initMap;
/* =========================================================
   MAKE MAP DESTINATIONS AVAILABLE TO FEEDBACK SYSTEM
========================================================= */

window.SUGAM_MAP_DESTINATIONS = PLACES.map(function(place) {
    return {
        name: place.name,
        location: place.location,
        state: place.state,
        lat: place.lat,
        lng: place.lng
    };
});

console.log(
    "Sugam Yatra destinations available for feedback:",
    window.SUGAM_MAP_DESTINATIONS
);

/* ============================================================
   AI PLANNER ROUTE INTEGRATION
   Uses the existing Google Maps instance and verified place
   coordinates to display the day's travel order.
============================================================ */
let plannerDirectionsRenderer = null;

window.showPlannerRoute = function(placeNames) {
  if (!Array.isArray(placeNames) || placeNames.length < 2) {
    if (placeNames && placeNames.length === 1 && typeof window.focusPlace === 'function') {
      window.focusPlace(placeNames[0]);
    }
    return;
  }

  if (typeof google === 'undefined' || !google.maps || typeof map === 'undefined' || !map) {
    alert('The tourism map is still loading. Please try again.');
    return;
  }

  const places = placeNames
    .map(name => PLACES.find(p => p.name === name))
    .filter(Boolean);

  if (places.length < 2) return;

  if (!plannerDirectionsRenderer) {
    plannerDirectionsRenderer = new google.maps.DirectionsRenderer({
      suppressMarkers: false,
      preserveViewport: false
    });
  }

  plannerDirectionsRenderer.setMap(map);

  const service = new google.maps.DirectionsService();
  const origin = { lat: Number(places[0].lat), lng: Number(places[0].lng) };
  const destination = { lat: Number(places[places.length - 1].lat), lng: Number(places[places.length - 1].lng) };
  const waypoints = places.slice(1, -1).map(place => ({
    location: { lat: Number(place.lat), lng: Number(place.lng) },
    stopover: true
  }));

  service.route({
    origin,
    destination,
    waypoints,
    travelMode: google.maps.TravelMode.DRIVING,
    optimizeWaypoints: false
  }, (response, status) => {
    if (status !== 'OK' || !response) {
      console.warn('Google Maps route could not be calculated:', status);
      focusPlace(places[0].name);
      return;
    }

    plannerDirectionsRenderer.setDirections(response);

    const section = document.getElementById('map-section');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
};

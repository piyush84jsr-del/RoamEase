
// ========================================
// ACCESSIBLE TOURISM - GOOGLE MAPS SCRIPT
// ========================================

let map;
let infoWindow;

// Store all markers
let markers = [];
// Currently selected marker
let selectedMarker = null;

// Current filters
let activeAccessibilityFilter = "all";
let activeSearchText = "";


// ========================================
// INITIALIZE GOOGLE MAP
// ========================================

function initMap() {

    // Center of India
    const india = {
        lat: 20.5937,
        lng: 78.9629
    };

    // Create map
    map = new google.maps.Map(
        document.getElementById("map"),
        {
            zoom: 5,
            center: india,
            mapTypeControl: true,
            streetViewControl: true,
            fullscreenControl: true
        }
    );

    // Create information window
    infoWindow = new google.maps.InfoWindow();


    // ========================================
    // TOURIST PLACES
    // ========================================

        const places = [

    // ============================================================
    // ODISHA - 10 PLACES
    // ============================================================

    {
        name: "Konark Sun Temple",
        location: "Konark, Odisha",
        state: "Odisha",
        description: "The Konark Sun Temple is a magnificent 13th-century temple designed in the shape of a giant chariot and is a UNESCO World Heritage Site.",
        category: "Heritage",
        image: "Image folder/konark sun temple.jpg",
        lat: 19.8876,
        lng: 86.0945,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 80,
                visual: 85,
                hearing: 80,
                cognitive: 75,
                age: 80
            }
        }
    },

    {
        name: "Jagannath Temple",
        location: "Puri, Odisha",
        state: "Odisha",
        description: "The Jagannath Temple is one of India's major pilgrimage destinations and is famous for the annual Rath Yatra.",
        category: "Religious",
        image: "Image folder/jagannath temple.jpg",
        lat: 19.8049,
        lng: 85.8179,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 75,
                visual: 80,
                hearing: 75,
                cognitive: 70,
                age: 80
            }
        }
    },

    {
        name: "Lingaraj Temple",
        location: "Bhubaneswar, Odisha",
        state: "Odisha",
        description: "Lingaraj Temple is one of the oldest and most important temples in Bhubaneswar, showcasing the distinctive Kalinga style of architecture.",
        category: "Religious",
        image: "Image folder/lingaraj temple.jpg",
        lat: 20.2380,
        lng: 85.8339,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 60,
                visual: 80,
                hearing: 75,
                cognitive: 70,
                age: 65
            }
        }
    },

    {
        name: "Udayagiri and Khandagiri Caves",
        location: "Bhubaneswar, Odisha",
        state: "Odisha",
        description: "The Udayagiri and Khandagiri Caves are ancient rock-cut caves associated with Jain traditions and the history of ancient Kalinga.",
        category: "Heritage",
        image: "Image folder/udaygiri and khandagiri caves.jpeg",
        lat: 20.2617,
        lng: 85.7868,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 50,
                visual: 80,
                hearing: 75,
                cognitive: 65,
                age: 55
            }
        }
    },

    {
        name: "Chilika Lake",
        location: "Odisha",
        state: "Odisha",
        description: "Chilika Lake is a large brackish water lagoon famous for migratory birds, dolphins and its scenic coastal landscape.",
        category: "Nature",
        image: "Image folder/CHILLIKA LAKE.jpeg",
        lat: 19.7000,
        lng: 85.3200,
        bestTime: "November - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 65,
                visual: 80,
                hearing: 75,
                cognitive: 80,
                age: 70
            }
        }
    },

    {
        name: "Dhauli Shanti Stupa",
        location: "Dhauli, Odisha",
        state: "Odisha",
        description: "Dhauli Shanti Stupa is a prominent Buddhist peace monument associated with Emperor Ashoka and the spread of Buddhism.",
        category: "Heritage",
        image: "Image folder/dhauli shanti stupa.jpeg",
        lat: 20.1928,
        lng: 85.8390,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 85,
                visual: 85,
                hearing: 80,
                cognitive: 85,
                age: 85
            }
        }
    },

    {
        name: "Barabati Fort",
        location: "Cuttack, Odisha",
        state: "Odisha",
        description: "Barabati Fort is a historic fort associated with the medieval history of Cuttack and the Ganga dynasty.",
        category: "Heritage",
        image: "Image folder/barabati fort.jpg",
        lat: 20.4800,
        lng: 85.8700,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 75,
                visual: 65,
                hearing: 65,
                cognitive: 75,
                age: 75
            }
        }
    },

    {
        name: "Similipal National Park",
        location: "Mayurbhanj, Odisha",
        state: "Odisha",
        description: "Similipal National Park is a large forested protected area known for waterfalls, wildlife and rich biodiversity.",
        category: "Nature",
        image: "Image folder/simlipal national park.jpg",
        lat: 21.6000,
        lng: 86.5000,
        bestTime: "November - June",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 45,
                visual: 75,
                hearing: 70,
                cognitive: 65,
                age: 50
            }
        }
    },

    {
        name: "Raghurajpur Artist Village",
        location: "Puri, Odisha",
        state: "Odisha",
        description: "Raghurajpur is a heritage crafts village famous for Pattachitra paintings, traditional handicrafts and cultural traditions.",
        category: "Culture",
        image: "Image folder/Raghurajpur artist village.jpeg",
        lat: 19.8830,
        lng: 85.8500,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 70,
                visual: 75,
                hearing: 65,
                cognitive: 80,
                age: 75
            }
        }
    },

    {
        name: "Barunei Hills",
        location: "Khurda, Odisha",
        state: "Odisha",
        description: "Barunei Hills are a scenic and culturally significant destination known for forests, temples and historical associations.",
        category: "Nature",
        image: "Image folder/barunei hills.jpg",
        lat: 20.1800,
        lng: 85.6200,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 45,
                visual: 60,
                hearing: 60,
                cognitive: 60,
                age: 45
            }
        }
    },


    // ============================================================
    // JHARKHAND - 10 PLACES
    // ============================================================

    {
        name: "Dassam Falls",
        location: "Ranchi, Jharkhand",
        state: "Jharkhand",
        description: "Dassam Falls is a scenic waterfall on the Kanchi River surrounded by forested landscapes.",
        category: "Nature",
        image: "Image folder/Dassam falls.jpeg",
        lat: 23.0140,
        lng: 85.4190,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 45,
                visual: 70,
                hearing: 60,
                cognitive: 60,
                age: 50
            }
        }
    },

    {
        name: "Hundru Falls",
        location: "Ranchi, Jharkhand",
        state: "Jharkhand",
        description: "Hundru Falls is one of Jharkhand's most famous waterfalls, created where the Subarnarekha River drops dramatically over a rocky edge.",
        category: "Nature",
        image: "Image folder/Hundru falls.jpeg",
        lat: 23.4500,
        lng: 85.6000,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 45,
                visual: 70,
                hearing: 60,
                cognitive: 60,
                age: 50
            }
        }
    },

    {
        name: "Jonha Falls",
        location: "Ranchi, Jharkhand",
        state: "Jharkhand",
        description: "Jonha Falls is a picturesque waterfall surrounded by forests and rocky terrain near Ranchi.",
        category: "Nature",
        image: "Image folder/Jonha Falls.jpeg",
        lat: 23.2500,
        lng: 85.7800,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 45,
                visual: 70,
                hearing: 60,
                cognitive: 60,
                age: 50
            }
        }
    },

    {
        name: "Rock Garden Ranchi",
        location: "Ranchi, Jharkhand",
        state: "Jharkhand",
        description: "Rock Garden is a popular recreational attraction in Ranchi built around natural rock formations and landscaped areas.",
        category: "Nature",
        image: "Image folder/Rock garden Ranchi.jpg",
        lat: 23.4070,
        lng: 85.3200,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 80,
                visual: 75,
                hearing: 65,
                cognitive: 85,
                age: 80
            }
        }
    },

    {
        name: "Jagannath Temple Ranchi",
        location: "Ranchi, Jharkhand",
        state: "Jharkhand",
        description: "Jagannath Temple in Ranchi is a historic temple situated on a hill and known for its annual Rath Yatra.",
        category: "Religious",
        image: "Image folder/Jagannath temple Ranchi.jpeg",
        lat: 23.3400,
        lng: 85.2900,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 60,
                visual: 80,
                hearing: 75,
                cognitive: 70,
                age: 65
            }
        }
    },

    {
        name: "Betla National Park",
        location: "Latehar, Jharkhand",
        state: "Jharkhand",
        description: "Betla National Park is a wildlife destination known for forests, elephants, tigers, waterfalls and diverse wildlife.",
        category: "Nature",
        image: "Image folder/Betla national park.jpeg",
        lat: 23.8900,
        lng: 84.1900,
        bestTime: "November - April",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 50,
                visual: 75,
                hearing: 70,
                cognitive: 75,
                age: 55
            }
        }
    },

    {
        name: "Deoghar Baidyanath Temple",
        location: "Deoghar, Jharkhand",
        state: "Jharkhand",
        description: "Baidyanath Temple is one of the important Hindu pilgrimage destinations and is associated with the Jyotirlinga tradition.",
        category: "Religious",
        image: "Image folder/Deoghar Baidyanath Temple.jpg",
        lat: 24.4850,
        lng: 86.6950,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 80,
                visual: 80,
                hearing: 75,
                cognitive: 75,
                age: 80
            }
        }
    },

    {
        name: "Parasnath Hill",
        location: "Giridih, Jharkhand",
        state: "Jharkhand",
        description: "Parasnath Hill is a major Jain pilgrimage destination surrounded by forested hills and temples.",
        category: "Religious",
        image: "Image folder/Parasnath Hill.jpg",
        lat: 23.9600,
        lng: 86.1500,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 40,
                visual: 75,
                hearing: 70,
                cognitive: 60,
                age: 40
            }
        }
    },

    {
        name: "Maluti Temples",
        location: "Dumka, Jharkhand",
        state: "Jharkhand",
        description: "The Maluti Temples are a historic group of terracotta temples known for their traditional architecture and intricate artwork.",
        category: "Heritage",
        image: "Image folder/Maluti temple.jpeg",
        lat: 24.0500,
        lng: 87.8000,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 65,
                visual: 75,
                hearing: 60,
                cognitive: 75,
                age: 70
            }
        }
    },

    {
        name: "Usri Falls",
        location: "Giridih, Jharkhand",
        state: "Jharkhand",
        description: "Usri Falls is a scenic waterfall surrounded by rocky terrain and greenery and is a popular nature attraction in Jharkhand.",
        category: "Nature",
        image: "Image folder/Usri Falls.jpeg",
        lat: 24.2100,
        lng: 86.3500,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 45,
                visual: 70,
                hearing: 60,
                cognitive: 60,
                age: 50
            }
        }
    },


    // ============================================================
    // WEST BENGAL - 10 PLACES
    // ============================================================

    {
        name: "Victoria Memorial",
        location: "Kolkata, West Bengal",
        state: "West Bengal",
        description: "Victoria Memorial is a grand marble monument and museum surrounded by beautiful gardens in Kolkata.",
        category: "Heritage",
        image: "Image folder/victoria memorial.jpg",
        lat: 22.5448,
        lng: 88.3426,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: true,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 95,
                visual: 90,
                hearing: 90,
                cognitive: 90,
                age: 95
            }
        }
    },

    {
        name: "Howrah Bridge",
        location: "Kolkata, West Bengal",
        state: "West Bengal",
        description: "Howrah Bridge is one of Kolkata's most recognizable landmarks and an important engineering landmark over the Hooghly River.",
        category: "Heritage",
        image: "Image folder/Howrah Bridge.jpeg",
        lat: 22.5958,
        lng: 88.2636,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: false,
                parking: false
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: false,
                restArea: false,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 65,
                visual: 65,
                hearing: 60,
                cognitive: 70,
                age: 65
            }
        }
    },

    {
        name: "Indian Museum",
        location: "Kolkata, West Bengal",
        state: "West Bengal",
        description: "Indian Museum is one of India's oldest and largest museums, featuring collections of archaeology, art, fossils and cultural history.",
        category: "Museum",
        image: "Image folder/Indian museum.jpeg",
        lat: 22.5579,
        lng: 88.3501,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: true,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 90,
                visual: 90,
                hearing: 90,
                cognitive: 90,
                age: 95
            }
        }
    },

    {
        name: "Dakshineswar Kali Temple",
        location: "Kolkata, West Bengal",
        state: "West Bengal",
        description: "Dakshineswar Kali Temple is a famous riverside Hindu temple dedicated to Goddess Kali and associated with Ramakrishna Paramahamsa.",
        category: "Religious",
        image: "Image folder/Dakshineswar kali temple.jpeg",
        lat: 22.6550,
        lng: 88.3570,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 85,
                visual: 80,
                hearing: 75,
                cognitive: 75,
                age: 85
            }
        }
    },

    {
        name: "Belur Math",
        location: "Howrah, West Bengal",
        state: "West Bengal",
        description: "Belur Math is the headquarters of the Ramakrishna Math and Mission and is known for its distinctive architecture and peaceful surroundings.",
        category: "Religious",
        image: "Image folder/Belur math.jpeg",
        lat: 22.6324,
        lng: 88.3528,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: true,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 90,
                visual: 90,
                hearing: 85,
                cognitive: 90,
                age: 95
            }
        }
    },

    {
        name: "Darjeeling Himalayan Railway",
        location: "Darjeeling, West Bengal",
        state: "West Bengal",
        description: "The Darjeeling Himalayan Railway is a historic mountain railway famous for its scenic journey through the hills.",
        category: "Heritage",
        image: "Image folder/darjeeling himalayan railway.jpg",
        lat: 27.0410,
        lng: 88.2663,
        bestTime: "March - May",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: true,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 65,
                visual: 85,
                hearing: 75,
                cognitive: 80,
                age: 75
            }
        }
    },

    {
        name: "Sundarbans National Park",
        location: "South 24 Parganas, West Bengal",
        state: "West Bengal",
        description: "Sundarbans National Park is a UNESCO World Heritage Site and famous for mangrove forests and Bengal tigers.",
        category: "Nature",
        image: "Image folder/Sundarbans National Park.jpeg",
        lat: 21.9497,
        lng: 88.8988,
        bestTime: "November - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: true,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 50,
                visual: 80,
                hearing: 75,
                cognitive: 65,
                age: 55
            }
        }
    },

    {
        name: "Bishnupur Terracotta Temples",
        location: "Bishnupur, West Bengal",
        state: "West Bengal",
        description: "Bishnupur is famous for its historic terracotta temples and distinctive Bengali architecture.",
        category: "Heritage",
        image: "Image folder/Bishnupur Teracotta Temples.jpeg",
        lat: 23.0730,
        lng: 87.3200,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 75,
                visual: 85,
                hearing: 75,
                cognitive: 80,
                age: 80
            }
        }
    },

    {
        name: "St. Paul's Cathedral",
        location: "Kolkata, West Bengal",
        state: "West Bengal",
        description: "St. Paul's Cathedral is a historic Anglican cathedral known for its Gothic Revival architecture and peaceful surroundings.",
        category: "Heritage",
        image: "Image folder/St.Paul's Cathedral.jpeg",
        lat: 22.5448,
        lng: 88.3425,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: true,
                tactileModel: false
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 85,
                visual: 75,
                hearing: 65,
                cognitive: 85,
                age: 90
            }
        }
    },

    {
        name: "Kalighat Kali Temple",
        location: "Kolkata, West Bengal",
        state: "West Bengal",
        description: "Kalighat Kali Temple is one of Kolkata's most important Hindu temples and an important pilgrimage destination.",
        category: "Religious",
        image: "Image folder/Kalighat Kali Temple.jpeg",
        lat: 22.5215,
        lng: 88.3420,
        bestTime: "October - February",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: false
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 45,
                visual: 75,
                hearing: 70,
                cognitive: 55,
                age: 50
            }
        }
    },


    // ============================================================
    // BIHAR - 10 PLACES
    // ============================================================

    {
        name: "Mahabodhi Temple",
        location: "Bodh Gaya, Bihar",
        state: "Bihar",
        description: "The Mahabodhi Temple is an important Buddhist pilgrimage site associated with the enlightenment of Gautama Buddha.",
        category: "Religious",
        image: "Image folder/Mahabodhi Temple.jpg",
        lat: 24.6950,
        lng: 84.9911,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: true,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 90,
                visual: 90,
                hearing: 85,
                cognitive: 85,
                age: 90
            }
        }
    },

    {
        name: "Nalanda University Ruins",
        location: "Nalanda, Bihar",
        state: "Bihar",
        description: "The ruins of Nalanda represent one of the ancient world's great centres of learning and Buddhist scholarship.",
        category: "Heritage",
        image: "Image folder/Nalanda University Ruins.jpeg",
        lat: 25.1368,
        lng: 85.4431,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 85,
                visual: 85,
                hearing: 80,
                cognitive: 85,
                age: 85
            }
        }
    },

    {
        name: "Rajgir",
        location: "Rajgir, Bihar",
        state: "Bihar",
        description: "Rajgir is an ancient city associated with Buddhist and Jain traditions and surrounded by scenic hills.",
        category: "Heritage",
        image: "Image folder/Rajgir.jpeg",
        lat: 25.0280,
        lng: 85.4200,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 65,
                visual: 85,
                hearing: 80,
                cognitive: 80,
                age: 65
            }
        }
    },

    {
        name: "Vaishali",
        location: "Vaishali, Bihar",
        state: "Bihar",
        description: "Vaishali is an ancient historical site associated with Buddhism, Jainism and the early republican traditions of India.",
        category: "Heritage",
        image: "Image folder/Vaishali.jpeg",
        lat: 25.9900,
        lng: 85.1300,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 85,
                visual: 85,
                hearing: 80,
                cognitive: 85,
                age: 85
            }
        }
    },

    {
        name: "Patna Museum",
        location: "Patna, Bihar",
        state: "Bihar",
        description: "Patna Museum houses important archaeological, historical and artistic collections from Bihar and surrounding regions.",
        category: "Museum",
        image: "Image folder/Patna Museum.jpeg",
        lat: 25.6093,
        lng: 85.1376,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: true,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 90,
                visual: 90,
                hearing: 85,
                cognitive: 90,
                age: 95
            }
        }
    },

    {
        name: "Golghar",
        location: "Patna, Bihar",
        state: "Bihar",
        description: "Golghar is a historic granary in Patna built during the British period and is one of the city's iconic landmarks.",
        category: "Heritage",
        image: "Image folder/Golghar.jpeg",
        lat: 25.6200,
        lng: 85.1400,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: false,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: false,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 75,
                visual: 70,
                hearing: 65,
                cognitive: 80,
                age: 75
            }
        }
    },

    {
        name: "Sher Shah Suri Tomb",
        location: "Sasaram, Bihar",
        state: "Bihar",
        description: "The tomb of Sher Shah Suri is a magnificent historical monument surrounded by a large water tank.",
        category: "Heritage",
        image: "Image folder/Shae Shah Suri Tomb.jpeg",
        lat: 24.9490,
        lng: 84.0000,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 80,
                visual: 85,
                hearing: 75,
                cognitive: 80,
                age: 80
            }
        }
    },

    {
        name: "Vikramshila Ruins",
        location: "Bhagalpur, Bihar",
        state: "Bihar",
        description: "Vikramshila was a major ancient Buddhist university and its archaeological remains preserve an important centre of learning.",
        category: "Heritage",
        image: "Image folder/Vikramshila Ruins.jpeg",
        lat: 25.3000,
        lng: 87.2700,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 75,
                visual: 80,
                hearing: 75,
                cognitive: 80,
                age: 75
            }
        }
    },

    {
        name: "Jal Mandir Pawapuri",
        location: "Pawapuri, Bihar",
        state: "Bihar",
        description: "Jal Mandir is a beautiful Jain temple situated in the middle of a lotus-filled water body and associated with Lord Mahavira.",
        category: "Religious",
        image: "Image folder/Jal Mandir Pawapuri.jpeg",
        lat: 25.0900,
        lng: 85.6500,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 85,
                visual: 85,
                hearing: 80,
                cognitive: 85,
                age: 90
            }
        }
    },

    {
        name: "Mundeshwari Devi Temple",
        location: "Kaimur, Bihar",
        state: "Bihar",
        description: "Mundeshwari Devi Temple is an ancient temple situated on a hill and is considered one of India's old surviving temple structures.",
        category: "Religious",
        image: "Image folder/Mundeshwari Devi Temple.jpeg",
        lat: 24.9900,
        lng: 83.6100,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 50,
                visual: 75,
                hearing: 70,
                cognitive: 65,
                age: 50
            }
        }
    },


    // ============================================================
    // UTTAR PRADESH - 10 PLACES
    // ============================================================

    {
        name: "Taj Mahal",
        location: "Agra, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "The Taj Mahal is one of India's most famous monuments and a UNESCO World Heritage Site.",
        category: "Heritage",
        image: "Image folder/Taj Mahal.jpg",
        lat: 27.1751,
        lng: 78.0421,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: true,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 95,
                visual: 90,
                hearing: 90,
                cognitive: 85,
                age: 95
            }
        }
    },

    {
        name: "Agra Fort",
        location: "Agra, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "Agra Fort is a massive historic fort and UNESCO World Heritage Site that played an important role in Mughal history.",
        category: "Heritage",
        image: "Image folder/Agra Fort.jpeg",
        lat: 27.1795,
        lng: 78.0211,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 90,
                visual: 85,
                hearing: 85,
                cognitive: 85,
                age: 90
            }
        }
    },

    {
        name: "Fatehpur Sikri",
        location: "Fatehpur Sikri, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "Fatehpur Sikri is a historic Mughal city known for its monumental architecture and UNESCO World Heritage status.",
        category: "Heritage",
        image: "Image folder/Fatehpur Sikri.jpeg",
        lat: 27.0945,
        lng: 77.6679,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 80,
                visual: 85,
                hearing: 85,
                cognitive: 80,
                age: 75
            }
        }
    },

    {
        name: "Varanasi Ghats",
        location: "Varanasi, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "The ghats of Varanasi along the Ganges are famous for their spiritual traditions, ceremonies and cultural significance.",
        category: "Culture",
        image: "Image folder/Varanasi Ghats.jpeg",
        lat: 25.3176,
        lng: 83.0107,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: false
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 45,
                visual: 80,
                hearing: 75,
                cognitive: 60,
                age: 50
            }
        }
    },

    {
        name: "Sarnath",
        location: "Sarnath, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "Sarnath is an important Buddhist pilgrimage site where Gautama Buddha is traditionally said to have delivered his first sermon.",
        category: "Heritage",
        image: "Image folder/Sarnath.jpeg",
        lat: 25.3810,
        lng: 83.0220,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: true,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 90,
                visual: 90,
                hearing: 85,
                cognitive: 90,
                age: 90
            }
        }
    },

    {
        name: "Bara Imambara",
        location: "Lucknow, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "Bara Imambara is a historic architectural complex in Lucknow famous for its grand halls and distinctive Awadhi architecture.",
        category: "Heritage",
        image: "Image folder/Bara Imambara.jpeg",
        lat: 26.8690,
        lng: 80.9120,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: false
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 55,
                visual: 80,
                hearing: 75,
                cognitive: 65,
                age: 60
            }
        }
    },

    {
        name: "Ayodhya Ram Mandir",
        location: "Ayodhya, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "Ram Mandir is a major Hindu pilgrimage destination in Ayodhya and an important contemporary religious landmark.",
        category: "Religious",
        image: "Image folder/Ayodhya Ram Mandir.jpeg",
        lat: 26.7950,
        lng: 82.1990,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: true,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: true,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: true
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: true
            },
            scores: {
                mobility: 95,
                visual: 95,
                hearing: 90,
                cognitive: 90,
                age: 95
            }
        }
    },

    {
        name: "Jhansi Fort",
        location: "Jhansi, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "Jhansi Fort is a historic hilltop fort associated with Rani Lakshmibai and the history of the Indian Rebellion of 1857.",
        category: "Heritage",
        image: "Image folder/Jhansi Fort.jpeg",
        lat: 25.4589,
        lng: 78.5799,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: false,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 55,
                visual: 80,
                hearing: 75,
                cognitive: 65,
                age: 55
            }
        }
    },

    {
        name: "Chitrakoot",
        location: "Chitrakoot, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "Chitrakoot is a culturally significant pilgrimage destination associated with the Ramayana and surrounded by forests, rivers and temples.",
        category: "Religious",
        image: "Image folder/Chitrakoot.jpeg",
        lat: 25.2000,
        lng: 80.8600,
        bestTime: "October - March",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: true,
                accessibleToilet: true,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: true
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: true,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 65,
                visual: 80,
                hearing: 75,
                cognitive: 80,
                age: 70
            }
        }
    },

    {
        name: "Dudhwa National Park",
        location: "Lakhimpur Kheri, Uttar Pradesh",
        state: "Uttar Pradesh",
        description: "Dudhwa National Park is a wildlife destination known for its forests, grasslands, tigers, elephants and diverse birdlife.",
        category: "Nature",
        image: "Image folder/Dudhwa National Park.jpeg",
        lat: 28.5000,
        lng: 80.6500,
        bestTime: "November - April",

        accessibility: {
            mobility: {
                wheelchair: false,
                ramp: false,
                accessibleToilet: false,
                parking: true
            },
            visual: {
                audioGuide: true,
                braille: false,
                tactileModel: false
            },
            hearing: {
                captions: true,
                writtenGuide: true,
                signLanguage: false
            },
            cognitive: {
                easyNavigation: true,
                clearSignage: true,
                quietSpaces: true
            },
            ageRelated: {
                seating: false,
                restArea: true,
                lowWalkingDistance: false
            },
            scores: {
                mobility: 50,
                visual: 75,
                hearing: 70,
                cognitive: 75,
                age: 55
            }
        }
    },

            // ========================================
        // 21. MEENAKSHI AMMAN TEMPLE
        // ========================================

        {
            name: "Meenakshi Amman Temple",

            location: "Madurai, Tamil Nadu",

            state: "Tamil Nadu",

            description:
                "Meenakshi Amman Temple is a historic Hindu temple famous for its colorful gopurams, intricate sculptures and Dravidian architecture.",

            category: "Religious",

            image: "Image folder/Meenakshi Amman Temple.jpeg",

            lat: 9.9195,

            lng: 78.1193,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 75,
                    visual: 85,
                    hearing: 80,
                    cognitive: 75,
                    age: 75
                }
            }
        },


        // ========================================
        // 22. HAMPI
        // ========================================

        {
            name: "Hampi",

            location: "Hampi, Karnataka",

            state: "Karnataka",

            description:
                "Hampi is a UNESCO World Heritage Site featuring the spectacular ruins of the Vijayanagara Empire, ancient temples and historic monuments.",

            category: "Heritage",

            image: "Image folder/Hampi.jpeg",

            lat: 15.3350,

            lng: 76.4600,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 55,
                    visual: 80,
                    hearing: 80,
                    cognitive: 70,
                    age: 60
                }
            }
        },


        // ========================================
        // 23. MARINA BEACH
        // ========================================

        {
            name: "Marina Beach",

            location: "Chennai, Tamil Nadu",

            state: "Tamil Nadu",

            description:
                "Marina Beach is one of India's longest urban beaches and a major attraction in Chennai known for its coastline, promenade and sunrise views.",

            category: "Nature",

            image: "Image folder/Marina Beach.jpeg",

            lat: 13.0500,

            lng: 80.2824,

            bestTime: "November - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 70,
                    hearing: 75,
                    cognitive: 80,
                    age: 85
                }
            }
        },


        // ========================================
        // 24. CITY PALACE
        // ========================================

        {
            name: "City Palace",

            location: "Udaipur, Rajasthan",

            state: "Rajasthan",

            description:
                "The City Palace of Udaipur is a magnificent palace complex overlooking Lake Pichola and showcasing the royal heritage of Mewar.",

            category: "Heritage",

            image: "Image folder/City Palace Udaipur.jpeg",

            lat: 24.5764,

            lng: 73.6835,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 80,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 80
                }
            }
        },


        // ========================================
        // 25. AGRA FORT
        // ========================================

        {
            name: "Agra Fort",

            location: "Agra, Uttar Pradesh",

            state: "Uttar Pradesh",

            description:
                "Agra Fort is a historic Mughal fort built primarily of red sandstone and is an important UNESCO World Heritage Site.",

            category: "Heritage",

            image: "Image folder/Agra Fort.jpeg",

            lat: 27.1795,

            lng: 78.0211,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 85,
                    visual: 85,
                    hearing: 85,
                    cognitive: 80,
                    age: 80
                }
            }
        },


        // ========================================
        // 26. AMRITSAR JALLIANWALA BAGH
        // ========================================

        {
            name: "Jallianwala Bagh",

            location: "Amritsar, Punjab",

            state: "Punjab",

            description:
                "Jallianwala Bagh is a historic memorial in Amritsar that commemorates the victims of the 1919 massacre.",

            category: "Heritage",

            image: "Image folder/JALLIANWALA BAGH.jpeg",

            lat: 31.6200,

            lng: 74.8800,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 90,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 90
                }
            }
        },


        // ========================================
        // 27. ELEPHANTA CAVES
        // ========================================

        // ========================================
        // 28. DARJEELING HIMALAYAN RAILWAY
        // ========================================

        {
            name: "Darjeeling Himalayan Railway",

            location: "Darjeeling, West Bengal",

            state: "West Bengal",

            description:
                "The Darjeeling Himalayan Railway is a historic mountain railway famous for its scenic journey through the hills of Darjeeling.",

            category: "Heritage",

            image: "Image folder/darjeeling himalayan railway.jpg",

            lat: 27.0410,

            lng: 88.2663,

            bestTime: "October - December",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 75,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 80
                }
            }
        },


        // ========================================
        // 29. KHAJURAHO TEMPLES
        // ========================================

        {
            name: "Khajuraho Temples",

            location: "Khajuraho, Madhya Pradesh",

            state: "Madhya Pradesh",

            description:
                "The Khajuraho Group of Monuments is a UNESCO World Heritage Site famous for its beautifully carved temples and remarkable medieval architecture.",

            category: "Heritage",

            image: "Image folder/Khajuraho Temples.jpeg",

            lat: 24.8318,

            lng: 79.9199,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 30. MAHABALIPURAM
        // ========================================

        {
            name: "Mahabalipuram",

            location: "Mahabalipuram, Tamil Nadu",

            state: "Tamil Nadu",

            description:
                "Mahabalipuram is a UNESCO World Heritage Site known for its ancient rock-cut temples, sculptures and Shore Temple along the Bay of Bengal.",

            category: "Heritage",

            image: "Image folder/MAHABALIPURAM.jpeg",

            lat: 12.6169,

            lng: 80.1927,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 85
                }
            }
        },

                // ========================================
        // 31. TIRUMALA TIRUPATI TEMPLE
        // ========================================

        {
            name: "Tirumala Tirupati Temple",

            location: "Tirupati, Andhra Pradesh",

            state: "Andhra Pradesh",

            description:
                "Tirumala Tirupati Temple is one of India's most visited pilgrimage destinations and is dedicated to Lord Venkateswara.",

            category: "Religious",

            image: "Image folder/tirupati temple.jpg",

            lat: 13.6833,

            lng: 79.3472,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: true
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 85,
                    visual: 90,
                    hearing: 90,
                    cognitive: 80,
                    age: 85
                }
            }
        },


        // ========================================
        // 32. TAWANG MONASTERY
        // ========================================

        {
            name: "Tawang Monastery",

            location: "Tawang, Arunachal Pradesh",

            state: "Arunachal Pradesh",

            description:
                "Tawang Monastery is one of the largest Buddhist monasteries in India and is surrounded by the spectacular Himalayan landscape.",

            category: "Religious",

            image: "Image folder/TAWANG MONASTRY.jpeg",

            lat: 27.5860,

            lng: 91.8590,

            bestTime: "March - October",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 80,
                    hearing: 75,
                    cognitive: 70,
                    age: 50
                }
            }
        },


        // ========================================
        // 33. CHITRAKOOTE FALLS
        // ========================================

        {
            name: "Chitrakote Falls",

            location: "Bastar, Chhattisgarh",

            state: "Chhattisgarh",

            description:
                "Chitrakote Falls is a spectacular waterfall on the Indravati River, often called the Niagara Falls of India because of its broad horseshoe shape.",

            category: "Nature",

            image: "Image folder/Chittorgarh Fort.webp",

            lat: 19.2040,

            lng: 81.6980,

            bestTime: "July - October",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 70,
                    hearing: 75,
                    cognitive: 75,
                    age: 55
                }
            }
        },


        // ========================================
        // 34. BASILICA OF BOM JESUS
        // ========================================

        {
            name: "Basilica of Bom Jesus",

            location: "Old Goa, Goa",

            state: "Goa",

            description:
                "The Basilica of Bom Jesus is a historic church in Old Goa and an important example of Portuguese colonial architecture.",

            category: "Heritage",

            image: "Image folder/Basilica of Bom Jesus.jpeg",

            lat: 15.5009,

            lng: 73.9110,

            bestTime: "November - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 90,
                    visual: 90,
                    hearing: 85,
                    cognitive: 90,
                    age: 90
                }
            }
        },


        // ========================================
        // 35. KURUKSHETRA
        // ========================================

        {
            name: "Kurukshetra",

            location: "Kurukshetra, Haryana",

            state: "Haryana",

            description:
                "Kurukshetra is an important historical and pilgrimage destination traditionally associated with the Mahabharata and the Bhagavad Gita.",

            category: "Religious",

            image: "Image folder/Kurukshetra.jpg",

            lat: 29.9695,

            lng: 76.8783,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 90,
                    visual: 90,
                    hearing: 85,
                    cognitive: 90,
                    age: 90
                }
            }
        },


        // ========================================
        // 36. ROHTANG PASS
        // ========================================

        {
            name: "Rohtang Pass",

            location: "Manali, Himachal Pradesh",

            state: "Himachal Pradesh",

            description:
                "Rohtang Pass is a spectacular Himalayan mountain pass known for snow-covered landscapes, glaciers and panoramic mountain views.",

            category: "Nature",

            image: "Image folder/rohtang pass.jpg",

            lat: 32.3710,

            lng: 77.2480,

            bestTime: "May - October",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 35,
                    visual: 65,
                    hearing: 70,
                    cognitive: 60,
                    age: 40
                }
            }
        },


        // ========================================
        // 37. BETLA NATIONAL PARK
        // ========================================

        {
            name: "Betla National Park",

            location: "Latehar, Jharkhand",

            state: "Jharkhand",

            description:
                "Betla National Park is a beautiful wildlife destination known for forests, waterfalls, wildlife and the historic Palamu Forts.",

            category: "Nature",

            image: "Image folder/Betla national park.jpeg",

            lat: 23.8870,

            lng: 84.1900,

            bestTime: "November - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 75,
                    hearing: 75,
                    cognitive: 75,
                    age: 55
                }
            }
        },


        // ========================================
        // 38. LOKTAK LAKE
        // ========================================

        {
            name: "Loktak Lake",

            location: "Moirang, Manipur",

            state: "Manipur",

            description:
                "Loktak Lake is the largest freshwater lake in northeastern India and is famous for its floating phumdis and scenic landscape.",

            category: "Nature",

            image: "Image folder/LOKTAK LAKE.jpeg",

            lat: 24.5500,

            lng: 93.7833,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 60,
                    visual: 75,
                    hearing: 75,
                    cognitive: 80,
                    age: 70
                }
            }
        },


        // ========================================
        // 39. LIVING ROOT BRIDGES
        // ========================================

        {
            name: "Living Root Bridges",

            location: "Cherrapunji, Meghalaya",

            state: "Meghalaya",

            description:
                "The living root bridges of Meghalaya are remarkable natural structures created by guiding the roots of rubber fig trees across streams and valleys.",

            category: "Nature",

            image: "Image folder/LIVING ROOT BRIDGES.jpeg",

            lat: 25.2700,

            lng: 91.7300,

            bestTime: "October - April",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 30,
                    visual: 75,
                    hearing: 70,
                    cognitive: 60,
                    age: 35
                }
            }
        },


        // ========================================
        // 40. AIZAWL
        // ========================================

        {
            name: "Aizawl",

            location: "Aizawl, Mizoram",

            state: "Mizoram",

            description:
                "Aizawl is the capital of Mizoram, situated among green hills and known for its scenic viewpoints, local culture and surrounding landscapes.",

            category: "Culture",

            image: "Image folder/AIZWAL.jpeg",

            lat: 23.7271,

            lng: 92.7176,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 70,
                    visual: 75,
                    hearing: 75,
                    cognitive: 80,
                    age: 70
                }
            }
        },

        // ========================================
        // 41. KOHIMA
        // ========================================

        {
            name: "Kohima",

            location: "Kohima, Nagaland",

            state: "Nagaland",

            description:
                "Kohima is the capital of Nagaland and is known for its beautiful hills, indigenous Naga culture and historic sites.",

            category: "Culture",

            image: "Image folder/kohima.jpg",

            lat: 25.6751,

            lng: 94.1086,

            bestTime: "October - May",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 70,
                    visual: 75,
                    hearing: 75,
                    cognitive: 80,
                    age: 70
                }
            }
        },


        // ========================================
        // 42. CHILIKA LAKE
        // ========================================

        {
            name: "Chilika Lake",

            location: "Odisha",

            state: "Odisha",

            description:
                "Chilika Lake is a large brackish water lagoon famous for migratory birds, dolphins and its rich coastal ecosystem.",

            category: "Nature",

            image: "Image folder/CHILLIKA LAKE.jpeg",

            lat: 19.7000,

            lng: 85.3200,

            bestTime: "November - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 65,
                    visual: 80,
                    hearing: 80,
                    cognitive: 80,
                    age: 70
                }
            }
        },


        // ========================================
        // 43. CITY PALACE UDAIPUR
        // ========================================

        {
            name: "City Palace Udaipur",

            location: "Udaipur, Rajasthan",

            state: "Rajasthan",

            description:
                "City Palace Udaipur is a magnificent palace complex overlooking Lake Pichola and showcasing the royal heritage of Mewar.",

            category: "Heritage",

            image: "Image folder/City Palace Udaipur.jpeg",

            lat: 24.5764,

            lng: 73.6835,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 85,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 80
                }
            }
        },


        // ========================================
        // 44. TSOMGO LAKE
        // ========================================

        {
            name: "Tsomgo Lake",

            location: "Gangtok, Sikkim",

            state: "Sikkim",

            description:
                "Tsomgo Lake is a high-altitude glacial lake surrounded by Himalayan mountains and is one of Sikkim's popular natural attractions.",

            category: "Nature",

            image: "Image folder/TSOMGO LAKE.jpeg",

            lat: 27.3740,

            lng: 88.7650,

            bestTime: "April - June",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 35,
                    visual: 70,
                    hearing: 70,
                    cognitive: 60,
                    age: 40
                }
            }
        },


        // ========================================
        // 45. MEENAKSHI AMMAN TEMPLE
        // ========================================

        {
            name: "Meenakshi Amman Temple",

            location: "Madurai, Tamil Nadu",

            state: "Tamil Nadu",

            description:
                "Meenakshi Amman Temple is a historic Hindu temple famous for its elaborate Dravidian architecture, towering gopurams and detailed sculptures.",

            category: "Religious",

            image: "Image folder/Meenakshi Amman Temple.jpeg",

            lat: 9.9195,

            lng: 78.1193,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 80,
                    visual: 90,
                    hearing: 85,
                    cognitive: 80,
                    age: 75
                }
            }
        },


        // ========================================
        // 46. NEERMAHAL PALACE
        // ========================================

        {
            name: "Neermahal Palace",

            location: "Melaghar, Tripura",

            state: "Tripura",

            description:
                "Neermahal Palace is a beautiful former royal palace located in the middle of Rudrasagar Lake and combines Indian and Mughal architectural styles.",

            category: "Heritage",

            image: "Image folder/neermahal palace.jpg",

            lat: 23.4937,

            lng: 91.3150,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 65,
                    visual: 80,
                    hearing: 80,
                    cognitive: 80,
                    age: 70
                }
            }
        },


        // ========================================
        // 47. AGRA FORT
        // ========================================

        {
            name: "Agra Fort",

            location: "Agra, Uttar Pradesh",

            state: "Uttar Pradesh",

            description:
                "Agra Fort is a historic Mughal fortress built primarily of red sandstone and is recognized as a UNESCO World Heritage Site.",

            category: "Heritage",

            image: "Image folder/Agra Fort.jpeg",

            lat: 27.1795,

            lng: 78.0211,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 85,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 80
                }
            }
        },


        // ========================================
        // 48. VALLEY OF FLOWERS
        // ========================================

        {
            name: "Valley of Flowers",

            location: "Chamoli, Uttarakhand",

            state: "Uttarakhand",

            description:
                "Valley of Flowers National Park is famous for its alpine meadows, colorful flowers and spectacular Himalayan scenery.",

            category: "Nature",

            image: "Image folder/valley of flowers.jpg",

            lat: 30.7280,

            lng: 79.6050,

            bestTime: "July - September",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 25,
                    visual: 70,
                    hearing: 70,
                    cognitive: 55,
                    age: 30
                }
            }
        },


        // ========================================
        // 49. DARJEELING
        // ========================================

        {
            name: "Darjeeling",

            location: "Darjeeling, West Bengal",

            state: "West Bengal",

            description:
                "Darjeeling is a famous Himalayan hill station known for tea gardens, mountain views, the Darjeeling Himalayan Railway and colonial heritage.",

            category: "Hill Station",

            image: "Image folder/DARJEELING.jpeg",

            lat: 27.0410,

            lng: 88.2663,

            bestTime: "March - May",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 65,
                    visual: 80,
                    hearing: 80,
                    cognitive: 80,
                    age: 65
                }
            }
        },


        // ========================================
        // 50. ELEPHANTA CAVES
        // ========================================

                // ========================================
        // 51. VISAKHAPATNAM
        // ========================================

        {
            name: "Visakhapatnam",

            location: "Visakhapatnam, Andhra Pradesh",

            state: "Andhra Pradesh",

            description:
                "Visakhapatnam is a coastal city known for its beaches, hills, natural beauty and important cultural attractions.",

            category: "Nature",

            image: "Image folder/visakhapatnam.jpg",

            lat: 17.6868,

            lng: 83.2185,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 80,
                    hearing: 85,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 52. MAJULI
        // ========================================

        {
            name: "Majuli",

            location: "Majuli, Assam",

            state: "Assam",

            description:
                "Majuli is a river island in the Brahmaputra known for its Satras, traditional Assamese culture, festivals and scenic landscapes.",

            category: "Culture",

            image: "Image folder/majuli.jpg",

            lat: 27.0016,

            lng: 94.2243,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 60,
                    visual: 80,
                    hearing: 75,
                    cognitive: 80,
                    age: 65
                }
            }
        },


        // ========================================
        // 53. NALANDA
        // ========================================

        {
            name: "Nalanda University Ruins",

            location: "Nalanda, Bihar",

            state: "Bihar",

            description:
                "The ancient Nalanda University ruins represent one of the world's earliest major residential universities and an important center of Buddhist learning.",

            category: "Heritage",

            image: "Image folder/Nalanda University Ruins.jpeg",

            lat: 25.1357,

            lng: 85.4439,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 90,
                    hearing: 85,
                    cognitive: 90,
                    age: 85
                }
            }
        },


        // ========================================
        // 54. BARNawapara WILDLIFE SANCTUARY
        // ========================================

        {
            name: "Barnawapara Wildlife Sanctuary",

            location: "Baloda Bazar, Chhattisgarh",

            state: "Chhattisgarh",

            description:
                "Barnawapara Wildlife Sanctuary is a forested wildlife destination known for diverse flora, fauna and peaceful natural surroundings.",

            category: "Nature",

            image: "Image folder/Bandhavgarh National Park.jpg",

            lat: 21.2950,

            lng: 82.5100,

            bestTime: "November - June",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 75,
                    hearing: 75,
                    cognitive: 75,
                    age: 50
                }
            }
        },


        // ========================================
        // 55. SOMNATH TEMPLE
        // ========================================

        {
            name: "Somnath Temple",

            location: "Somnath, Gujarat",

            state: "Gujarat",

            description:
                "Somnath Temple is one of India's important pilgrimage sites and is traditionally regarded as the first among the twelve Jyotirlinga shrines.",

            category: "Religious",

            image: "Image folder/SOMNATH TEMPLE.jpeg",

            lat: 20.8880,

            lng: 70.4010,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: true
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 90,
                    visual: 90,
                    hearing: 90,
                    cognitive: 90,
                    age: 90
                }
            }
        },


        // ========================================
        // 56. SULTANPUR NATIONAL PARK
        // ========================================

        {
            name: "Sultanpur National Park",

            location: "Gurugram, Haryana",

            state: "Haryana",

            description:
                "Sultanpur National Park is a popular bird sanctuary known for migratory birds and its peaceful wetland ecosystem.",

            category: "Nature",

            image: "Image folder/sultanpur national park.jpg",

            lat: 28.4610,

            lng: 76.8890,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 80,
                    cognitive: 85,
                    age: 80
                }
            }
        },


        // ========================================
        // 57. SHIMLA
        // ========================================

        {
            name: "Shimla",

            location: "Shimla, Himachal Pradesh",

            state: "Himachal Pradesh",

            description:
                "Shimla is a famous Himalayan hill station known for colonial architecture, scenic mountain views and historic attractions.",

            category: "Hill Station",

            image: "Image folder/shimla.jpg",

            lat: 31.1048,

            lng: 77.1734,

            bestTime: "March - June",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 70,
                    visual: 85,
                    hearing: 85,
                    cognitive: 85,
                    age: 70
                }
            }
        },


        // ========================================
        // 58. PALAMU FORT
        // ========================================

        {
            name: "Palamu Fort",

            location: "Latehar, Jharkhand",

            state: "Jharkhand",

            description:
                "Palamu Fort consists of historic fortifications in the Palamu region and reflects the architectural and cultural history of the area.",

            category: "Heritage",

            image: "Image folder/palamu fort.jpg",

            lat: 23.8500,

            lng: 84.1900,

            bestTime: "November - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 35,
                    visual: 70,
                    hearing: 75,
                    cognitive: 60,
                    age: 40
                }
            }
        },


        // ========================================
        // 59. HAMPI
        // ========================================

        {
            name: "Hampi",

            location: "Vijayanagara, Karnataka",

            state: "Karnataka",

            description:
                "Hampi is a UNESCO World Heritage Site featuring the spectacular ruins of the Vijayanagara Empire, temples, monuments and ancient markets.",

            category: "Heritage",

            image: "Image folder/Hampi.jpeg",

            lat: 15.3350,

            lng: 76.4600,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 90,
                    hearing: 85,
                    cognitive: 70,
                    age: 50
                }
            }
        },


        // ========================================
        // 60. MUNNAR
        // ========================================

        {
            name: "Munnar",

            location: "Idukki, Kerala",

            state: "Kerala",

            description:
                "Munnar is a scenic hill station famous for tea plantations, misty mountains, forests and cool pleasant weather.",

            category: "Hill Station",

            image: "Image folder/Mandu.jpeg",

            lat: 10.0889,

            lng: 77.0595,

            bestTime: "September - May",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 70,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 70
                }
            }
        },

                // ========================================
        // 61. KHAJURAHO TEMPLES
        // ========================================

        {
            name: "Khajuraho Temples",

            location: "Khajuraho, Madhya Pradesh",

            state: "Madhya Pradesh",

            description:
                "The Khajuraho Group of Monuments is a UNESCO World Heritage Site famous for its magnificent temples, sculptures and Nagara-style architecture.",

            category: "Heritage",

            image: "Image folder/Khajuraho Temples.jpeg",

            lat: 24.8318,

            lng: 79.9199,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 62. ELEPHANTA CAVES
        // ========================================

        {
            name: "Elephanta Caves",

            location: "Mumbai, Maharashtra",

            state: "Maharashtra",

            description:
                "The Elephanta Caves are ancient rock-cut cave temples located on Elephanta Island and are famous for their impressive sculptures.",

            category: "Heritage",

            image: "Image folder/Elephanta Caves.jpeg",

            lat: 18.9633,

            lng: 72.9315,

            bestTime: "November - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: false
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 40,
                    visual: 80,
                    hearing: 80,
                    cognitive: 65,
                    age: 45
                }
            }
        },


        // ========================================
        // 63. LOKTAK LAKE
        // ========================================

        {
            name: "Loktak Lake",

            location: "Moirang, Manipur",

            state: "Manipur",

            description:
                "Loktak Lake is the largest freshwater lake in Northeast India and is famous for its floating phumdis and unique natural ecosystem.",

            category: "Nature",

            image: "Image folder/LOKTAK LAKE.jpeg",

            lat: 24.5500,

            lng: 93.8000,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 60,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 70
                }
            }
        },


        // ========================================
        // 64. LIVING ROOT BRIDGES
        // ========================================

        {
            name: "Living Root Bridges",

            location: "Cherrapunji, Meghalaya",

            state: "Meghalaya",

            description:
                "The living root bridges of Meghalaya are remarkable natural structures created by guiding the roots of rubber fig trees across streams.",

            category: "Nature",

            image: "Image folder/LIVING ROOT BRIDGES.jpeg",

            lat: 25.2700,

            lng: 91.7300,

            bestTime: "October - April",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 25,
                    visual: 85,
                    hearing: 75,
                    cognitive: 60,
                    age: 30
                }
            }
        },


        // ========================================
        // 65. AIZAWL
        // ========================================

        {
            name: "Aizawl",

            location: "Aizawl, Mizoram",

            state: "Mizoram",

            description:
                "Aizawl is the capital of Mizoram, situated among green hills and known for its scenic views, local culture and traditional heritage.",

            category: "Culture",

            image: "Image folder/AIZWAL.jpeg",

            lat: 23.7271,

            lng: 92.7176,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 70,
                    visual: 75,
                    hearing: 80,
                    cognitive: 80,
                    age: 65
                }
            }
        },


        // ========================================
        // 66. HORNBill FESTIVAL
        // ========================================

        {
            name: "Hornbill Festival",

            location: "Kisama, Nagaland",

            state: "Nagaland",

            description:
                "The Hornbill Festival celebrates the rich cultural heritage of Nagaland through traditional music, dance, food, crafts and indigenous traditions.",

            category: "Culture",

            image: "Image folder/HORNBILL FESTIVAL.jpeg",

            lat: 25.6000,

            lng: 94.1000,

            bestTime: "December",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 80,
                    cognitive: 75,
                    age: 80
                }
            }
        },


        // ========================================
        // 67. CHILIKA LAKE
        // ========================================

        {
            name: "Chilika Lake",

            location: "Odisha",

            state: "Odisha",

            description:
                "Chilika Lake is a large brackish water lagoon famous for migratory birds, dolphins, fishing communities and scenic boat rides.",

            category: "Nature",

            image: "Image folder/CHILLIKA LAKE.jpeg",

            lat: 19.7000,

            lng: 85.3000,

            bestTime: "November - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 60,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 70
                }
            }
        },


        // ========================================
        // 68. JALLIANWALA BAGH
        // ========================================

        {
            name: "Jallianwala Bagh",

            location: "Amritsar, Punjab",

            state: "Punjab",

            description:
                "Jallianwala Bagh is a historic memorial in Amritsar that commemorates the victims of the 1919 massacre and serves as an important site of remembrance.",

            category: "Heritage",

            image: "Image folder/JALLIANWALA BAGH.jpeg",

            lat: 31.6200,

            lng: 74.8800,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 90,
                    visual: 90,
                    hearing: 90,
                    cognitive: 90,
                    age: 90
                }
            }
        },


        // ========================================
        // 69. CITY PALACE JAIPUR
        // ========================================

        {
            name: "City Palace Jaipur",

            location: "Jaipur, Rajasthan",

            state: "Rajasthan",

            description:
                "City Palace Jaipur is a historic royal complex featuring palaces, courtyards, museums and traditional Rajasthani and Mughal architecture.",

            category: "Heritage",

            image: "Image folder/City Palace jaipur.jpeg",

            lat: 26.9258,

            lng: 75.8237,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 80,
                    visual: 90,
                    hearing: 90,
                    cognitive: 85,
                    age: 80
                }
            }
        },


        // ========================================
        // 70. TSOMGO LAKE
        // ========================================

        {
            name: "Tsomgo Lake",

            location: "Gangtok, Sikkim",

            state: "Sikkim",

            description:
                "Tsomgo Lake is a high-altitude glacial lake surrounded by Himalayan mountains and is one of Sikkim's most popular natural attractions.",

            category: "Nature",

            image: "Image folder/TSOMGO LAKE.jpeg",

            lat: 27.3747,

            lng: 88.7610,

            bestTime: "October - May",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 35,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 40
                }
            }
        },

                // ========================================
        // 71. TIRUPATI
        // ========================================

        {
            name: "Tirumala Venkateswara Temple",
            location: "Tirupati, Andhra Pradesh",
            state: "Andhra Pradesh",
            description:
                "Tirumala Venkateswara Temple is one of India's most visited pilgrimage destinations, located in the Tirumala hills.",
            category: "Religious",
            image: "Image folder/TIRUMALA VENKATESHWAR TEMPLE.jpeg",
            lat: 13.6833,
            lng: 79.3472,
            bestTime: "September - February",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: true
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },
                scores: {
                    mobility: 90,
                    visual: 90,
                    hearing: 90,
                    cognitive: 85,
                    age: 90
                }
            }
        },


        // ========================================
        // 72. UDAYAGIRI HILLS
        // ========================================

        {
            name: "Udayagiri Caves",
            location: "Vidisha, Madhya Pradesh",
            state: "Madhya Pradesh",
            description:
                "Udayagiri Caves are ancient rock-cut caves containing important Hindu and Jain sculptures and inscriptions.",
            category: "Heritage",
            image: "Image folder/UDAYAGIRI CAVES.jpeg",
            lat: 23.5250,
            lng: 77.8110,
            bestTime: "October - March",

            accessibility: {
                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 45,
                    visual: 80,
                    hearing: 75,
                    cognitive: 65,
                    age: 50
                }
            }
        },


        // ========================================
        // 73. KANHA NATIONAL PARK
        // ========================================

        {
            name: "Kanha National Park",
            location: "Mandla, Madhya Pradesh",
            state: "Madhya Pradesh",
            description:
                "Kanha National Park is a famous wildlife reserve known for tigers, barasingha, forests and diverse wildlife.",
            category: "Nature",
            image: "Image folder/Kanha National Park.jpeg",
            lat: 22.3345,
            lng: 80.6115,
            bestTime: "October - June",

            accessibility: {
                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 50,
                    visual: 80,
                    hearing: 75,
                    cognitive: 75,
                    age: 55
                }
            }
        },


        // ========================================
        // 74. LONAVALA
        // ========================================

        {
            name: "Lonavala",
            location: "Pune, Maharashtra",
            state: "Maharashtra",
            description:
                "Lonavala is a popular hill station known for green valleys, waterfalls, lakes and scenic Western Ghats landscapes.",
            category: "Hill Station",
            image: "Image folder/LONAVALA.jpeg",
            lat: 18.7546,
            lng: 73.4062,
            bestTime: "October - February",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 70,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 70
                }
            }
        },


        // ========================================
        // 75. PANJIM
        // ========================================

        {
            name: "Panaji",
            location: "Panaji, Goa",
            state: "Goa",
            description:
                "Panaji is the capital of Goa, known for Portuguese-influenced architecture, colorful streets, churches and the Mandovi River.",
            category: "Culture",
            image: "Image folder/PANAJI.jpeg",
            lat: 15.4909,
            lng: 73.8278,
            bestTime: "November - February",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },
                scores: {
                    mobility: 85,
                    visual: 80,
                    hearing: 85,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 76. MAHABALIPURAM
        // ========================================

        // ========================================
        // 77. OOTY
        // ========================================

        {
            name: "Ooty",
            location: "Nilgiris, Tamil Nadu",
            state: "Tamil Nadu",
            description:
                "Ooty is a popular hill station known for tea gardens, cool climate, lakes and beautiful Nilgiri Mountain scenery.",
            category: "Hill Station",
            image: "Image folder/OOTY.jpeg",
            lat: 11.4102,
            lng: 76.6950,
            bestTime: "October - June",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 70,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 70
                }
            }
        },


        // ========================================
        // 78. KANYAKUMARI
        // ========================================

        {
            name: "Kanyakumari",
            location: "Kanyakumari, Tamil Nadu",
            state: "Tamil Nadu",
            description:
                "Kanyakumari is the southernmost point of mainland India and is famous for its ocean views, sunrise and sunset.",
            category: "Nature",
            image: "Image folder/KANYAKUMARI.jpeg",
            lat: 8.0883,
            lng: 77.5385,
            bestTime: "October - March",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },
                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 80,
                    cognitive: 85,
                    age: 80
                }
            }
        },


        // ========================================
        // 79. COORG
        // ========================================

        {
            name: "Coorg",
            location: "Kodagu, Karnataka",
            state: "Karnataka",
            description:
                "Coorg is a scenic hill region famous for coffee plantations, forests, waterfalls and beautiful mountain landscapes.",
            category: "Hill Station",
            image: "Image folder/COORG.jpeg",
            lat: 12.3375,
            lng: 75.8069,
            bestTime: "October - March",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 70,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 70
                }
            }
        },


        // ========================================
        // 80. VARKALA
        // ========================================

        {
            name: "Varkala Beach",
            location: "Varkala, Kerala",
            state: "Kerala",
            description:
                "Varkala is a coastal destination famous for its dramatic cliffs, Arabian Sea views, beaches and natural springs.",
            category: "Beach",
            image: "Image folder/VARKALA BEACH.jpeg",
            lat: 8.7379,
            lng: 76.7163,
            bestTime: "October - March",

            accessibility: {
                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 55,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 60
                }
            }
        },


        // ========================================
        // 81. RISHIKESH
        // ========================================

        {
            name: "Rishikesh",
            location: "Rishikesh, Uttarakhand",
            state: "Uttarakhand",
            description:
                "Rishikesh is a major spiritual and adventure destination situated beside the Ganga and surrounded by Himalayan foothills.",
            category: "Spiritual",
            image: "Image folder/RISHIKESH.jpeg",
            lat: 30.0869,
            lng: 78.2676,
            bestTime: "September - November",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 75,
                    visual: 85,
                    hearing: 85,
                    cognitive: 90,
                    age: 75
                }
            }
        },


        // ========================================
        // 82. MUSSOORIE
        // ========================================

        {
            name: "Mussoorie",
            location: "Dehradun, Uttarakhand",
            state: "Uttarakhand",
            description:
                "Mussoorie is a popular Himalayan hill station known for mountain views, colonial heritage and scenic viewpoints.",
            category: "Hill Station",
            image: "Image folder/MUSSOORIE.jpeg",
            lat: 30.4599,
            lng: 78.0664,
            bestTime: "March - June",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 70,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 70
                }
            }
        },


        // ========================================
        // 83. DARJEELING
        // ========================================

        {
            name: "Darjeeling",
            location: "Darjeeling, West Bengal",
            state: "West Bengal",
            description:
                "Darjeeling is a famous Himalayan hill station known for tea gardens, mountain views and the historic Darjeeling Himalayan Railway.",
            category: "Hill Station",
            image: "Image folder/DARJEELING.jpeg",
            lat: 27.0410,
            lng: 88.2663,
            bestTime: "March - May",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 65,
                    visual: 85,
                    hearing: 80,
                    cognitive: 85,
                    age: 65
                }
            }
        },


        // ========================================
        // 84. GANGTOK
        // ========================================

        {
            name: "Gangtok",
            location: "Gangtok, Sikkim",
            state: "Sikkim",
            description:
                "Gangtok is the capital of Sikkim and a scenic Himalayan city known for monasteries, mountain views and local culture.",
            category: "Hill Station",
            image: "Image folder/GANGTOK.jpeg",
            lat: 27.3389,
            lng: 88.6065,
            bestTime: "October - May",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 70,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 70
                }
            }
        },


        // ========================================
        // 85. TAWANG MONASTERY
        // ========================================

        {
            name: "Tawang Monastery",
            location: "Tawang, Arunachal Pradesh",
            state: "Arunachal Pradesh",
            description:
                "Tawang Monastery is one of the largest Buddhist monasteries in India and is surrounded by spectacular Himalayan landscapes.",
            category: "Religious",
            image: "Image folder/TAWANG MONASTRY.jpeg",
            lat: 27.5861,
            lng: 91.8594,
            bestTime: "March - October",

            accessibility: {
                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 40,
                    visual: 85,
                    hearing: 80,
                    cognitive: 75,
                    age: 45
                }
            }
        },


        // ========================================
        // 86. MATHERAN
        // ========================================

        {
            name: "Matheran",
            location: "Raigad, Maharashtra",
            state: "Maharashtra",
            description:
                "Matheran is a vehicle-free hill station known for forest trails, viewpoints and peaceful natural surroundings.",
            category: "Hill Station",
            image: "Image folder/Matheran.jpeg",
            lat: 18.9860,
            lng: 73.2710,
            bestTime: "October - May",

            accessibility: {
                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 35,
                    visual: 80,
                    hearing: 75,
                    cognitive: 80,
                    age: 45
                }
            }
        },


        // ========================================
        // 87. PUSHKAR
        // ========================================

        {
            name: "Pushkar",

            location: "Pushkar, Rajasthan",
            state: "Rajasthan",
            description:
                "Pushkar is a historic pilgrimage town known for Pushkar Lake, temples, ghats and the famous annual camel fair.",
            category: "Religious",
            image: "Image folder/PUSHKAR.jpeg",
            lat: 26.4897,
            lng: 74.5511,
            bestTime: "October - March",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },
                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 80
                }
            }
        },


        // ========================================
        // 88. JODHPUR
        // ========================================

        {
            name: "Mehrangarh Fort",
            location: "Jodhpur, Rajasthan",
            state: "Rajasthan",
            description:
                "Mehrangarh Fort is one of India's grandest forts, rising above Jodhpur and containing palaces, courtyards and museums.",
            category: "Heritage",
            image: "Image folder/Mehrangarh fort.jpeg",
            lat: 26.2988,
            lng: 73.0180,
            bestTime: "October - March",

            accessibility: {
                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 70,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 70
                }
            }
        },


        // ========================================
        // 89. KHAJJIAR
        // ========================================

        {
            name: "Khajjiar",
            location: "Chamba, Himachal Pradesh",
            state: "Himachal Pradesh",
            description:
                "Khajjiar is a beautiful Himalayan meadow surrounded by forests and mountains and is popularly known as the Mini Switzerland of India.",
            category: "Nature",
            image: "Image folder/KHAJJIAR.jpeg",
            lat: 32.5534,
            lng: 76.0593,
            bestTime: "March - June",

            accessibility: {
                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 55,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 60
                }
            }
        },


        // ========================================
        // 90. PANGONG LAKE
        // ========================================

        {
            name: "Pangong Lake",
            location: "Leh, Ladakh",
            state: "Ladakh",
            description:
                "Pangong Lake is a spectacular high-altitude lake famous for its changing blue colors and dramatic Himalayan surroundings.",
            category: "Nature",
            image: "Image folder/PANGONG LAKE.jpeg",
            lat: 33.7595,
            lng: 78.6670,
            bestTime: "May - September",

            accessibility: {
                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },
                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },
                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },
                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },
                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },
                scores: {
                    mobility: 30,
                    visual: 90,
                    hearing: 80,
                    cognitive: 65,
                    age: 35
                }
            }
        },

        // ========================================
// 21. ELEPHANTA CAVES
// ========================================

{
    name: "Elephanta Caves",

    location: "Mumbai, Maharashtra",

    state: "Maharashtra",

    description:
        "The Elephanta Caves are a UNESCO World Heritage Site known for ancient rock-cut temples and impressive sculptures dedicated mainly to Shiva.",

    category: "Heritage",

    image: "Image folder/Elephanta Caves.jpeg",

    lat: 18.9633,

    lng: 72.9315,

    bestTime: "November - February",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: false,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 45,
            visual: 80,
            hearing: 75,
            cognitive: 65,
            age: 55
        }
    }
},


// ========================================
// 22. AJANTA CAVES - ALTERNATIVE MAHARASHTRA SITE
// ========================================

{
    name: "Shaniwar Wada",

    location: "Pune, Maharashtra",

    state: "Maharashtra",

    description:
        "Shaniwar Wada is a historic fortification in Pune that was once the seat of the Peshwas and is an important landmark of Maratha history.",

    category: "Heritage",

    image: "Image folder/SHANIWAR WADA.jpeg",

    lat: 18.5196,

    lng: 73.8553,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 75,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 75
        }
    }
},


// ========================================
// 23. MAHABALESHWAR
// ========================================

{
    name: "Mahabaleshwar",

    location: "Mahabaleshwar, Maharashtra",

    state: "Maharashtra",

    description:
        "Mahabaleshwar is a scenic hill station in the Western Ghats famous for viewpoints, forests, valleys and pleasant weather.",

    category: "Nature",

    image: "Image folder/MAHABALESHWAR.jpeg",

    lat: 17.9307,

    lng: 73.6477,

    bestTime: "October - May",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 60,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 65
        }
    }
},


// ========================================
// 24. LONAVALA
// ========================================

{
    name: "Lonavala",

    location: "Lonavala, Maharashtra",

    state: "Maharashtra",

    description:
        "Lonavala is a popular hill station surrounded by lush green valleys, waterfalls, viewpoints and historic attractions.",

    category: "Nature",

    image: "Image folder/LONAVALA.jpeg",

    lat: 18.7546,

    lng: 73.4062,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 75,
            visual: 80,
            hearing: 80,
            cognitive: 85,
            age: 75
        }
    }
},


// ========================================
// 25. SHIRDI
// ========================================

{
    // name: "Shirdi",

    // location: "Shirdi, Maharashtra",

    // state: "Maharashtra",

    // description:
    //     "Shirdi is a major pilgrimage destination associated with Sai Baba and attracts visitors from across India.",

    // category: "Religious",

    // image: "Image folder/SHIRDI.jpeg",

    // lat: 19.7669,

    // lng: 74.4770,

    // bestTime: "October - March",

    // accessibility: {

    //     mobility: {
    //         wheelchair: true,
    //         ramp: true,
    //         accessibleToilet: true,
    //         parking: true
    //     },

    //     visual: {
    //         audioGuide: true,
    //         braille: true,
    //         tactileModel: true
    //     },

    //     hearing: {
    //         captions: true,
    //         writtenGuide: true,
    //         signLanguage: true
    //     },

    //     cognitive: {
    //         easyNavigation: true,
    //         clearSignage: true,
    //         quietSpaces: false
    //     },

    //     ageRelated: {
    //         seating: true,
    //         restArea: true,
    //         lowWalkingDistance: true
    //     },

    //     scores: {
    //         mobility: 95,
    //         visual: 90,
    //         hearing: 90,
    //         cognitive: 85,
    //         age: 95
    //     }
    // }
},


// ========================================
// 26. MATHERAN
// ========================================

{
    name: "Matheran",

    location: "Matheran, Maharashtra",

    state: "Maharashtra",

    description:
        "Matheran is a hill station known for its forested landscape, viewpoints and peaceful environment away from motor vehicles.",

    category: "Nature",

    image: "Image folder/Matheran.jpeg",

    lat: 18.9850,

    lng: 73.2711,

    bestTime: "October - May",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 50,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 55
        }
    }
},


// ========================================
// 27. GANPATIPULE
// ========================================

{
    name: "Ganpatipule",

    location: "Ratnagiri, Maharashtra",

    state: "Maharashtra",

    description:
        "Ganpatipule is a coastal destination famous for its beach, scenic Konkan landscape and revered Ganpati temple.",

    category: "Beach",

    image: "Image folder/GANPATI PULE.jpeg",

    lat: 17.1448,

    lng: 73.2665,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 65,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 65
        }
    }
},


// ========================================
// 28. TARKARLI
// ========================================

{
    name: "Tarkarli",

    location: "Sindhudurg, Maharashtra",

    state: "Maharashtra",

    description:
        "Tarkarli is a beautiful coastal destination known for its beaches, clear waters, backwaters and marine activities.",

    category: "Beach",

    image: "Image folder/TARKARLI.jpeg",

    lat: 16.0394,

    lng: 73.4903,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 60,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 65
        }
    }
},


// ========================================
// 29. STATUE OF UNITY
// ========================================

{
    name: "Statue of Unity",

    location: "Ekta Nagar, Gujarat",

    state: "Gujarat",

    description:
        "The Statue of Unity is a monumental tribute to Sardar Vallabhbhai Patel and one of India's major modern tourist attractions.",

    category: "Heritage",

    image: "Image folder/STATUE OF UNITY.jpeg",

    lat: 21.8380,

    lng: 73.7191,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: true
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 95,
            visual: 95,
            hearing: 95,
            cognitive: 90,
            age: 95
        }
    }
},


// ========================================
// 30. ADALAJ STEPWELL
// ========================================

{
    name: "Adalaj Stepwell",

    location: "Adalaj, Gujarat",

    state: "Gujarat",

    description:
        "Adalaj Stepwell is an intricately carved historic stepwell near Ahmedabad, celebrated for its architecture and craftsmanship.",

    category: "Heritage",

    image: "Image folder/ADALAJ STEPWELL.jpeg",

    lat: 23.1677,

    lng: 72.5810,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 50,
            visual: 85,
            hearing: 80,
            cognitive: 75,
            age: 55
        }
    }
},


// ========================================
// 31. SOMNATH TEMPLE
// ========================================

{
    name: "Somnath Temple",

    location: "Somnath, Gujarat",

    state: "Gujarat",

    description:
        "Somnath Temple is one of the most revered pilgrimage sites in India and is traditionally regarded as the first of the twelve Jyotirlinga shrines.",

    category: "Religious",

    image: "Image folder/SOMNATH TEMPLE.jpeg",

    lat: 20.8880,

    lng: 70.4010,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: true
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 92,
            visual: 90,
            hearing: 90,
            cognitive: 88,
            age: 92
        }
    }
},


// ========================================
// 32. DWARKADHISH TEMPLE
// ========================================

{
    name: "Dwarkadhish Temple",

    location: "Dwarka, Gujarat",

    state: "Gujarat",

    description:
        "Dwarkadhish Temple is a major Hindu pilgrimage site dedicated to Lord Krishna and is an important destination in Gujarat's spiritual tourism circuit.",

    category: "Religious",

    image: "Image folder/DWARKADHISH TEMPLE.jpeg",

    lat: 22.2376,

    lng: 68.9674,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: false
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 88,
            visual: 88,
            hearing: 85,
            cognitive: 80,
            age: 88
        }
    }
},


// ========================================
// 33. GIR NATIONAL PARK
// ========================================

{
    name: "Gir National Park",

    location: "Sasan Gir, Gujarat",

    state: "Gujarat",

    description:
        "Gir National Park is famous for the Asiatic lion and is one of India's most important wildlife destinations.",

    category: "Nature",

    image: "Image folder/GIR NATIONAL PARK.jpeg",

    lat: 21.1243,

    lng: 70.8242,

    bestTime: "December - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 55,
            visual: 80,
            hearing: 75,
            cognitive: 80,
            age: 60
        }
    }
},


// ========================================
// 34. Dholavira
// ========================================

{
    name: "Dholavira",

    location: "Kutch, Gujarat",

    state: "Gujarat",

    description:
        "Dholavira is an ancient Indus Valley Civilization archaeological site known for its sophisticated urban planning, reservoirs and structures.",

    category: "Heritage",

    image: "Image folder/Dholavira_Kutch.png",

    lat: 23.8864,

    lng: 70.2120,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: false,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 50,
            visual: 80,
            hearing: 80,
            cognitive: 70,
            age: 55
        }
    }
},


// ========================================
// 35. PAVAGADH
// ========================================

{
    name: "Pavagadh Hill",

    location: "Panchmahal, Gujarat",

    state: "Gujarat",

    description:
        "Pavagadh is a historic hill destination known for Kalika Mata Temple, scenic landscapes and its cultural significance.",

    category: "Religious",

    image: "Image folder/pavagadh hill.jpeg",

    lat: 22.4669,

    lng: 73.5314,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: false
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 65,
            visual: 80,
            hearing: 80,
            cognitive: 75,
            age: 60
        }
    }
},


// ========================================
// 36. PANAJI
// ========================================

{
    name: "Panaji",

    location: "Panaji, Goa",

    state: "Goa",

    description:
        "Panaji is the capital of Goa, known for Portuguese-influenced architecture, heritage neighbourhoods, churches and the Mandovi River.",

    category: "Heritage",

    image: "Image folder/panaji.jpg",

    lat: 15.4909,

    lng: 73.8278,

    bestTime: "November - February",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 85,
            visual: 85,
            hearing: 85,
            cognitive: 90,
            age: 85
        }
    }
},


// ========================================
// 37. BASILICA OF BOM JESUS
// ========================================

{
    name: "Basilica of Bom Jesus",

    location: "Old Goa, Goa",

    state: "Goa",

    description:
        "The Basilica of Bom Jesus is a UNESCO World Heritage Site and one of the most important examples of Baroque architecture in Goa.",

    category: "Religious",

    image: "Image folder/Basilica of Bom Jesus.jpeg",

    lat: 15.5009,

    lng: 73.9110,

    bestTime: "November - February",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 90,
            visual: 90,
            hearing: 85,
            cognitive: 85,
            age: 90
        }
    }
},


// ========================================
// 38. DUDHSAGAR WATERFALLS
// ========================================

{
    name: "Dudhsagar Waterfalls",

    location: "Goa",

    state: "Goa",

    description:
        "Dudhsagar Waterfalls is a spectacular multi-tiered waterfall surrounded by the forests of the Western Ghats.",

    category: "Nature",

    image: "Image folder/Dudhsagar Waterfalls.jpeg",

    lat: 15.3144,

    lng: 74.3144,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: false,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: false,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 40,
            visual: 80,
            hearing: 75,
            cognitive: 65,
            age: 45
        }
    }
},


// ========================================
// 39. MEHRANGARH FORT
// ========================================

{
    name: "Mehrangarh Fort",

    location: "Jodhpur, Rajasthan",

    state: "Rajasthan",

    description:
        "Mehrangarh Fort is one of Rajasthan's most impressive forts, rising above Jodhpur and containing palaces, courtyards and museums.",

    category: "Heritage",

    image: "Image folder/Mehrangarh fort.jpeg",

    lat: 26.2970,

    lng: 73.0183,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 65,
            visual: 90,
            hearing: 85,
            cognitive: 80,
            age: 65
        }
    }
},


// ========================================
// 40. CITY PALACE UDAIPUR
// ========================================

{
    name: "City Palace Udaipur",

    location: "Udaipur, Rajasthan",

    state: "Rajasthan",

    description:
        "The City Palace of Udaipur is a magnificent palace complex overlooking Lake Pichola and showcasing the architectural heritage of Mewar.",

    category: "Heritage",

    image: "Image folder/City Palace Udaipur.jpeg",

    lat: 24.5764,

    lng: 73.6835,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 80,
            visual: 90,
            hearing: 90,
            cognitive: 85,
            age: 80
        }
    }
},

// ========================================
// 41. KHAJURAHO TEMPLES
// ========================================

{
    name: "Khajuraho Temples",

    location: "Khajuraho, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "The Khajuraho Group of Monuments is a UNESCO World Heritage Site famous for its magnificent Hindu and Jain temples and intricate stone sculptures.",

    category: "Heritage",

    image: "Image folder/Khajuraho Temple.jpeg",

    lat: 24.8318,

    lng: 79.9199,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 85,
            visual: 90,
            hearing: 85,
            cognitive: 85,
            age: 85
        }
    }
},


// ========================================
// 42. ORCHHA FORT
// ========================================

{
    name: "Orchha Fort",

    location: "Orchha, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Orchha Fort is a historic complex on the Betwa River containing palaces, temples and monuments associated with the Bundela rulers.",

    category: "Heritage",

    image: "Image folder/Orchaa Fort.jpeg",

    lat: 25.3519,

    lng: 78.6400,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 60,
            visual: 85,
            hearing: 80,
            cognitive: 75,
            age: 60
        }
    }
},


// ========================================
// 43. GWALIOR FORT
// ========================================

{
    name: "Gwalior Fort",

    location: "Gwalior, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Gwalior Fort is one of India's most impressive hill forts, featuring historic palaces, temples and remarkable architecture.",

    category: "Heritage",

    image: "Image folder/Gwalior Fort.jpeg",

    lat: 26.2310,

    lng: 78.1734,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 60,
            visual: 90,
            hearing: 85,
            cognitive: 80,
            age: 65
        }
    }
},


// ========================================
// 44. JAI VILAS PALACE
// ========================================

{
    name: "Jai Vilas Palace",

    location: "Gwalior, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Jai Vilas Palace is a grand nineteenth-century palace known for its European-inspired architecture, royal interiors and museum collections.",

    category: "Heritage",

    image: "Image folder/Jai Vilas Palace.jpeg",

    lat: 26.2037,

    lng: 78.1574,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 85,
            visual: 90,
            hearing: 90,
            cognitive: 90,
            age: 85
        }
    }
},


// ========================================
// 45. MANDU
// ========================================

{
    name: "Mandu",

    location: "Mandu, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Mandu is a historic city famous for its Afghan-style architecture, ancient ruins, palaces, gateways and romantic legends.",

    category: "Heritage",

    image: "Image folder/Mandu.jpeg",

    lat: 22.3333,

    lng: 75.4000,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 65,
            visual: 85,
            hearing: 80,
            cognitive: 80,
            age: 65
        }
    }
},


// ========================================
// 46. JAHaz MAHAL
// ========================================

{
    name: "Jahaz Mahal",

    location: "Mandu, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Jahaz Mahal is an elegant palace in Mandu built between two lakes, giving it the appearance of a ship floating on water.",

    category: "Heritage",

    image: "Image folder/Jahaz Mahal.jpeg",

    lat: 22.3675,

    lng: 75.3919,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 50,
            visual: 85,
            hearing: 80,
            cognitive: 75,
            age: 55
        }
    }
},


// ========================================
// 47. UJJAIN MAHAKALESHWAR
// ========================================

{
    name: "Mahakaleshwar Temple",

    location: "Ujjain, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Mahakaleshwar Temple is one of the twelve Jyotirlinga shrines and one of the most important pilgrimage destinations in Madhya Pradesh.",

    category: "Religious",

    image: "Image folder/Mahakaleshwar Temple.jpeg",

    lat: 23.1828,

    lng: 75.7682,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: true
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: false
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 90,
            visual: 90,
            hearing: 90,
            cognitive: 80,
            age: 90
        }
    }
},


// ========================================
// 48. OMKARESHWAR
// ========================================

{
    name: "Omkareshwar Temple",

    location: "Omkareshwar, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Omkareshwar is a sacred island destination on the Narmada River and is home to one of India's twelve Jyotirlinga shrines.",

    category: "Religious",

    image: "Image folder/Omkareshwar Temple.jpeg",

    lat: 22.2414,

    lng: 76.1500,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: false
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 65,
            visual: 88,
            hearing: 85,
            cognitive: 80,
            age: 65
        }
    }
},


// ========================================
// 49. MAHESHWAR
// ========================================

{
    name: "Maheshwar",

    location: "Maheshwar, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Maheshwar is a historic town on the Narmada River known for its fort, temples, ghats and traditional handwoven Maheshwari sarees.",

    category: "Heritage",

    image: "Image folder/Maheshwar.jpeg",

    lat: 22.1750,

    lng: 75.5870,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 75,
            visual: 85,
            hearing: 85,
            cognitive: 85,
            age: 75
        }
    }
},


// ========================================
// 50. BHIMBETKA ROCK SHELTERS
// ========================================

{
    name: "Bhimbetka Rock Shelters",

    location: "Raisen, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Bhimbetka Rock Shelters are a UNESCO World Heritage Site containing prehistoric rock shelters and ancient paintings that provide evidence of early human life.",

    category: "Heritage",

    image: "Image folder/Bhimbetka Rock Shelters.jpeg",

    lat: 22.9370,

    lng: 77.6110,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: false,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 45,
            visual: 85,
            hearing: 80,
            cognitive: 70,
            age: 50
        }
    }
},


// ========================================
// 51. BHOJPUR TEMPLE
// ========================================

{
    name: "Bhojpur Temple",

    location: "Bhojpur, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Bhojpur Temple is a historic Shiva temple famous for its massive unfinished architecture and enormous Shiva lingam.",

    category: "Religious",

    image: "Image folder/Bhojpur Temple.jpeg",

    lat: 23.1017,

    lng: 77.5900,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 75,
            visual: 85,
            hearing: 80,
            cognitive: 80,
            age: 75
        }
    }
},


// ========================================
// 52. PACHMARHI
// ========================================

{
    name: "Pachmarhi",

    location: "Pachmarhi, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Pachmarhi is a scenic hill station in the Satpura range known for waterfalls, forests, caves, viewpoints and ancient temples.",

    category: "Nature",

    image: "Image folder/Pachmarhi.jpeg",

    lat: 22.4675,

    lng: 78.4346,

    bestTime: "October - May",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 60,
            visual: 85,
            hearing: 80,
            cognitive: 85,
            age: 65
        }
    }
},


// ========================================
// 53. BEE FALLS
// ========================================

{
    name: "Bee Falls",

    location: "Pachmarhi, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Bee Falls is a scenic waterfall near Pachmarhi surrounded by the natural beauty of the Satpura hills.",

    category: "Nature",

    image: "Image folder/Bee Falls.jpeg",

    lat: 22.4580,

    lng: 78.4180,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: false,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: false,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: false,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 40,
            visual: 80,
            hearing: 75,
            cognitive: 65,
            age: 45
        }
    }
},


// ========================================
// 54. BHEDAGHAT
// ========================================

{
    name: "Bhedaghat",

    location: "Jabalpur, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Bhedaghat is famous for its spectacular marble rocks along the Narmada River and is one of the most scenic destinations in central India.",

    category: "Nature",

    image: "Image folder/Bhedaghat.jpeg",

    lat: 23.1300,

    lng: 79.8000,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 70,
            visual: 90,
            hearing: 80,
            cognitive: 80,
            age: 70
        }
    }
},


// ========================================
// 55. DHUANDHAR FALLS
// ========================================

{
    name: "Dhuandhar Falls",

    location: "Bhedaghat, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Dhuandhar Falls is a powerful waterfall on the Narmada River known for the mist created as the water plunges over the rocks.",

    category: "Nature",

    image: "Image folder/Dhuandhar Falls.jpeg",

    lat: 23.1245,

    lng: 79.8020,

    bestTime: "October - February",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: true
        },

        scores: {
            mobility: 75,
            visual: 85,
            hearing: 80,
            cognitive: 80,
            age: 75
        }
    }
},


// ========================================
// 56. KANHA NATIONAL PARK
// ========================================

{
    name: "Kanha National Park",

    location: "Mandla, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Kanha National Park is one of India's renowned wildlife destinations and is known for its forests, grasslands, tigers and barasingha.",

    category: "Wildlife",

    image: "Image folder/Kanha National Park.jpeg",

    lat: 22.3345,

    lng: 80.6115,

    bestTime: "October - June",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 55,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 60
        }
    }
},


// ========================================
// 57. BANDHAVGARH NATIONAL PARK
// ========================================

{
    name: "Bandhavgarh National Park",

    location: "Umaria, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Bandhavgarh National Park is a famous wildlife destination known for its tiger population, forests and the historic Bandhavgarh Fort.",

    category: "Wildlife",

    image: "Image folder/Bandhavgarh National Park.jpg",

    lat: 23.6900,

    lng: 81.0100,

    bestTime: "October - June",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 50,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 55
        }
    }
},


// ========================================
// 58. PENCH NATIONAL PARK
// ========================================

{
    name: "Pench National Park",

    location: "Seoni, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Pench National Park is a wildlife reserve known for tigers, leopards, deer and diverse forest ecosystems.",

    category: "Wildlife",

    image: "Image folder/Pench National Park.webp",

    lat: 21.7710,

    lng: 79.3000,

    bestTime: "October - June",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 50,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 55
        }
    }
},


// ========================================
// 59. PANNA NATIONAL PARK
// ========================================

{
    name: "Panna National Park",

    location: "Panna, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Panna National Park is a wildlife destination known for its tiger reserve, forests, waterfalls and the Ken River landscape.",

    category: "Wildlife",

    image: "Image folder/Panna Natinoal Park.jpeg",

    lat: 24.7180,

    lng: 80.1810,

    bestTime: "October - June",

    accessibility: {

        mobility: {
            wheelchair: false,
            ramp: false,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: false,
            tactileModel: false
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 50,
            visual: 80,
            hearing: 80,
            cognitive: 80,
            age: 55
        }
    }
},


// ========================================
// 60. AMARKANTAK
// ========================================

{
    name: "Amarkantak",

    location: "Anuppur, Madhya Pradesh",

    state: "Madhya Pradesh",

    description:
        "Amarkantak is a major pilgrimage destination and a scenic highland where the Narmada River originates, surrounded by forests and temples.",

    category: "Religious",

    image: "Image folder/Amarkantak.png",

    lat: 22.6749,

    lng: 81.7520,

    bestTime: "October - March",

    accessibility: {

        mobility: {
            wheelchair: true,
            ramp: true,
            accessibleToilet: true,
            parking: true
        },

        visual: {
            audioGuide: true,
            braille: true,
            tactileModel: true
        },

        hearing: {
            captions: true,
            writtenGuide: true,
            signLanguage: false
        },

        cognitive: {
            easyNavigation: true,
            clearSignage: true,
            quietSpaces: true
        },

        ageRelated: {
            seating: true,
            restArea: true,
            lowWalkingDistance: false
        },

        scores: {
            mobility: 75,
            visual: 85,
            hearing: 85,
            cognitive: 85,
            age: 70
        }
    }
},
        // ========================================
        // 21. CITY PALACE - UDAIPUR
        // ========================================

        {
            name: "City Palace Udaipur",
            location: "Udaipur, Rajasthan",
            state: "Rajasthan",

            description:
                "City Palace is a magnificent palace complex overlooking Lake Pichola and is one of the major architectural attractions of Udaipur.",

            category: "Heritage",

            image: "Image folder/City Palace Udaipur.jpeg",

            lat: 24.5764,
            lng: 73.6835,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 85,
                    cognitive: 80,
                    age: 80
                }
            }
        },


        // ========================================
        // 22. LAKE PICHOLA
        // ========================================

        {
            name: "Lake Pichola",
            location: "Udaipur, Rajasthan",
            state: "Rajasthan",

            description:
                "Lake Pichola is a historic artificial freshwater lake surrounded by palaces, temples and hills.",

            category: "Nature",

            image: "Image folder/Lake Pichola.jpeg",

            lat: 24.5726,
            lng: 73.6770,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 75,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 80
                }
            }
        },


        // ========================================
        // 23. MEHRANGARH FORT
        // ========================================

        {
            name: "Mehrangarh Fort",
            location: "Jodhpur, Rajasthan",
            state: "Rajasthan",

            description:
                "Mehrangarh Fort is one of India's most impressive hill forts, rising above the historic Blue City of Jodhpur.",

            category: "Heritage",

            image: "Image folder/mehrangarh fort.jpg",

            lat: 26.2987,
            lng: 73.0188,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 65,
                    visual: 90,
                    hearing: 85,
                    cognitive: 70,
                    age: 65
                }
            }
        },


        // ========================================
        // 24. JANTAR MANTAR JAIPUR
        // ========================================

        {
            name: "Jantar Mantar Jaipur",
            location: "Jaipur, Rajasthan",
            state: "Rajasthan",

            description:
                "Jantar Mantar Jaipur is a historic astronomical observatory containing remarkable stone instruments built to study celestial movements.",

            category: "Science & Heritage",

            image: "Image folder/jantar mantar jaipur.jpeg",

            lat: 26.9247,
            lng: 75.8246,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 25. JAL MAHAL
        // ========================================

        {
            name: "Jal Mahal",
            location: "Jaipur, Rajasthan",
            state: "Rajasthan",

            description:
                "Jal Mahal is a beautiful palace located in the middle of Man Sagar Lake and is one of Jaipur's most recognizable landmarks.",

            category: "Heritage",

            image: "Image folder/Jal Mahal.jpeg",

            lat: 26.9536,
            lng: 75.8467,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 26. JODHPUR BLUE CITY
        // ========================================

        {
            name: "Blue City Jodhpur",
            location: "Jodhpur, Rajasthan",
            state: "Rajasthan",

            description:
                "The historic blue-painted neighbourhoods around Mehrangarh Fort give Jodhpur its famous Blue City identity.",

            category: "Culture",

            image: "Image folder/Blue City Jhodhpur.jpeg",

            lat: 26.2945,
            lng: 73.0243,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: false
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: false,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: false,
                    restArea: false,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 75,
                    hearing: 75,
                    cognitive: 60,
                    age: 50
                }
            }
        },


        // ========================================
        // 27. JUNAGARH FORT
        // ========================================

        {
            name: "Junagarh Fort",
            location: "Bikaner, Rajasthan",
            state: "Rajasthan",

            description:
                "Junagarh Fort is a historic fort complex in Bikaner known for its palaces, courtyards and richly decorated interiors.",

            category: "Heritage",

            image: "Image folder/Junagarh Fort.jpeg",

            lat: 28.0191,
            lng: 73.3170,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 85,
                    cognitive: 80,
                    age: 75
                }
            }
        },


        // ========================================
        // 28. RANTHAMBORE NATIONAL PARK
        // ========================================

        {
            name: "Ranthambore National Park",
            location: "Sawai Madhopur, Rajasthan",
            state: "Rajasthan",

            description:
                "Ranthambore National Park is famous for its wildlife, forests and historic Ranthambore Fort.",

            category: "Wildlife",

            image: "Image folder/Ranthambore National Park.jpg",

            lat: 26.0173,
            lng: 76.5026,

            bestTime: "October - April",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 55,
                    visual: 80,
                    hearing: 75,
                    cognitive: 80,
                    age: 60
                }
            }
        },


        // ========================================
        // 29. RANTHAMBORE FORT
        // ========================================

        {
            name: "Ranthambore Fort",
            location: "Sawai Madhopur, Rajasthan",
            state: "Rajasthan",

            description:
                "Ranthambore Fort is a historic hill fort surrounded by the landscape of Ranthambore National Park.",

            category: "Heritage",

            image: "Image folder/Ranthambore Fort.jpeg",

            lat: 26.0180,
            lng: 76.4635,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 80,
                    hearing: 75,
                    cognitive: 65,
                    age: 50
                }
            }
        },


        // ========================================
        // 30. CHITTORGARH FORT
        // ========================================

        {
            name: "Chittorgarh Fort",
            location: "Chittorgarh, Rajasthan",
            state: "Rajasthan",

            description:
                "Chittorgarh Fort is one of India's largest historic fort complexes and represents the heritage of Mewar.",

            category: "Heritage",

            image: "Image folder/Chittorgarh Fort.webp",

            lat: 24.8887,
            lng: 74.6451,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 85,
                    hearing: 80,
                    cognitive: 65,
                    age: 55
                }
            }
        },


        // ========================================
        // 31. DILWARA TEMPLES
        // ========================================

        {
            name: "Dilwara Temples",
            location: "Mount Abu, Rajasthan",
            state: "Rajasthan",

            description:
                "The Dilwara Temples are renowned Jain temples famous for their intricate marble carvings and detailed architecture.",

            category: "Religious",

            image: "Image folder/Dilwara Temple.jpg",

            lat: 24.6087,
            lng: 72.7086,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 32. NAKKI LAKE
        // ========================================

        {
            name: "Nakki Lake",
            location: "Mount Abu, Rajasthan",
            state: "Rajasthan",

            description:
                "Nakki Lake is a scenic mountain lake surrounded by hills and is one of Mount Abu's popular attractions.",

            category: "Nature",

            image: "Image folder/Nakki Lake.webp",

            lat: 24.5926,
            lng: 72.7156,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 33. SAM SAND DUNES
        // ========================================

        {
            name: "Sam Sand Dunes",
            location: "Jaisalmer, Rajasthan",
            state: "Rajasthan",

            description:
                "Sam Sand Dunes offer a spectacular Thar Desert landscape and are known for desert camps, sunsets and cultural experiences.",

            category: "Nature & Culture",

            image: "Image folder/Sam Sand Dunes.webp",

            lat: 26.8747,
            lng: 70.5316,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 80,
                    hearing: 75,
                    cognitive: 75,
                    age: 55
                }
            }
        },


        // ========================================
        // 34. BUNDI PALACE
        // ========================================

        {
            name: "Bundi Palace",
            location: "Bundi, Rajasthan",
            state: "Rajasthan",

            description:
                "Bundi Palace is a historic palace famous for its Rajput architecture, murals and traditional artwork.",

            category: "Heritage",

            image: "Image folder/Bundi Palace.webp",

            lat: 25.4380,
            lng: 75.6380,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 85,
                    hearing: 80,
                    cognitive: 70,
                    age: 55
                }
            }
        },


        // ========================================
        // 35. KUMBHALGARH FORT
        // ========================================

        {
            name: "Kumbhalgarh Fort",
            location: "Rajsamand, Rajasthan",
            state: "Rajasthan",

            description:
                "Kumbhalgarh Fort is a massive historic fort in the Aravalli hills, famous for its extensive defensive walls and Rajput heritage.",

            category: "Heritage",

            image: "Image folder/kumbhalgarh fort.jpg",

            lat: 27.1478,
            lng: 73.5861,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 85,
                    hearing: 80,
                    cognitive: 65,
                    age: 50
                }
            }
        },


        // ========================================
        // 36. KURUKSHETRA
        // ========================================

        {
            name: "Kurukshetra",
            location: "Kurukshetra, Haryana",
            state: "Haryana",

            description:
                "Kurukshetra is a historically and religiously important destination associated with the Mahabharata and the Bhagavad Gita.",

            category: "Religious & Heritage",

            image: "Image folder/Kurukshetra.jpg",

            lat: 29.9695,
            lng: 76.8783,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 90,
                    visual: 90,
                    hearing: 85,
                    cognitive: 90,
                    age: 90
                }
            }
        },


        // ========================================
        // 37. BRAHMA SAROVAR
        // ========================================

        {
            name: "Brahma Sarovar",
            location: "Kurukshetra, Haryana",
            state: "Haryana",

            description:
                "Brahma Sarovar is a large sacred water tank and an important pilgrimage destination in Kurukshetra.",

            category: "Religious",

            image: "Image folder/Brahma Sarovar.jpeg",

            lat: 29.9668,
            lng: 76.8389,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 80,
                    hearing: 80,
                    cognitive: 85,
                    age: 90
                }
            }
        },


        // ========================================
        // 38. JYOTISAR
        // ========================================

        {
            name: "Jyotisar",
            location: "Kurukshetra, Haryana",
            state: "Haryana",

            description:
                "Jyotisar is a sacred site traditionally associated with Krishna's teachings to Arjuna in the Bhagavad Gita.",

            category: "Religious & Heritage",

            image: "Image folder/Jyotisar.jpg",

            lat: 29.9683,
            lng: 76.8214,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 85,
                    hearing: 85,
                    cognitive: 90,
                    age: 90
                }
            }
        },


        // ========================================
        // 39. MORNI HILLS
        // ========================================

        {
            name: "Morni Hills",
            location: "Panchkula, Haryana",
            state: "Haryana",

            description:
                "Morni Hills is a scenic destination in the Shivalik range known for forests, lakes, trekking and birdwatching.",

            category: "Nature",

            image: "Image folder/Morni Hills.jpg",

            lat: 30.6833,
            lng: 77.0833,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 55,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 65
                }
            }
        },


        // ========================================
        // 40. SURAJKUND
        // ========================================

        {
            name: "Surajkund",
            location: "Faridabad, Haryana",
            state: "Haryana",

            description:
                "Surajkund is an ancient masonry reservoir dating to the pre-Islamic period and is an important heritage site near Delhi.",

            category: "Heritage",

            image: "Image folder/Surajkund.webp",

            lat: 28.4595,
            lng: 77.2631,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 85,
                    hearing: 80,
                    cognitive: 85,
                    age: 90
                }
            }
        },
                // ========================================
        // 21. TIRUMALA TIRUPATI
        // ========================================

        {
            name: "Tirumala Tirupati",
            location: "Tirupati, Andhra Pradesh",
            state: "Andhra Pradesh",

            description:
                "Tirumala Tirupati is one of India's most visited pilgrimage destinations, famous for the Sri Venkateswara Temple located on the Tirumala hills.",

            category: "Religious",

            image: "Image folder/TIRUMALA VENKATESHWAR TEMPLE.jpeg",

            lat: 13.6833,
            lng: 79.3470,

            bestTime: "September - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 85,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 85
                }
            }
        },


        // ========================================
        // 22. ARMAKONDA / ARKU VALLEY
        // ========================================

        {
            name: "Araku Valley",
            location: "Araku, Andhra Pradesh",
            state: "Andhra Pradesh",

            description:
                "Araku Valley is a scenic hill destination known for its coffee plantations, tribal culture, waterfalls and lush green landscapes.",

            category: "Nature",

            image: "Image folder/ARAKU VALLEY.jpeg",

            lat: 18.3273,
            lng: 82.8760,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 60,
                    visual: 85,
                    hearing: 80,
                    cognitive: 75,
                    age: 65
                }
            }
        },


        // ========================================
        // 23. BORRA CAVES
        // ========================================

        {
            name: "Borra Caves",
            location: "Visakhapatnam, Andhra Pradesh",
            state: "Andhra Pradesh",

            description:
                "Borra Caves are spectacular limestone caves in the Eastern Ghats featuring unusual rock formations and underground chambers.",

            category: "Nature",

            image: "Image folder/BORRA CAVES.jpeg",

            lat: 18.2800,
            lng: 83.0280,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 75,
                    hearing: 75,
                    cognitive: 65,
                    age: 50
                }
            }
        },


        // ========================================
        // 24. LEPAKSHI TEMPLE
        // ========================================

        {
            name: "Lepakshi Temple",
            location: "Lepakshi, Andhra Pradesh",
            state: "Andhra Pradesh",

            description:
                "Lepakshi is famous for the Veerabhadra Temple, remarkable stone carvings, murals and its large monolithic Nandi sculpture.",

            category: "Heritage",

            image: "Image folder/LEPAKSHI TEMPLE.jpeg",

            lat: 14.1238,
            lng: 77.6070,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 65,
                    visual: 85,
                    hearing: 80,
                    cognitive: 75,
                    age: 65
                }
            }
        },


        // ========================================
        // 25. VISAKHAPATNAM BEACH
        // ========================================

        {
            name: "Ramakrishna Beach",
            location: "Visakhapatnam, Andhra Pradesh",
            state: "Andhra Pradesh",

            description:
                "Ramakrishna Beach is a popular coastal destination in Visakhapatnam known for its long shoreline, sea views and nearby attractions.",

            category: "Beach",

            image: "Image folder/RAMAKRISHNA BEACH.jpeg",

            lat: 17.7148,
            lng: 83.3230,

            bestTime: "October - March",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 80,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 26. GOLCONDA FORT
        // ========================================

        {
            name: "Golconda Fort",
            location: "Hyderabad, Telangana",
            state: "Telangana",

            description:
                "Golconda Fort is a historic fortress known for its impressive architecture, massive gateways, acoustic system and history of the Qutb Shahi dynasty.",

            category: "Heritage",

            image: "Image folder/GOLCONDA FORTT.jpeg",

            lat: 17.3833,
            lng: 78.4011,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 55,
                    visual: 80,
                    hearing: 80,
                    cognitive: 70,
                    age: 60
                }
            }
        },


        // ========================================
        // 27. CHOWMAHALLA PALACE
        // ========================================

        {
            name: "Chowmahalla Palace",
            location: "Hyderabad, Telangana",
            state: "Telangana",

            description:
                "Chowmahalla Palace is a magnificent royal complex that served as the residence of the Nizams of Hyderabad.",

            category: "Heritage",

            image: "Image folder/CHOWMAHALLA PALACE.jpeg",

            lat: 17.3578,
            lng: 78.4717,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 90,
                    visual: 90,
                    hearing: 85,
                    cognitive: 85,
                    age: 90
                }
            }
        },


        // ========================================
        // 28. RAMOJI FILM CITY
        // ========================================

        {
            name: "Ramoji Film City",
            location: "Hyderabad, Telangana",
            state: "Telangana",

            description:
                "Ramoji Film City is a large entertainment and film-production complex offering themed attractions, gardens, studios and guided tours.",

            category: "Entertainment",

            image: "Image folder/RAMOJI FILM CITY.jpeg",

            lat: 17.2543,
            lng: 78.6808,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 85,
                    visual: 85,
                    hearing: 85,
                    cognitive: 90,
                    age: 80
                }
            }
        },


        // ========================================
        // 29. HUSSAIN SAGAR LAKE
        // ========================================

        {
            name: "Hussain Sagar Lake",
            location: "Hyderabad, Telangana",
            state: "Telangana",

            description:
                "Hussain Sagar is a historic lake in Hyderabad famous for its large Buddha statue and scenic waterfront.",

            category: "Nature",

            image: "Image folder/hussain sagar.jpg",

            lat: 17.4239,
            lng: 78.4738,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 85,
                    hearing: 80,
                    cognitive: 85,
                    age: 90
                }
            }
        },


        // ========================================
        // 30. WARANGAL FORT
        // ========================================

        {
            name: "Warangal Fort",
            location: "Warangal, Telangana",
            state: "Telangana",

            description:
                "Warangal Fort is a historic monument associated with the Kakatiya dynasty and is known for its impressive stone gateways and sculptures.",

            category: "Heritage",

            image: "Image folder/warangal fort.jpg",

            lat: 17.9689,
            lng: 79.5941,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 60,
                    visual: 80,
                    hearing: 80,
                    cognitive: 75,
                    age: 65
                }
            }
        },


        // ========================================
        // 31. HAMPI
        // ========================================

        {
            name: "Hampi",
            location: "Hampi, Karnataka",
            state: "Karnataka",

            description:
                "Hampi is a UNESCO World Heritage landscape filled with ancient temples, monuments, ruins and dramatic boulder-covered scenery.",

            category: "Heritage",

            image: "Image folder/Hampi.jpeg",

            lat: 15.3350,
            lng: 76.4600,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 55,
                    visual: 85,
                    hearing: 80,
                    cognitive: 70,
                    age: 60
                }
            }
        },


        // ========================================
        // 32. BADAMI CAVES
        // ========================================

        {
            name: "Badami Caves",
            location: "Badami, Karnataka",
            state: "Karnataka",

            description:
                "Badami Caves are ancient rock-cut cave temples famous for their sculptures and historic Chalukyan architecture.",

            category: "Heritage",

            image: "Image folder/badami caves.jpg",

            lat: 15.9486,
            lng: 75.3000,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 80,
                    hearing: 80,
                    cognitive: 65,
                    age: 50
                }
            }
        },


        // ========================================
        // 33. PATTADAKAL
        // ========================================

        {
            name: "Pattadakal",
            location: "Pattadakal, Karnataka",
            state: "Karnataka",

            description:
                "Pattadakal is a UNESCO World Heritage Site known for a remarkable collection of early medieval Hindu and Jain temples.",

            category: "Heritage",

            image: "Image folder/pattadakal.jpg",

            lat: 15.9486,
            lng: 75.8160,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 80,
                    cognitive: 80,
                    age: 80
                }
            }
        },


        // ========================================
        // 34. BIJAPUR GOL GUMBAZ
        // ========================================

        {
            name: "Gol Gumbaz",
            location: "Vijayapura, Karnataka",
            state: "Karnataka",

            description:
                "Gol Gumbaz is a magnificent 17th-century mausoleum famous for its enormous dome and remarkable whispering gallery.",

            category: "Heritage",

            image: "Image folder/Golghar.jpeg",

            lat: 16.8302,
            lng: 75.7100,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 85,
                    hearing: 85,
                    cognitive: 80,
                    age: 80
                }
            }
        },


        // ========================================
        // 35. JOG FALLS
        // ========================================

        {
            name: "Jog Falls",
            location: "Shivamogga, Karnataka",
            state: "Karnataka",

            description:
                "Jog Falls is one of India's famous waterfalls, where the Sharavathi River drops dramatically through the Western Ghats.",

            category: "Nature",

            image: "Image folder/jog falls.jpg",

            lat: 14.2294,
            lng: 74.8110,

            bestTime: "July - October",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 65,
                    visual: 90,
                    hearing: 80,
                    cognitive: 80,
                    age: 65
                }
            }
        },


        // ========================================
        // 36. BHUBANESWAR LINGARAJ TEMPLE
        // ========================================

        {
            name: "Lingaraj Temple",
            location: "Bhubaneswar, Odisha",
            state: "Odisha",

            description:
                "Lingaraj Temple is one of the most important historic temples in Bhubaneswar and a major example of Kalinga architecture.",

            category: "Religious",

            image: "Image folder/lingaraj temple.jpeg",

            lat: 20.2380,
            lng: 85.8339,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 55,
                    visual: 85,
                    hearing: 80,
                    cognitive: 75,
                    age: 60
                }
            }
        },


        // ========================================
        // 37. UDAYAGIRI AND KHANDAGIRI CAVES
        // ========================================

        {
            name: "Udayagiri and Khandagiri Caves",
            location: "Bhubaneswar, Odisha",
            state: "Odisha",

            description:
                "Udayagiri and Khandagiri Caves are ancient rock-cut caves associated with Jain history and Odisha's early architectural heritage.",

            category: "Heritage",

            image: "Image folder/udaygiri and khandagiri caves.jpeg",

            lat: 20.2617,
            lng: 85.7868,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 80,
                    hearing: 80,
                    cognitive: 65,
                    age: 50
                }
            }
        },


        // ========================================
        // 38. CHILIKA LAKE
        // ========================================

        {
            name: "Chilika Lake",
            location: "Odisha",
            state: "Odisha",

            description:
                "Chilika Lake is a vast coastal lagoon famous for migratory birds, dolphins, fishing communities and beautiful wetland scenery.",

            category: "Nature",

            image: "Image folder/chilika lake.jpg",

            lat: 19.7000,
            lng: 85.3000,

            bestTime: "November - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 75,
                    visual: 90,
                    hearing: 80,
                    cognitive: 85,
                    age: 80
                }
            }
        },


        // ========================================
        // 39. BARABATI FORT
        // ========================================

        {
            name: "Barabati Fort",
            location: "Cuttack, Odisha",
            state: "Odisha",

            description:
                "Barabati Fort is a historic fort in Cuttack associated with the medieval history of Odisha and the Ganga dynasty.",

            category: "Heritage",

            image: "Image folder/barabati fort.jpg",

            lat: 20.4810,
            lng: 85.8680,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 80,
                    hearing: 80,
                    cognitive: 80,
                    age: 80
                }
            }
        },


        // ========================================
        // 40. NANDANKANAN ZOOLOGICAL PARK
        // ========================================

        {
            name: "Nandankanan Zoological Park",
            location: "Bhubaneswar, Odisha",
            state: "Odisha",

            description:
                "Nandankanan Zoological Park is a major wildlife destination known for its zoological collections, botanical surroundings and conservation programs.",

            category: "Wildlife",

            image: "Image folder/nandankanan zoo.jpg",

            lat: 20.3974,
            lng: 85.8062,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 85,
                    visual: 85,
                    hearing: 80,
                    cognitive: 90,
                    age: 80
                }
            }
        },

                // ========================================
        // 21. SHANIWAR WADA
        // ========================================

        {
            name: "Shaniwar Wada",

            location: "Pune, Maharashtra",

            state: "Maharashtra",

            description:
                "Shaniwar Wada is a historic fortification and former residence of the Peshwas in Pune, known for its Maratha-era architecture and history.",

            category: "Heritage",

            image: "Image folder/SHANIWAR WADA.jpeg",

            lat: 18.5196,

            lng: 73.8553,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 80,
                    hearing: 85,
                    cognitive: 80,
                    age: 85
                }
            }
        },


        // ========================================
        // 22. AGA KHAN PALACE
        // ========================================

        {
            name: "Aga Khan Palace",

            location: "Pune, Maharashtra",

            state: "Maharashtra",

            description:
                "Aga Khan Palace is an important historical landmark in Pune associated with India's freedom movement and Mahatma Gandhi.",

            category: "Heritage",

            image: "Image folder/aga khan palace.jpg",

            lat: 18.5520,

            lng: 73.9016,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 92,
                    visual: 90,
                    hearing: 88,
                    cognitive: 90,
                    age: 92
                }
            }
        },


        // ========================================
        // 23. SINHAGAD FORT
        // ========================================

        {
            name: "Sinhagad Fort",

            location: "Pune, Maharashtra",

            state: "Maharashtra",

            description:
                "Sinhagad Fort is a historic hill fort near Pune famous for its Maratha history and scenic Sahyadri landscape.",

            category: "Heritage",

            image: "Image folder/Sitabuldi Fort.jpeg",

            lat: 18.3663,

            lng: 73.7559,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 75,
                    hearing: 75,
                    cognitive: 65,
                    age: 55
                }
            }
        },


        // ========================================
        // 24. KHADAKWASLA DAM
        // ========================================

        {
            name: "Khadakwasla Dam",

            location: "Pune, Maharashtra",

            state: "Maharashtra",

            description:
                "Khadakwasla Dam is a popular scenic destination near Pune situated on the Mutha River and surrounded by green landscapes.",

            category: "Nature",

            image: "Image folder/khadakwasla dam.jpg",

            lat: 18.4396,

            lng: 73.7641,

            bestTime: "July - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 70,
                    visual: 65,
                    hearing: 65,
                    cognitive: 80,
                    age: 75
                }
            }
        },


        // ========================================
        // 25. DAGDUSHETH GANPATI TEMPLE
        // ========================================

        {
            name: "Dagdusheth Ganpati Temple",

            location: "Pune, Maharashtra",

            state: "Maharashtra",

            description:
                "Dagdusheth Ganpati Temple is one of Pune's most famous religious landmarks and is dedicated to Lord Ganesha.",

            category: "Religious",

            image: "Image folder/dagdusheth ganpati temple.jpg",

            lat: 18.5165,

            lng: 73.8562,

            bestTime: "August - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: false
                },

                visual: {
                    audioGuide: false,
                    braille: true,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 80,
                    visual: 75,
                    hearing: 70,
                    cognitive: 75,
                    age: 80
                }
            }
        },


        // ========================================
        // 26. PATALESHWAR CAVE TEMPLE
        // ========================================

        {
            name: "Pataleshwar Cave Temple",

            location: "Pune, Maharashtra",

            state: "Maharashtra",

            description:
                "Pataleshwar Cave Temple is an ancient rock-cut temple in central Pune dedicated to Lord Shiva.",

            category: "Religious",

            image: "Image folder/pataleshwar cave temple.jpg",

            lat: 18.5286,

            lng: 73.8497,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 75,
                    visual: 80,
                    hearing: 70,
                    cognitive: 80,
                    age: 75
                }
            }
        },


        // ========================================
        // 27. LAL MAHAL
        // ========================================

        {
            name: "Lal Mahal",

            location: "Pune, Maharashtra",

            state: "Maharashtra",

            description:
                "Lal Mahal is a historic landmark in Pune associated with Chhatrapati Shivaji Maharaj and the early history of the Marathas.",

            category: "Heritage",

            image: "Image folder/Lal Mahal.jpeg",

            lat: 18.5184,

            lng: 73.8550,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 82,
                    visual: 80,
                    hearing: 82,
                    cognitive: 85,
                    age: 85
                }
            }
        },


        // ========================================
        // 28. SHIVNERI FORT
        // ========================================

        {
            name: "Shivneri Fort",

            location: "Junnar, Maharashtra",

            state: "Maharashtra",

            description:
                "Shivneri Fort is a historic hill fort near Junnar and is traditionally recognized as the birthplace of Chhatrapati Shivaji Maharaj.",

            category: "Heritage",

            image: "Image folder/Shivneri Fort.jpeg",

            lat: 19.1990,

            lng: 73.8553,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 45,
                    visual: 80,
                    hearing: 80,
                    cognitive: 65,
                    age: 50
                }
            }
        },


        // ========================================
        // 29. BHIMASHANKAR TEMPLE
        // ========================================

        {
            name: "Bhimashankar Temple",

            location: "Pune, Maharashtra",

            state: "Maharashtra",

            description:
                "Bhimashankar is an important pilgrimage destination in the Sahyadri hills and one of the twelve Jyotirlinga temples.",

            category: "Religious",

            image: "Image folder/Bhimashankar Temple.jpeg",

            lat: 19.0728,

            lng: 73.5350,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 60,
                    visual: 75,
                    hearing: 70,
                    cognitive: 80,
                    age: 60
                }
            }
        },


        // ========================================
        // 30. LONAVALA
        // ========================================

        {
            name: "Lonavala",

            location: "Lonavala, Maharashtra",

            state: "Maharashtra",

            description:
                "Lonavala is a popular hill station in the Sahyadri mountains known for its valleys, waterfalls, viewpoints and pleasant scenery.",

            category: "Nature",

            image: "Image folder/LONAVALA.jpeg",

            lat: 18.7546,

            lng: 73.4062,

            bestTime: "July - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 72,
                    visual: 70,
                    hearing: 68,
                    cognitive: 82,
                    age: 75
                }
            }
        },


        // ========================================
        // 31. KHANDALA
        // ========================================

        {
            name: "Khandala",

            location: "Khandala, Maharashtra",

            state: "Maharashtra",

            description:
                "Khandala is a scenic hill station near Lonavala known for green valleys, viewpoints and the Sahyadri landscape.",

            category: "Nature",

            image: "Image folder/Khandala.jpeg",

            lat: 18.7580,

            lng: 73.3770,

            bestTime: "July - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 70,
                    visual: 68,
                    hearing: 65,
                    cognitive: 80,
                    age: 72
                }
            }
        },


        // ========================================
        // 32. KARLA CAVES
        // ========================================

        {
            name: "Karla Caves",

            location: "Lonavala, Maharashtra",

            state: "Maharashtra",

            description:
                "Karla Caves are ancient Buddhist rock-cut caves near Lonavala, famous for their historic architecture and large chaitya hall.",

            category: "Heritage",

            image: "Image folder/karla caves.jpg",

            lat: 18.7826,

            lng: 73.4721,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 40,
                    visual: 80,
                    hearing: 80,
                    cognitive: 65,
                    age: 45
                }
            }
        },


        // ========================================
        // 33. BHAJA CAVES
        // ========================================

        {
            name: "Bhaja Caves",

            location: "Lonavala, Maharashtra",

            state: "Maharashtra",

            description:
                "Bhaja Caves are ancient Buddhist rock-cut caves located near Lonavala and are known for their historic stupas and cave architecture.",

            category: "Heritage",

            image: "Image folder/Bhaja Caves.jpeg",

            lat: 18.7176,

            lng: 73.4787,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 40,
                    visual: 78,
                    hearing: 78,
                    cognitive: 65,
                    age: 45
                }
            }
        },


        // ========================================
        // 34. MAHABALESHWAR
        // ========================================

        {
            name: "Mahabaleshwar",

            location: "Mahabaleshwar, Maharashtra",

            state: "Maharashtra",

            description:
                "Mahabaleshwar is a famous hill station in the Western Ghats known for valleys, viewpoints, waterfalls, forests and strawberry farms.",

            category: "Nature",

            image: "Image folder/MAHABALESHWAR.jpeg",

            lat: 17.9307,

            lng: 73.6477,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 75,
                    visual: 72,
                    hearing: 68,
                    cognitive: 82,
                    age: 78
                }
            }
        },


        // ========================================
        // 35. PANCHGANI
        // ========================================

        {
            name: "Panchgani",

            location: "Panchgani, Maharashtra",

            state: "Maharashtra",

            description:
                "Panchgani is a scenic hill station surrounded by five hills and is known for viewpoints, valleys and strawberry farms.",

            category: "Nature",

            image: "Image folder/Panchgani.jpeg",

            lat: 17.9244,

            lng: 73.8008,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 76,
                    visual: 72,
                    hearing: 68,
                    cognitive: 82,
                    age: 78
                }
            }
        },


        // ========================================
        // 36. MATHERAN
        // ========================================

        {
            name: "Matheran",

            location: "Matheran, Maharashtra",

            state: "Maharashtra",

            description:
                "Matheran is a hill station known for its viewpoints, forested landscape and vehicle-free environment.",

            category: "Nature",

            image: "Image folder/Matheran.jpeg",

            lat: 18.9860,

            lng: 73.2716,

            bestTime: "October - May",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 55,
                    visual: 70,
                    hearing: 65,
                    cognitive: 82,
                    age: 58
                }
            }
        },


        // ========================================
        // 37. KAAS PLATEAU
        // ========================================

        {
            name: "Kaas Plateau",

            location: "Satara, Maharashtra",

            state: "Maharashtra",

            description:
                "Kaas Plateau is a natural heritage landscape in the Western Ghats famous for seasonal wildflowers and biodiversity.",

            category: "Nature",

            image: "Image folder/Kaas Plateau.jpeg",

            lat: 17.7183,

            lng: 73.8227,

            bestTime: "August - October",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 85,
                    hearing: 65,
                    cognitive: 80,
                    age: 55
                }
            }
        },


        // ========================================
        // 38. TRIMBAKESHWAR TEMPLE
        // ========================================

        {
            name: "Trimbakeshwar Temple",

            location: "Trimbakeshwar, Maharashtra",

            state: "Maharashtra",

            description:
                "Trimbakeshwar Temple is an important pilgrimage site near Nashik and one of the twelve Jyotirlinga temples.",

            category: "Religious",

            image: "Image folder/Trimbakeshwar Temple.jpeg",

            lat: 19.9322,

            lng: 73.5304,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 78,
                    visual: 75,
                    hearing: 70,
                    cognitive: 78,
                    age: 80
                }
            }
        },


        // ========================================
        // 39. SHIRDI SAI BABA TEMPLE
        // ========================================

        {
            // name: "Shirdi Sai Baba Temple",

            // location: "Shirdi, Maharashtra",

            // state: "Maharashtra",

            // description:
            //     "Shirdi is a major pilgrimage destination associated with Sai Baba and attracts visitors from across India and around the world.",

            // category: "Religious",

            // image: "Image folder/SHIRDI.jpeg",

            // lat: 19.7668,

            // lng: 74.4775,

            // bestTime: "October - February",

            // accessibility: {

            //     mobility: {
            //         wheelchair: true,
            //         ramp: true,
            //         accessibleToilet: true,
            //         parking: true
            //     },

            //     visual: {
            //         audioGuide: true,
            //         braille: true,
            //         tactileModel: true
            //     },

            //     hearing: {
            //         captions: true,
            //         writtenGuide: true,
            //         signLanguage: true
            //     },

            //     cognitive: {
            //         easyNavigation: true,
            //         clearSignage: true,
            //         quietSpaces: true
            //     },

            //     ageRelated: {
            //         seating: true,
            //         restArea: true,
            //         lowWalkingDistance: true
            //     },

            //     scores: {
            //         mobility: 95,
            //         visual: 92,
            //         hearing: 90,
            //         cognitive: 92,
            //         age: 95
            //     }
            // }
        },


        // ========================================
        // 40. MAHALAKSHMI TEMPLE KOLHAPUR
        // ========================================

        {
            name: "Mahalakshmi Temple Kolhapur",

            location: "Kolhapur, Maharashtra",

            state: "Maharashtra",

            description:
                "Mahalakshmi Temple is one of Kolhapur's most important religious and architectural landmarks and a major pilgrimage destination.",

            category: "Religious",

            image: "Image folder/Mahalakshmi Temple Kolhapur.jpeg",

            lat: 16.7047,

            lng: 74.2433,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 82,
                    hearing: 82,
                    cognitive: 80,
                    age: 88
                }
            }
        },
                // ========================================
        // 21. DEEKSHA BHOOMI
        // ========================================

        {
            name: "Deekshabhoomi",

            location: "Nagpur, Maharashtra",

            state: "Maharashtra",

            description:
                "Deekshabhoomi is a major Buddhist monument in Nagpur and an important landmark associated with the Buddhist movement in India.",

            category: "Religious",

            image: "Image folder/Deekshabhoomi.jpeg",

            lat: 21.1189,

            lng: 79.0660,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 92,
                    visual: 90,
                    hearing: 88,
                    cognitive: 90,
                    age: 92
                }
            }
        },


        // ========================================
        // 22. SITABULDI FORT
        // ========================================

        {
            name: "Sitabuldi Fort",

            location: "Nagpur, Maharashtra",

            state: "Maharashtra",

            description:
                "Sitabuldi Fort is a historic fort located in the heart of Nagpur and is associated with the history of the Battle of Sitabuldi.",

            category: "Heritage",

            image: "Image folder/Sitabuldi Fort.jpeg",

            lat: 21.1497,

            lng: 79.0806,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 55,
                    visual: 75,
                    hearing: 75,
                    cognitive: 70,
                    age: 60
                }
            }
        },


        // ========================================
        // 23. AMBAZARI LAKE
        // ========================================

        {
            name: "Ambazari Lake",

            location: "Nagpur, Maharashtra",

            state: "Maharashtra",

            description:
                "Ambazari Lake is one of Nagpur's popular recreational destinations, surrounded by gardens and walking areas.",

            category: "Nature",

            image: "Image folder/Ambazari Lake.jpeg",

            lat: 21.1358,

            lng: 79.0415,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 82,
                    visual: 65,
                    hearing: 65,
                    cognitive: 82,
                    age: 88
                }
            }
        },


        // ========================================
        // 24. FUTALA LAKE
        // ========================================

        {
            name: "Futala Lake",

            location: "Nagpur, Maharashtra",

            state: "Maharashtra",

            description:
                "Futala Lake is a well-known recreational spot in Nagpur, popular for its scenic surroundings, evening views and promenade.",

            category: "Nature",

            image: "Image folder/Futala Lake.jpeg",

            lat: 21.1504,

            lng: 79.0366,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: false
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 85,
                    visual: 65,
                    hearing: 65,
                    cognitive: 80,
                    age: 88
                }
            }
        },


        // ========================================
        // 25. DRAGON PALACE TEMPLE
        // ========================================

        {
            name: "Dragon Palace Temple",

            location: "Kamptee, Maharashtra",

            state: "Maharashtra",

            description:
                "Dragon Palace Temple is a prominent Buddhist temple in Kamptee near Nagpur, known for its peaceful surroundings and distinctive architecture.",

            category: "Religious",

            image: "Image folder/Dragon Palace Temple.jpeg",

            lat: 21.2369,

            lng: 79.1972,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 92,
                    visual: 88,
                    hearing: 85,
                    cognitive: 90,
                    age: 92
                }
            }
        },


        // ========================================
        // 26. RAMTEK TEMPLE
        // ========================================

        {
            name: "Ramtek Temple",

            location: "Ramtek, Maharashtra",

            state: "Maharashtra",

            description:
                "Ramtek is a historic pilgrimage destination near Nagpur, famous for its ancient temple complex and hilltop setting.",

            category: "Religious",

            image: "Image folder/Ramtek temple.jpeg",

            lat: 21.3956,

            lng: 79.3271,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 62,
                    visual: 78,
                    hearing: 78,
                    cognitive: 72,
                    age: 65
                }
            }
        },


        // ========================================
        // 27. KHINDSI LAKE
        // ========================================

        {
            name: "Khindsi Lake",

            location: "Ramtek, Maharashtra",

            state: "Maharashtra",

            description:
                "Khindsi Lake is a scenic lake near Ramtek surrounded by greenery and is popular for nature-based recreation.",

            category: "Nature",

            image: "Image folder/Khindsi lake.jpeg",

            lat: 21.4030,

            lng: 79.3020,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: false,
                    braille: false,
                    tactileModel: false
                },

                hearing: {
                    captions: false,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 68,
                    visual: 65,
                    hearing: 65,
                    cognitive: 80,
                    age: 72
                }
            }
        },


        // ========================================
        // 28. NAGARDHAN FORT
        // ========================================

        {
            name: "Nagardhan Fort",

            location: "Nagardhan, Maharashtra",

            state: "Maharashtra",

            description:
                "Nagardhan Fort is a historic fort near Ramtek associated with the Bhonsle period and the history of the Nagpur region.",

            category: "Heritage",

            image: "Image folder/Nagardhan fort.jpeg",

            lat: 21.3692,

            lng: 79.2835,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: false,
                    clearSignage: false,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 72,
                    hearing: 72,
                    cognitive: 62,
                    age: 55
                }
            }
        },


        // ========================================
        // 29. SEVAGRAM ASHRAM
        // ========================================

        {
            name: "Sevagram Ashram",

            location: "Wardha, Maharashtra",

            state: "Maharashtra",

            description:
                "Sevagram Ashram is a historic site associated with Mahatma Gandhi and India's freedom movement.",

            category: "Heritage",

            image: "Image folder/Sevagram ashram.jpeg",

            lat: 20.7374,

            lng: 78.6685,

            bestTime: "October - February",

            accessibility: {

                mobility: {
                    wheelchair: true,
                    ramp: true,
                    accessibleToilet: true,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: true,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: true,
                    restArea: true,
                    lowWalkingDistance: true
                },

                scores: {
                    mobility: 90,
                    visual: 88,
                    hearing: 88,
                    cognitive: 92,
                    age: 92
                }
            }
        },


        // ========================================
        // 30. BOR WILDLIFE SANCTUARY
        // ========================================

        {
            name: "Bor Wildlife Sanctuary",

            location: "Wardha, Maharashtra",

            state: "Maharashtra",

            description:
                "Bor Wildlife Sanctuary is a protected forest area near Wardha known for wildlife, forests and nature experiences.",

            category: "Nature",

            image: "Image folder/Bor wildlife sanctuary.jpeg",

            lat: 20.9667,

            lng: 78.5333,

            bestTime: "November - April",

            accessibility: {

                mobility: {
                    wheelchair: false,
                    ramp: false,
                    accessibleToilet: false,
                    parking: true
                },

                visual: {
                    audioGuide: true,
                    braille: false,
                    tactileModel: true
                },

                hearing: {
                    captions: true,
                    writtenGuide: true,
                    signLanguage: false
                },

                cognitive: {
                    easyNavigation: true,
                    clearSignage: true,
                    quietSpaces: true
                },

                ageRelated: {
                    seating: false,
                    restArea: true,
                    lowWalkingDistance: false
                },

                scores: {
                    mobility: 50,
                    visual: 78,
                    hearing: 75,
                    cognitive: 78,
                    age: 55
                }
            }
        }



];
    


    // ========================================
    // CREATE MARKERS
    // ========================================

    places.forEach(place => {

    const marker = new google.maps.Marker({

        position: {
            lat: place.lat,
            lng: place.lng
        },

        map: map,

        title: place.name,

        // Normal marker animation
        animation: null

    });

    markers.push({

        marker: marker,

        place: place

    });


    // ========================================
    // MARKER CLICK
    // ========================================

    marker.addListener("click", () => {

        focusPlace(place.name);

    });

});


    updatePlaceCount();

}


// ========================================
// SHOW PLACE INFORMATION
// ========================================

// ========================================
// SHOW PLACE INFORMATION
// ========================================

function showPlaceInfo(place, marker) {

    const a = place.accessibility;
    const overallScore = getOverallScore(a);

    const content = `

        <div class="info-window">

            <img
                src="${place.image}"
                alt="${escapeHtml(place.name)}"
                class="place-image"
            >

            <h2>${escapeHtml(place.name)}</h2>

            <p>
                📍 <strong>Location:</strong>
                ${escapeHtml(place.location)}
            </p>

            <p>
                🗺️ <strong>State:</strong>
                ${escapeHtml(place.state)}
            </p>

            <p>
                ${escapeHtml(place.description)}
            </p>

            <p>
                🏛 <strong>Category:</strong>
                ${escapeHtml(place.category)}
            </p>

            <p>
                🌤 <strong>Best Time:</strong>
                ${escapeHtml(place.bestTime)}
            </p>


            <!-- ========================================
                 ACCESSIBILITY SUMMARY
            ======================================== -->

            <hr>

            <div class="accessibility-header">

                <div>
                    <h3>♿ Accessibility</h3>
                    <small>
                        Accessibility overview
                    </small>
                </div>

                <div class="overall-score">

                    ${overallScore}

                    <span>/100</span>

                </div>

            </div>


            <!-- ========================================
                 ACCESSIBILITY STATUS
            ======================================== -->

            <div class="accessibility-status">

                <span class="${
                    overallScore >= 80
                        ? "status-good"
                        : overallScore >= 60
                        ? "status-medium"
                        : "status-low"
                }">

                    ${
                        overallScore >= 80
                            ? "✓ Highly Accessible"
                            : overallScore >= 60
                            ? "⚠ Moderately Accessible"
                            : "⚠ Limited Accessibility"
                    }

                </span>

            </div>


            <!-- ========================================
                 SCORE GRID
            ======================================== -->

            <div class="score-grid">

                <div class="score-card">
                    <span>♿</span>
                    <strong>${a.scores.mobility}%</strong>
                    <small>Mobility</small>
                </div>

                <div class="score-card">
                    <span>👁️</span>
                    <strong>${a.scores.visual}%</strong>
                    <small>Visual</small>
                </div>

                <div class="score-card">
                    <span>🦻</span>
                    <strong>${a.scores.hearing}%</strong>
                    <small>Hearing</small>
                </div>

                <div class="score-card">
                    <span>🧠</span>
                    <strong>${a.scores.cognitive}%</strong>
                    <small>Cognitive</small>
                </div>

                <div class="score-card">
                    <span>👴</span>
                    <strong>${a.scores.age}%</strong>
                    <small>Age-friendly</small>
                </div>

            </div>


            <!-- ========================================
                 MOBILITY
            ======================================== -->

            <div class="accessibility-details">

                <h4>♿ Mobility</h4>

                <p>
                    ${feature(
                        a.mobility.wheelchair,
                        "Wheelchair access"
                    )}
                </p>

                <p>
                    ${feature(
                        a.mobility.ramp,
                        "Ramp / step-free access"
                    )}
                </p>

                <p>
                    ${feature(
                        a.mobility.accessibleToilet,
                        "Accessible toilet"
                    )}
                </p>

                <p>
                    ${feature(
                        a.mobility.parking,
                        "Accessible parking"
                    )}
                </p>


                <!-- ========================================
                     VISUAL
                ======================================== -->

                <h4>👁️ Visual</h4>

                <p>
                    ${feature(
                        a.visual.audioGuide,
                        "Audio guide"
                    )}
                </p>

                <p>
                    ${feature(
                        a.visual.braille,
                        "Braille information"
                    )}
                </p>

                <p>
                    ${feature(
                        a.visual.tactileModel,
                        "Tactile model / experience"
                    )}
                </p>


                <!-- ========================================
                     HEARING
                ======================================== -->

                <h4>🦻 Hearing</h4>

                <p>
                    ${feature(
                        a.hearing.captions,
                        "Captions / subtitles"
                    )}
                </p>

                <p>
                    ${feature(
                        a.hearing.writtenGuide,
                        "Written guide"
                    )}
                </p>

                <p>
                    ${feature(
                        a.hearing.signLanguage,
                        "Sign-language support"
                    )}
                </p>


                <!-- ========================================
                     COGNITIVE
                ======================================== -->

                <h4>🧠 Cognitive</h4>

                <p>
                    ${feature(
                        a.cognitive.easyNavigation,
                        "Easy navigation"
                    )}
                </p>

                <p>
                    ${feature(
                        a.cognitive.clearSignage,
                        "Clear signage"
                    )}
                </p>

                <p>
                    ${feature(
                        a.cognitive.quietSpaces,
                        "Quiet spaces"
                    )}
                </p>


                <!-- ========================================
                     AGE FRIENDLY
                ======================================== -->

                <h4>👴 Age-friendly</h4>

                <p>
                    ${feature(
                        a.ageRelated.seating,
                        "Seating available"
                    )}
                </p>

                <p>
                    ${feature(
                        a.ageRelated.restArea,
                        "Rest areas"
                    )}
                </p>

                <p>
                    ${feature(
                        a.ageRelated.lowWalkingDistance,
                        "Low walking requirement"
                    )}
                </p>

            </div>


            <!-- ========================================
                 DIRECTIONS
            ======================================== -->

            <button
                class="directions-btn"
                onclick="getDirections(
                    ${place.lat},
                    ${place.lng},
                    '${escapeJs(place.name)}'
                )"
            >
                🧭 Get Directions
            </button>

        </div>

    `;

    infoWindow.setContent(content);

    infoWindow.open({
        anchor: marker,
        map: map
    });

}


// ========================================
// ACCESSIBILITY FILTER
// ========================================

function filterAccessibility(type) {

    activeAccessibilityFilter = type;

    applyFilters();


    // Remove active class
    document
        .querySelectorAll(".accessibility-filter button")
        .forEach(button => {

            button.classList.remove("active");

        });


    // Add active class
    const activeButton =
        document.querySelector(
            `.accessibility-filter button[data-filter="${type}"]`
        );


    if (activeButton) {

        activeButton.classList.add("active");

    }


    updateFilterStatus();

}


// ========================================
// SEARCH + ACCESSIBILITY FILTER
// ========================================

function applyFilters() {

    let visibleCount = 0;


    markers.forEach(item => {

        const marker = item.marker;

        const place = item.place;


        // Searchable information

        const searchableText = (

            place.name +
            " " +
            place.location +
            " " +
            place.state +
            " " +
            place.category

        ).toLowerCase();


        // Search condition

        const searchMatches =
            activeSearchText === "" ||
            searchableText.includes(activeSearchText);


        // Accessibility condition

        const accessibilityMatches =
            matchesAccessibilityFilter(
                place,
                activeAccessibilityFilter
            );


        // Final result

        if (
            searchMatches &&
            accessibilityMatches
        ) {

            marker.setMap(map);

            visibleCount++;

        }

        else {

            marker.setMap(null);

        }

    });


    updatePlaceCount(visibleCount);
    updatePlaceCards();

}


// ========================================
// CHECK ACCESSIBILITY FILTER
// ========================================

function matchesAccessibilityFilter(place, type) {

    if (type === "all") {

        return true;

    }


    const a = place.accessibility;


    if (type === "mobility") {

        return a.mobility.wheelchair;

    }


    if (type === "visual") {

        return a.visual.audioGuide;

    }


    if (type === "hearing") {

        return a.hearing.captions;

    }


    if (type === "cognitive") {

        return a.cognitive.easyNavigation;

    }


    if (type === "age") {

        return a.ageRelated.seating;

    }


    return true;

}


// ========================================
// SEARCH TOURIST PLACES
// ========================================

function searchPlaces() {

    const input =
        document.getElementById("searchInput");


    if (!input) {

        return;

    }


    activeSearchText =
        input.value
            .toLowerCase()
            .trim();


    applyFilters();

}


// ========================================
// CLEAR SEARCH
// ========================================

function clearSearch() {

    const input =
        document.getElementById("searchInput");


    if (input) {

        input.value = "";

    }


    activeSearchText = "";

    applyFilters();

}


// ========================================
// GET DIRECTIONS
// ========================================

function getDirections(
    lat,
    lng,
    name
) {

    const destination =
        `${lat},${lng}`;


    const url =
        "https://www.google.com/maps/dir/?api=1&destination=" +
        encodeURIComponent(destination);


    window.open(
        url,
        "_blank"
    );

}


// ========================================
// HIGH CONTRAST MODE
// ========================================

function toggleHighContrast() {

    document.body.classList.toggle(
        "high-contrast"
    );


    const enabled =
        document.body.classList.contains(
            "high-contrast"
        );


    localStorage.setItem(
        "highContrast",
        enabled
    );

}


// ========================================
// INCREASE TEXT
// ========================================

function increaseText() {

    document.body.classList.add(
        "large-text"
    );

    document.body.classList.remove(
        "small-text"
    );

}


// ========================================
// DECREASE TEXT
// ========================================

function decreaseText() {

    document.body.classList.add(
        "small-text"
    );

    document.body.classList.remove(
        "large-text"
    );

}


// ========================================
// RESET TEXT
// ========================================

function resetText() {

    document.body.classList.remove(
        "large-text"
    );

    document.body.classList.remove(
        "small-text"
    );

}


// ========================================
// TEXT TO SPEECH
// ========================================

function readPage() {

    if (
        !("speechSynthesis" in window)
    ) {

        alert(
            "Text-to-speech is not supported in this browser."
        );

        return;

    }


    // Stop previous speech

    window.speechSynthesis.cancel();


    // Get page text

    const text =
        document.body.innerText;


    // Create speech

    const speech =
        new SpeechSynthesisUtterance(
            text
        );


    speech.rate = 0.9;

    speech.pitch = 1;


    window.speechSynthesis.speak(
        speech
    );

}


// ========================================
// STOP READING
// ========================================

function stopReading() {

    if (
        "speechSynthesis" in window
    ) {

        window.speechSynthesis.cancel();

    }

}


// ========================================
// KEYBOARD ACCESSIBILITY
// ========================================

document.addEventListener(
    "keydown",
    event => {

        // ESC closes info window

        if (
            event.key === "Escape"
        ) {

            if (infoWindow) {

                infoWindow.close();

            }

        }


        // "/" focuses search

        if (
            event.key === "/" &&
            document.activeElement.tagName !== "INPUT"
        ) {

            event.preventDefault();


            const input =
                document.getElementById(
                    "searchInput"
                );


            if (input) {

                input.focus();

            }

        }

    }
);


// ========================================
// HELPER - FEATURE
// ========================================

function feature(
    value,
    text
) {

    if (value) {

        return `
            <span class="feature yes">
                ✓ ${text}
            </span>
        `;

    }


    return `
        <span class="feature no">
            ✕ ${text}
        </span>
    `;

}


// ========================================
// CALCULATE OVERALL SCORE
// ========================================

function getOverallScore(a) {

    return Math.round(

        (
            a.scores.mobility +
            a.scores.visual +
            a.scores.hearing +
            a.scores.cognitive +
            a.scores.age
        ) / 5

    );

}


// ========================================
// ESCAPE HTML
// ========================================

function escapeHtml(text) {

    return String(text)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


// ========================================
// ESCAPE JAVASCRIPT STRING
// ========================================

function escapeJs(text) {

    return String(text)

        .replace(
            /\\/g,
            "\\\\"
        )

        .replace(
            /'/g,
            "\\'"
        );

}


// ========================================
// UPDATE PLACE COUNT
// ========================================

function updatePlaceCount(
    count
) {

    const element =
        document.getElementById(
            "placeCount"
        );


    if (!element) {

        return;

    }


    if (
        typeof count === "number"
    ) {

        element.textContent =
            `${count} places shown`;

    }

    else {

        element.textContent =
            `${markers.length} places`;

    }

}


// ========================================
// UPDATE FILTER STATUS
// ========================================

function updateFilterStatus() {

    const element =
        document.getElementById(
            "filterStatus"
        );


    if (!element) {

        return;

    }


    const names = {

        all:
            "All destinations",

        mobility:
            "Mobility-friendly destinations",

        visual:
            "Visual-accessible destinations",

        hearing:
            "Hearing-accessible destinations",

        cognitive:
            "Cognitive-friendly destinations",

        age:
            "Age-friendly destinations"

    };


    element.textContent =
        names[
            activeAccessibilityFilter
        ] || names.all;

}


// ========================================
// DOM LOADED
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        // Restore high contrast

        if (
            localStorage.getItem(
                "highContrast"
            ) === "true"
        ) {

            document.body.classList.add(
                "high-contrast"
            );

        }


        // Search with Enter

        const searchInput =
            document.getElementById(
                "searchInput"
            );


        if (searchInput) {

            searchInput.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key === "Enter"
                    ) {

                        searchPlaces();

                    }

                }
            );

        }

    }
);

// ========================================
// UPDATE PLACE CARDS
// ========================================

// ========================================
// UPDATE PLACE CARDS
// ========================================

function updatePlaceCards() {

    const cardsContainer =
        document.getElementById("placeCards");

    if (!cardsContainer) {

        console.log(
            "placeCards container not found"
        );

        return;
    }


    // Clear old cards

    cardsContainer.innerHTML = "";


    markers.forEach(item => {

        const place = item.place;


        // ========================================
        // ACCESSIBILITY FILTER
        // ========================================

        const matches =
            matchesAccessibilityFilter(
                place,
                activeAccessibilityFilter
            );


        // ========================================
        // SEARCH FILTER
        // ========================================

        const searchableText = (

            place.name + " " +
            place.location + " " +
            place.state + " " +
            place.category

        ).toLowerCase();


        const searchMatches =
            activeSearchText === "" ||
            searchableText.includes(
                activeSearchText
            );


        // ========================================
        // DON'T CREATE CARD IF NOT MATCHING
        // ========================================

        if (
            !matches ||
            !searchMatches
        ) {

            return;

        }


        // ========================================
        // CALCULATE SCORE
        // ========================================

        const score =
            getOverallScore(
                place.accessibility
            );


        // ========================================
        // CREATE CARD
        // ========================================

        const card =
            document.createElement("div");

        card.className =
            "place-card";


        card.innerHTML = `

            <img
                src="${place.image}"
                alt="${escapeHtml(place.name)}"
            >

            <div class="place-card-content">

                <span class="place-category">
                    ${escapeHtml(place.category)}
                </span>

                <h3>
                    ${escapeHtml(place.name)}
                </h3>

                <p class="place-location">
                    📍 ${escapeHtml(place.location)}
                </p>

                <p class="place-description">
                    ${escapeHtml(place.description)}
                </p>

                <div class="card-score">

                    <span>
                        Accessibility Score
                    </span>

                    <strong>
                        ${score}/100
                    </strong>

                </div>

                <button
                    class="view-place-btn"
                    type="button"
                    aria-label="View ${escapeHtml(place.name)} on map"
                >
                    🗺️ View on Map
                </button>

            </div>

        `;


        // ========================================
        // ADD CARD
        // ========================================

        cardsContainer.appendChild(card);


        // ========================================
        // VIEW ON MAP BUTTON
        // ========================================

        const viewButton =
            card.querySelector(
                ".view-place-btn"
            );


        if (viewButton) {

            viewButton.addEventListener(
                "click",
                () => {

                    focusPlace(
                        place.name
                    );

                }
            );

        }

    });

}


// ========================================
// FOCUS PLACE ON MAP
// ========================================

// ========================================
// FOCUS PLACE ON MAP
// ========================================

function focusPlace(placeName) {

    console.log(
        "Focusing on place:",
        placeName
    );


    // ========================================
    // CHECK MAP
    // ========================================

    if (!map) {

        console.error(
            "Google Map is not initialized yet."
        );

        alert(
            "Map is still loading. Please try again."
        );

        return;

    }


    // ========================================
    // FIND PLACE
    // ========================================

    const found =
        markers.find(
            item =>
                item.place.name === placeName
        );


    if (!found) {

        console.error(
            "Place not found:",
            placeName
        );

        return;

    }


    const place =
        found.place;

    const marker =
        found.marker;


    // ========================================
    // REMOVE PREVIOUS HIGHLIGHT
    // ========================================

    if (
        selectedMarker &&
        selectedMarker !== marker
    ) {

        selectedMarker.setAnimation(null);

        selectedMarker.setIcon(null);

    }


    // ========================================
    // MAKE MARKER VISIBLE
    // ========================================

    marker.setMap(map);


    // ========================================
    // HIGHLIGHT MARKER
    // ========================================

    marker.setIcon({

        url:
            "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",

        scaledSize:
            new google.maps.Size(45, 45)

    });


    // ========================================
    // BOUNCE MARKER
    // ========================================

    marker.setAnimation(
        google.maps.Animation.BOUNCE
    );


    // Save selected marker

    selectedMarker =
        marker;


    // ========================================
    // STOP BOUNCING AFTER 2 SECONDS
    // ========================================

    setTimeout(() => {

        if (
            selectedMarker === marker
        ) {

            marker.setAnimation(null);

        }

    }, 2000);


    // ========================================
    // GET POSITION
    // ========================================

    const position = {

        lat: place.lat,

        lng: place.lng

    };


    // ========================================
    // MOVE MAP
    // ========================================

    map.panTo(position);


    // ========================================
    // ZOOM
    // ========================================

    map.setZoom(15);


    // ========================================
    // OPEN INFORMATION WINDOW
    // ========================================

    showPlaceInfo(
        place,
        marker
    );


    // ========================================
    // SCROLL TO MAP
    // ========================================

    const mapElement =
        document.getElementById("map");


    if (mapElement) {

        mapElement.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    }

}



// ========================================
// STEP 5 - ACCESSIBLE TRIP PLANNER
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const createTripBtn =
        document.getElementById("createTripBtn");

    if (createTripBtn) {

        createTripBtn.addEventListener(
            "click",
            createAccessibleTrip
        );

    }

});


// ========================================
// CREATE ACCESSIBLE TRIP
// ========================================

function createAccessibleTrip() {

    // ----------------------------------------
    // GET USER OPTIONS
    // ----------------------------------------

    const accessibilitySelect =
        document.getElementById(
            "plannerAccessibility"
        );

    const daysSelect =
        document.getElementById(
            "tripDays"
        );

    const resultContainer =
        document.getElementById(
            "tripResult"
        );


    if (
        !accessibilitySelect ||
        !daysSelect ||
        !resultContainer
    ) {

        console.error(
            "Trip planner elements not found."
        );

        return;

    }


    const accessibilityType =
        accessibilitySelect.value;


    const numberOfDays =
        parseInt(
            daysSelect.value,
            10
        );


    // ----------------------------------------
    // CHECK PLACES
    // ----------------------------------------

    if (
        !markers ||
        markers.length === 0
    ) {

        resultContainer.innerHTML = `

            <div class="trip-empty">

                <strong>
                    No destinations available.
                </strong>

                <p>
                    Please wait for the map to load
                    and try again.
                </p>

            </div>

        `;

        return;

    }


    // ----------------------------------------
    // GET ALL PLACES
    // ----------------------------------------

    let availablePlaces =
        markers.map(
            item => item.place
        );


    // ----------------------------------------
    // FILTER BY ACCESSIBILITY
    // ----------------------------------------

    if (
        accessibilityType !== "all"
    ) {

        availablePlaces =
            availablePlaces.filter(
                place =>
                    matchesAccessibilityFilter(
                        place,
                        accessibilityType
                    )
            );

    }


    // ----------------------------------------
    // NO MATCHING PLACES
    // ----------------------------------------

    if (
        availablePlaces.length === 0
    ) {

        resultContainer.innerHTML = `

            <div class="trip-empty">

                <strong>
                    No matching destinations found.
                </strong>

                <p>
                    Try selecting another
                    accessibility requirement.
                </p>

            </div>

        `;

        return;

    }


    // ----------------------------------------
    // SORT BY ACCESSIBILITY SCORE
    // ----------------------------------------

    availablePlaces.sort(
        (a, b) => {

            const scoreA =
                getOverallScore(
                    a.accessibility
                );

            const scoreB =
                getOverallScore(
                    b.accessibility
                );

            return scoreB - scoreA;

        }
    );


    // ----------------------------------------
    // GENERATE ITINERARY
    // ----------------------------------------

    const itinerary =
        generateItinerary(
            availablePlaces,
            numberOfDays
        );


    // ----------------------------------------
    // DISPLAY ITINERARY
    // ----------------------------------------

    displayTripItinerary(
        itinerary,
        accessibilityType,
        numberOfDays
    );

}


// ========================================
// GENERATE ITINERARY
// ========================================

function generateItinerary(
    places,
    numberOfDays
) {

    const itinerary = [];


    // ----------------------------------------
    // CREATE DAY OBJECTS
    // ----------------------------------------

    for (
        let day = 1;
        day <= numberOfDays;
        day++
    ) {

        itinerary.push({

            day: day,

            places: []

        });

    }


    // ----------------------------------------
    // DISTRIBUTE PLACES
    // ----------------------------------------

    places.forEach(
        (place, index) => {

            const dayIndex =
                index % numberOfDays;


            itinerary[
                dayIndex
            ].places.push(
                place
            );

        }
    );


    return itinerary;

}


// ========================================
// DISPLAY TRIP ITINERARY
// ========================================

function displayTripItinerary(
    itinerary,
    accessibilityType,
    numberOfDays
) {

    const resultContainer =
        document.getElementById(
            "tripResult"
        );


    if (!resultContainer) {

        return;

    }


    // ----------------------------------------
    // ACCESSIBILITY LABEL
    // ----------------------------------------

    const accessibilityNames = {

        all:
            "Any Accessibility",

        mobility:
            "Mobility Friendly",

        visual:
            "Visual Friendly",

        hearing:
            "Hearing Friendly",

        cognitive:
            "Cognitive Friendly",

        age:
            "Age Friendly"

    };


    const selectedAccessibility =
        accessibilityNames[
            accessibilityType
        ] ||
        "Any Accessibility";


    // ----------------------------------------
    // START HTML
    // ----------------------------------------

    let html = `

        <div class="trip-result-header">

            <h3>
                ✨ Your Accessible Trip
            </h3>

            <p>
                ${selectedAccessibility}
                •
                ${numberOfDays}
                ${numberOfDays === 1 ? "Day" : "Days"}
            </p>

        </div>

    `;


    // ----------------------------------------
    // CREATE EACH DAY
    // ----------------------------------------

    itinerary.forEach(
        day => {

            html += `

                <div class="trip-day">

                    <h3>
                        📅 Day ${day.day}
                    </h3>

            `;


            // ----------------------------------------
            // EMPTY DAY
            // ----------------------------------------

            if (
                day.places.length === 0
            ) {

                html += `

                    <div class="trip-empty">

                        No destination assigned
                        for this day.

                    </div>

                `;

            }


            // ----------------------------------------
            // PLACES
            // ----------------------------------------

            day.places.forEach(
                place => {

                    const score =
                        getOverallScore(
                            place.accessibility
                        );


                    html += `

                        <div
                            class="trip-place"
                        >

                            <img
                                src="${place.image}"
                                alt="${escapeHtml(
                                    place.name
                                )}"
                            >

                            <div
                                class="trip-place-info"
                            >

                                <h4>
                                    ${escapeHtml(
                                        place.name
                                    )}
                                </h4>

                                <p>
                                    📍
                                    ${escapeHtml(
                                        place.location
                                    )}
                                </p>

                                <p>
                                    🏛
                                    ${escapeHtml(
                                        place.category
                                    )}
                                </p>

                                <span
                                    class="trip-score"
                                >
                                    Accessibility:
                                    ${score}/100
                                </span>

                            </div>

                            <button
                                type="button"
                                class="trip-view-map-btn"
                                data-place-name="${escapeHtml(
                                    place.name
                                )}"
                            >
                                🗺️ View on Map
                            </button>

                        </div>

                    `;

                }
            );


            html += `

                </div>

            `;

        }
    );


    // ----------------------------------------
    // PUT HTML ON PAGE
    // ----------------------------------------

    resultContainer.innerHTML =
        html;


    // ----------------------------------------
    // CONNECT VIEW ON MAP BUTTONS
    // ----------------------------------------

    resultContainer
        .querySelectorAll(
            ".trip-view-map-btn"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        const placeName =
                            button.getAttribute(
                                "data-place-name"
                            );


                        focusPlace(
                            placeName
                        );

                    }
                );

            }
        );

}



// ============================================================
// STEP 5 + STEP 7
// ACCESSIBLE TRIP PLANNER + SMART RECOMMENDATIONS
// ============================================================


// ============================================================
// STEP 5 - CREATE MY TRIP
// ============================================================

// ============================================================
// STEP 5 - ACCESSIBLE TRIP PLANNER
// ============================================================


// ============================================================
// CREATE TRIP BUTTON
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    const createTripBtn =
        document.getElementById("createTripBtn");

    if (!createTripBtn) {
        return;
    }

    createTripBtn.addEventListener(
        "click",
        createAccessibleTrip
    );

});


// ============================================================
// CREATE ACCESSIBLE TRIP
// ============================================================

function createAccessibleTrip() {

    const accessibilitySelect =
        document.getElementById(
            "plannerAccessibility"
        );

    const daysSelect =
        document.getElementById(
            "tripDays"
        );

    const resultContainer =
        document.getElementById(
            "tripResult"
        );


    // ---------------------------------------------------------
    // CHECK HTML
    // ---------------------------------------------------------

    if (
        !accessibilitySelect ||
        !daysSelect ||
        !resultContainer
    ) {

        console.error(
            "Trip planner elements not found."
        );

        return;
    }


    // ---------------------------------------------------------
    // GET USER SELECTION
    // ---------------------------------------------------------

    const accessibilityType =
        accessibilitySelect.value;

    const numberOfDays =
        parseInt(
            daysSelect.value,
            10
        );


    // ---------------------------------------------------------
    // CHECK PLACES
    // ---------------------------------------------------------

    if (
        typeof markers === "undefined" ||
        markers.length === 0
    ) {

        resultContainer.innerHTML = `

            <div class="trip-empty">

                <h3>
                    ⚠️ Destinations are still loading
                </h3>

                <p>
                    Please wait for the map to load
                    and try again.
                </p>

            </div>

        `;

        return;
    }


    // ---------------------------------------------------------
    // GET ALL YOUR PLACES
    // ---------------------------------------------------------

    let availablePlaces =
        markers.map(
            item => item.place
        );


    // ---------------------------------------------------------
    // ACCESSIBILITY FILTER
    // ---------------------------------------------------------

    if (
        accessibilityType !== "all"
    ) {

        availablePlaces =
            availablePlaces.filter(
                place =>

                    matchesAccessibilityFilter(
                        place,
                        accessibilityType
                    )
            );

    }


    // ---------------------------------------------------------
    // NO MATCH
    // ---------------------------------------------------------

    if (
        availablePlaces.length === 0
    ) {

        resultContainer.innerHTML = `

            <div class="trip-empty">

                <h3>
                    😕 No matching destinations
                </h3>

                <p>
                    Try selecting another
                    accessibility requirement.
                </p>

            </div>

        `;

        return;
    }


    // ---------------------------------------------------------
    // SORT BY ACCESSIBILITY SCORE
    // ---------------------------------------------------------

    availablePlaces.sort(
        function (a, b) {

            const scoreA =
                getOverallScore(
                    a.accessibility
                );

            const scoreB =
                getOverallScore(
                    b.accessibility
                );

            return scoreB - scoreA;

        }
    );


    // ---------------------------------------------------------
    // GENERATE ITINERARY
    // ---------------------------------------------------------

    const itinerary =
        generateAccessibleItinerary(
            availablePlaces,
            numberOfDays
        );


    // ---------------------------------------------------------
    // DISPLAY
    // ---------------------------------------------------------

    displayAccessibleTrip(
        itinerary,
        accessibilityType,
        numberOfDays
    );

}


// ============================================================
// GENERATE ITINERARY
// ============================================================

function generateAccessibleItinerary(
    places,
    numberOfDays
) {

    const itinerary = [];


    // ---------------------------------------------------------
    // CREATE DAYS
    // ---------------------------------------------------------

    for (
        let day = 1;
        day <= numberOfDays;
        day++
    ) {

        itinerary.push({

            day: day,

            places: []

        });

    }


    // ---------------------------------------------------------
    // DISTRIBUTE PLACES
    // ---------------------------------------------------------

    places.forEach(
        function (place, index) {

            const dayIndex =
                index % numberOfDays;

            itinerary[
                dayIndex
            ].places.push(place);

        }
    );


    return itinerary;

}


// ============================================================
// DISPLAY TRIP
// ============================================================

function displayAccessibleTrip(
    itinerary,
    accessibilityType,
    numberOfDays
) {

    const resultContainer =
        document.getElementById(
            "tripResult"
        );


    if (!resultContainer) {
        return;
    }


    // ---------------------------------------------------------
    // ACCESSIBILITY NAME
    // ---------------------------------------------------------

    const accessibilityNames = {

        all:
            "All accessibility needs",

        mobility:
            "Mobility-friendly",

        visual:
            "Visual accessibility",

        hearing:
            "Hearing accessibility",

        cognitive:
            "Cognitive-friendly",

        age:
            "Age-friendly"

    };


    const accessibilityName =
        accessibilityNames[
            accessibilityType
        ] || "Accessible";


    // ---------------------------------------------------------
    // HEADER
    // ---------------------------------------------------------

    let html = `

        <div class="trip-result-header">

            <h3>
                ✨ Your Accessible Trip
            </h3>

            <p>
                ${numberOfDays} day trip
                · ${accessibilityName}
            </p>

        </div>

    `;


    // ---------------------------------------------------------
    // DAYS
    // ---------------------------------------------------------

    itinerary.forEach(
        function (day) {

            html += `

                <div class="trip-day">

                    <h3>
                        📅 Day ${day.day}
                    </h3>

            `;


            // -------------------------------------------------
            // NO PLACES
            // -------------------------------------------------

            if (
                day.places.length === 0
            ) {

                html += `

                    <div class="trip-empty">

                        <p>
                            No destination assigned
                            for this day.
                        </p>

                    </div>

                `;

            }


            // -------------------------------------------------
            // PLACES
            // -------------------------------------------------

            day.places.forEach(
                function (place) {

                    const score =
                        getOverallScore(
                            place.accessibility
                        );


                    html += `

                        <div class="trip-place">

                            <img
                                src="${place.image}"
                                alt="${escapeHtml(
                                    place.name
                                )}"
                            >

                            <div class="trip-place-info">

                                <h4>
                                    ${escapeHtml(
                                        place.name
                                    )}
                                </h4>

                                <p>
                                    📍
                                    ${escapeHtml(
                                        place.location
                                    )}
                                </p>

                                <p>
                                    ${escapeHtml(
                                        place.description
                                    )}
                                </p>

                                <span class="trip-score">
                                    Accessibility:
                                    ${score}/100
                                </span>

                            </div>


                            <button
                                type="button"
                                class="trip-view-map-btn"
                                data-place="${escapeHtml(
                                    place.name
                                )}"
                            >
                                🗺️ View on Map
                            </button>

                        </div>

                    `;

                }
            );


            html += `

                </div>

            `;

        }
    );


    // ---------------------------------------------------------
    // DISPLAY
    // ---------------------------------------------------------

    resultContainer.innerHTML =
        html;


    // ---------------------------------------------------------
    // CONNECT VIEW ON MAP BUTTONS
    // ---------------------------------------------------------

    resultContainer
        .querySelectorAll(
            ".trip-view-map-btn"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const placeName =
                            button.getAttribute(
                                "data-place"
                            );

                        focusPlace(
                            placeName
                        );

                    }
                );

            }
        );

}

// ============================================================
// STEP 7 - SMART ACCESSIBLE RECOMMENDATIONS
// ============================================================

function getSmartRecommendations(
    type
) {

    console.log(
        "Smart recommendation:",
        type
    );


    // ========================================================
    // CHECK MARKERS
    // ========================================================

    if (
        typeof markers === "undefined" ||
        markers.length === 0
    ) {

        showRecommendationMessage(`

            <h3>
                ⚠️ Destinations are still loading
            </h3>

            <p>
                Please wait for the map to load
                and try again.
            </p>

        `);

        return;
    }


    // ========================================================
    // GET ALL PLACES
    // ========================================================

    let recommendations =
        markers.map(
            item => item.place
        );


    // ========================================================
    // FILTER
    // ========================================================

    if (
        type !== "all"
    ) {

        recommendations =
            recommendations.filter(
                function (place) {

                    return matchesAccessibilityFilter(
                        place,
                        type
                    );

                }
            );

    }


    // ========================================================
    // SORT BY SCORE
    // ========================================================

    recommendations.sort(
        function (a, b) {

            return (
                getOverallScore(
                    b.accessibility
                ) -
                getOverallScore(
                    a.accessibility
                )
            );

        }
    );


    // Show top 6
    recommendations =
        recommendations.slice(
            0,
            6
        );


    // ========================================================
    // NO RESULTS
    // ========================================================

    if (
        recommendations.length === 0
    ) {

        showRecommendationMessage(`

            <h3>
                😕 No matching destinations
            </h3>

            <p>
                We couldn't find destinations
                matching this requirement.
            </p>

        `);

        return;
    }


    // ========================================================
    // CREATE RESULT HTML
    // ========================================================

    let html = `

        <div class="smart-result-header">

            <h3>
                ✨ Best Matches For You
            </h3>

            <p>
                Ranked using accessibility information
                from your destinations.
            </p>

        </div>

        <div class="smart-recommendation-grid">

    `;


    recommendations.forEach(
        function (place, index) {

            const score =
                getOverallScore(
                    place.accessibility
                );


            html += `

                <div class="smart-recommendation-card">

                    <div class="recommendation-rank">
                        #${index + 1}
                    </div>

                    <img
                        src="${place.image}"
                        alt="${escapeHtml(place.name)}"
                    >

                    <div class="smart-card-content">

                        <span class="place-category">
                            ${escapeHtml(place.category)}
                        </span>

                        <h3>
                            ${escapeHtml(place.name)}
                        </h3>

                        <p>
                            📍
                            ${escapeHtml(place.location)}
                        </p>

                        <div class="smart-score">

                            <span>
                                Accessibility Score
                            </span>

                            <strong>
                                ${score}/100
                            </strong>

                        </div>

                        <button
                            type="button"
                            class="smart-view-map-btn"
                            data-place-name="${escapeHtml(place.name)}"
                        >
                            🗺️ View on Map
                        </button>

                    </div>

                </div>

            `;

        }
    );


    html += `

        </div>

    `;


    // ========================================================
    // FIND / CREATE RESULT CONTAINER
    // ========================================================

    let resultContainer =
        document.getElementById(
            "smartRecommendationResult"
        );


    if (!resultContainer) {

        const step7 =
            document.getElementById(
                "step7"
            );


        if (!step7) {

            console.error(
                "Step 7 section not found."
            );

            return;

        }


        resultContainer =
            document.createElement(
                "div"
            );


        resultContainer.id =
            "smartRecommendationResult";


        resultContainer.className =
            "smart-recommendation-result";


        step7.appendChild(
            resultContainer
        );

    }


    resultContainer.innerHTML =
        html;


    // ========================================================
    // CONNECT VIEW ON MAP
    // ========================================================

    resultContainer
        .querySelectorAll(
            ".smart-view-map-btn"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const placeName =
                            button.getAttribute(
                                "data-place-name"
                            );


                        if (
                            typeof focusPlace === "function"
                        ) {

                            focusPlace(
                                placeName
                            );

                        }

                    }
                );

            }
        );


    resultContainer.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}


// ============================================================
// SHOW RECOMMENDATION MESSAGE
// ============================================================

function showRecommendationMessage(
    message
) {

    let resultContainer =
        document.getElementById(
            "smartRecommendationResult"
        );


    if (!resultContainer) {

        const step7 =
            document.getElementById(
                "step7"
            );


        if (!step7) {

            return;

        }


        resultContainer =
            document.createElement(
                "div"
            );


        resultContainer.id =
            "smartRecommendationResult";


        resultContainer.className =
            "smart-recommendation-result";


        step7.appendChild(
            resultContainer
        );

    }


    resultContainer.innerHTML = `

        <div class="trip-empty">

            ${message}

        </div>

    `;

}





// ============================================================
// FINAL STABILITY PATCH - ACCESSIBLE TOURISM
// ============================================================
// This section intentionally overrides the older planner/recommendation
// handlers so the HTML can keep its existing onclick attributes.

(function () {
    "use strict";

    function safePlaceList() {
        if (!Array.isArray(markers)) return [];
        return markers
            .map(item => item && item.place ? item.place : null)
            .filter(place => {
                if (!place) return false;
                const lat = Number(place.lat);
                const lng = Number(place.lng);
                return Number.isFinite(lat) && Number.isFinite(lng) && place.name;
            });
    }

    function safeAccessibility(place) {
        const a = place && place.accessibility ? place.accessibility : {};
        const scores = a.scores || {};
        return {
            mobility: Number.isFinite(Number(scores.mobility)) ? Number(scores.mobility) : 0,
            visual: Number.isFinite(Number(scores.visual)) ? Number(scores.visual) : 0,
            hearing: Number.isFinite(Number(scores.hearing)) ? Number(scores.hearing) : 0,
            cognitive: Number.isFinite(Number(scores.cognitive)) ? Number(scores.cognitive) : 0,
            age: Number.isFinite(Number(scores.age)) ? Number(scores.age) : 0
        };
    }

    function safeScore(place) {
        const s = safeAccessibility(place);
        return Math.round((s.mobility + s.visual + s.hearing + s.cognitive + s.age) / 5);
    }

    function safeMatches(place, type) {
        if (type === "all") return true;
        const a = place && place.accessibility ? place.accessibility : {};
        const score = safeAccessibility(place);

        // Prefer the score because every destination in the current data has scores.
        // Fall back to feature flags when a score is missing/zero.
        if (score[type] > 0) return score[type] >= 60;

        const group = type === "age" ? (a.ageRelated || {}) : (a[type] || {});
        return Object.values(group).some(Boolean);
    }

    function getPlacesWhenReady() {
        const list = safePlaceList();
        return list;
    }

    // ---------------- TRIP PLANNER ----------------
    function finalCreateAccessibleTrip() {
        const result = document.getElementById("tripResult");
        const typeEl = document.getElementById("plannerAccessibility");
        const daysEl = document.getElementById("tripDays");
        if (!result || !typeEl || !daysEl) return;

        const type = typeEl.value || "all";
        const days = Math.max(1, Math.min(7, parseInt(daysEl.value, 10) || 1));
        let places = getPlacesWhenReady();

        if (!places.length) {
            result.innerHTML = '<div class="trip-empty"><h3>⚠️ Destinations are still loading</h3><p>Please wait for the map to load and try again.</p></div>';
            return;
        }

        if (type !== "all") places = places.filter(p => safeMatches(p, type));
        places.sort((a, b) => safeScore(b) - safeScore(a));

        if (!places.length) {
            result.innerHTML = '<div class="trip-empty"><h3>😕 No matching destinations</h3><p>Try another accessibility requirement.</p></div>';
            return;
        }

        // A practical itinerary: at most 2 destinations per day, capped by available data.
        const maxPlaces = Math.min(places.length, days * 2);
        places = places.slice(0, maxPlaces);
        const itinerary = Array.from({ length: days }, (_, i) => ({ day: i + 1, places: [] }));
        places.forEach((p, i) => itinerary[i % days].places.push(p));

        const names = {
            all: "All accessibility needs",
            mobility: "Mobility-friendly",
            visual: "Visual-friendly",
            hearing: "Hearing-friendly",
            cognitive: "Cognitive-friendly",
            age: "Age-friendly"
        };

        let html = `
            <div class="trip-result-header">
                <h3>✨ Your ${days}-Day Accessible Trip</h3>
                <p>Preference: ${escapeHtml(names[type] || "All accessibility needs")}</p>
            </div>`;

        itinerary.forEach(day => {
            html += `<div class="trip-day"><h3>📅 Day ${day.day}</h3>`;
            if (!day.places.length) {
                html += `<div class="trip-empty"><p>No additional destination assigned for this day.</p></div>`;
            } else {
                day.places.forEach(place => {
                    const score = safeScore(place);
                    html += `
                        <div class="trip-place">
                            <img src="${escapeHtml(place.image || "")}" alt="${escapeHtml(place.name)}">
                            <div class="trip-place-info">
                                <h4>${escapeHtml(place.name)}</h4>
                                <p>📍 ${escapeHtml(place.location || place.state || "India")}</p>
                                <p>🏛 ${escapeHtml(place.category || "Tourist destination")}</p>
                                <span class="trip-score">Accessibility: ${score}/100</span>
                            </div>
                            <button type="button" class="trip-view-map-btn" data-place-name="${escapeHtml(place.name)}">🗺️ View on Map</button>
                        </div>`;
                });
            }
            html += `</div>`;
        });

        result.innerHTML = html;
        result.querySelectorAll(".trip-view-map-btn").forEach(btn => {
            btn.addEventListener("click", () => finalFocusPlace(btn.dataset.placeName));
        });
        result.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    // ---------------- SMART RECOMMENDATIONS ----------------
    function finalSmartRecommendations(type) {
        const result = document.getElementById("smartRecommendationResult");
        if (!result) return;

        let places = getPlacesWhenReady();
        if (!places.length) {
            result.innerHTML = '<div class="trip-empty"><h3>⚠️ Destinations are still loading</h3><p>Please wait for the map to load and try again.</p></div>';
            return;
        }

        type = type || "all";
        if (type !== "all") places = places.filter(p => safeMatches(p, type));
        places.sort((a, b) => safeScore(b) - safeScore(a));
        places = places.slice(0, 6);

        if (!places.length) {
            result.innerHTML = '<div class="trip-empty"><h3>😕 No matching destinations</h3><p>Try another accessibility requirement.</p></div>';
            return;
        }

        const labels = {
            all: "Best accessible destinations",
            mobility: "Best mobility-friendly destinations",
            visual: "Best visual-friendly destinations",
            hearing: "Best hearing-friendly destinations",
            cognitive: "Best cognitive-friendly destinations",
            age: "Best age-friendly destinations"
        };

        let html = `<div class="smart-recommendation-results">
            <div class="trip-result-header"><h3>✨ ${escapeHtml(labels[type] || labels.all)}</h3><p>Top destinations ranked by the accessibility information in your dataset.</p></div>
            <div class="smart-recommendations">`;

        places.forEach((place, index) => {
            html += `
                <article class="smart-recommendation-card">
                    <img src="${escapeHtml(place.image || "")}" alt="${escapeHtml(place.name)}">
                    <div class="smart-recommendation-content">
                        <span class="place-category">#${index + 1} · ${escapeHtml(place.category || "Destination")}</span>
                        <h3>${escapeHtml(place.name)}</h3>
                        <p class="smart-recommendation-location">📍 ${escapeHtml(place.location || place.state || "India")}</p>
                        <p class="smart-recommendation-description">${escapeHtml(place.description || "Accessible tourism destination in India.")}</p>
                        <div class="smart-score"><span>Accessibility Score</span><strong>${safeScore(place)}/100</strong></div>
                        <button type="button" class="smart-view-map" data-place-name="${escapeHtml(place.name)}">🗺️ View on Map</button>
                    </div>
                </article>`;
        });

        html += `</div></div>`;
        result.innerHTML = html;
        result.querySelectorAll(".smart-view-map").forEach(btn => {
            btn.addEventListener("click", () => finalFocusPlace(btn.dataset.placeName));
        });
        result.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    // ---------------- MAP FOCUS ----------------
    function finalFocusPlace(placeName) {
        const item = markers.find(x => x && x.place && x.place.name === placeName);
        if (!item || !item.place) {
            console.warn("Place not found:", placeName);
            return;
        }
        const lat = Number(item.place.lat);
        const lng = Number(item.place.lng);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            console.error("Invalid coordinates:", item.place.name, item.place.lat, item.place.lng);
            return;
        }
        const position = { lat, lng };
        if (map) {
            map.panTo(position);
            map.setZoom(15);
        }
        if (typeof showPlaceInfo === "function") showPlaceInfo(item.place, item.marker);
        const mapEl = document.getElementById("map");
        if (mapEl) mapEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    // Keep existing accessibility score helper safe everywhere.
    window.getOverallScore = safeScore;
    window.matchesAccessibilityFilter = safeMatches;
    window.createAccessibleTrip = finalCreateAccessibleTrip;
    window.getSmartRecommendations = finalSmartRecommendations;
    window.viewPlaceOnMap = finalFocusPlace;
    window.focusPlace = finalFocusPlace;

    // Replace the planner button once, after the DOM exists.
    function connectFinalFeatures() {
        const button = document.getElementById("createTripBtn");
        if (button) {
            const clean = button.cloneNode(true);
            button.parentNode.replaceChild(clean, button);
            clean.addEventListener("click", finalCreateAccessibleTrip);
        }
        console.log("✓ Final Trip Planner + Smart Recommendations connected.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", connectFinalFeatures, { once: true });
    } else {
        connectFinalFeatures();
    }
})();

// ============================================================
// FINAL FIX - ACCESSIBLE TRANSPORT + BOOKING
// ============================================================

(function () {
    "use strict";

    function getElement(id) {
        return document.getElementById(id);
    }

    function getTransportValues() {
        var from = "";
        var to = "";
        var date = "";
        var accessibility = "all";

        var firstFrom = getElement("transportFrom");
        var firstTo = getElement("transportTo");
        var firstDate = getElement("transportDate");
        var firstAccessibility = getElement("transportAccessibility");

        var secondFrom = getElement("travelFrom");
        var secondTo = getElement("travelTo");
        var secondDate = getElement("travelDate");

        if (firstFrom && firstFrom.value.trim() !== "") {
            from = firstFrom.value.trim();
        } else if (secondFrom) {
            from = secondFrom.value.trim();
        }

        if (firstTo && firstTo.value.trim() !== "") {
            to = firstTo.value.trim();
        } else if (secondTo) {
            to = secondTo.value.trim();
        }

        if (firstDate && firstDate.value !== "") {
            date = firstDate.value;
        } else if (secondDate) {
            date = secondDate.value;
        }

        if (firstAccessibility) {
            accessibility = firstAccessibility.value || "all";
        }

        return {
            from: from,
            to: to,
            date: date,
            accessibility: accessibility
        };
    }

    function transportMessage(text, isError) {
        var message = getElement("transportMessage");
        if (!message) return;

        message.textContent = text;
        message.classList.toggle("error", !!isError);
    }

    function buildBookingUrl(type, from, to) {
        var encodedFrom = encodeURIComponent(from);
        var encodedTo = encodeURIComponent(to);

        if (type === "flight") {
            return "https://www.ixigo.com/flights";
        }

        if (type === "train") {
            return "https://www.confirmtkt.com/";
        }

        if (type === "bus") {
            return "https://www.redbus.in/";
        }

        return "#";
    }

    function openBooking(type) {
        var values = getTransportValues();

        if (!values.from || !values.to) {
            transportMessage("Please enter both From and To locations first.", true);
            return;
        }

        var url = buildBookingUrl(type, values.from, values.to);
        if (!url || url === "#") return;

        transportMessage("Opening " + type + " booking for " + values.from + " to " + values.to + "...", false);
        window.open(url, "_blank", "noopener,noreferrer");
    }

    function createTransportCard(type, icon, title, description) {
        var card = document.createElement("div");
        card.className = "transport-result-card";

        var button = document.createElement("button");
        button.type = "button";
        button.className = "transport-book-btn";
        button.textContent = "Book " + title;
        button.addEventListener("click", function () {
            openBooking(type);
        });

        var iconEl = document.createElement("div");
        iconEl.className = "transport-result-icon";
        iconEl.textContent = icon;

        var content = document.createElement("div");
        content.className = "transport-result-content";

        var heading = document.createElement("h3");
        heading.textContent = title;

        var paragraph = document.createElement("p");
        paragraph.textContent = description;

        content.appendChild(heading);
        content.appendChild(paragraph);
        card.appendChild(iconEl);
        card.appendChild(content);
        card.appendChild(button);

        return card;
    }

    function renderTransportResults(values) {
        var results = getElement("transportResults");
        var recommended = getElement("recommendedTransport");

        if (recommended) {
            recommended.innerHTML = "";
            var recommendation = document.createElement("div");
            recommendation.className = "transport-recommendation";

            var recommendationTitle = document.createElement("h3");
            recommendationTitle.textContent = "Recommended travel options";

            var recommendationText = document.createElement("p");
            recommendationText.textContent = "Choose a mode of transport below. You will be redirected to the selected booking partner to complete your reservation.";

            recommendation.appendChild(recommendationTitle);
            recommendation.appendChild(recommendationText);
            recommended.appendChild(recommendation);
        }

        if (!results) return;

        results.innerHTML = "";

        results.appendChild(
            createTransportCard(
                "flight",
                "✈️",
                "Flight",
                "Compare and book flights for your journey."
            )
        );

        results.appendChild(
            createTransportCard(
                "train",
                "🚆",
                "Train",
                "Find and book train travel for your route."
            )
        );

        results.appendChild(
            createTransportCard(
                "bus",
                "🚌",
                "Bus",
                "Find and book bus travel between cities."
            )
        );

        transportMessage(
            "Transport options found for " + values.from + " to " + values.to + ".",
            false
        );

        if (results.scrollIntoView) {
            results.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }

    function finalSearchTransport() {
        var values = getTransportValues();

        if (!values.from || !values.to) {
            transportMessage("Please enter both your starting location and destination.", true);
            return;
        }

        if (values.from.toLowerCase() === values.to.toLowerCase()) {
            transportMessage("From and To locations cannot be the same.", true);
            return;
        }

        renderTransportResults(values);
    }

    function finalBookTransport(type) {
        openBooking(type);
    }

    window.searchTransport = finalSearchTransport;
    window.bookTransport = finalBookTransport;

    document.addEventListener("DOMContentLoaded", function () {
        var searchButton = getElement("searchTransportBtn");
        if (searchButton) {
            searchButton.onclick = finalSearchTransport;
        }

        document.querySelectorAll(".transport-option").forEach(function (button) {
            var text = (button.textContent || "").toLowerCase();

            if (text.indexOf("flight") !== -1) {
                button.onclick = function () { finalBookTransport("flight"); };
            } else if (text.indexOf("train") !== -1) {
                button.onclick = function () { finalBookTransport("train"); };
            } else if (text.indexOf("bus") !== -1) {
                button.onclick = function () { finalBookTransport("bus"); };
            }
        });
    });

    // ============================================================
    // FINAL GOOGLE MAPS LOADER
    // ============================================================
    // The HTML previously contained an empty Google Maps script.
    // This loader makes sure the API calls initMap only once.

    var googleMapsStarted = false;

    function loadGoogleMaps() {
        if (googleMapsStarted) return;
        googleMapsStarted = true;

        if (window.google && window.google.maps) {
            if (typeof window.initMap === "function") {
                window.initMap();
            }
            return;
        }

        var existing = document.querySelector("script[data-accessible-google-maps]");
        if (existing) return;

        var script = document.createElement("script");
        script.async = true;
        script.defer = true;
        script.dataset.accessibleGoogleMaps = "true";
        script.src = "https://maps.googleapis.com/maps/api/js?key=AIzaSyB7ahP9yxDi9Nk9faOmVExvyvGzVsr5SLg&callback=initMap";

        script.onerror = function () {
            var mapElement = getElement("map");
            if (mapElement) {
                mapElement.innerHTML = "<div style='padding:20px;text-align:center'>Google Maps could not be loaded. Check your Google Maps API key, billing, API restrictions, and internet connection.</div>";
            }
            console.error("Google Maps failed to load.");
        };

        document.head.appendChild(script);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", loadGoogleMaps, { once: true });
    } else {
        loadGoogleMaps();
    }

})();

console.log("Accessible Tourism India: final transport and map patch loaded.");



function connectMapReady() {

    function onReady() {

        var cardsContainer =

            document.getElementById("placeCards");


        if (cardsContainer) {

            cardsContainer.innerHTML = "";

        }


        var countElement =

            document.getElementById("placeCount");


        if (countElement) {

            countElement.textContent =

                "Search or select a filter";

        }

    }


    window.addEventListener("tourismMapReady", onReady);


    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", function () {

            if (typeof markers !== "undefined" && markers.length) onReady();

        }, { once: true });

    } else if (typeof markers !== "undefined" && markers.length) {

        onReady();

    }

}

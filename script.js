function getUniqueDestinations(list) {

    var seen = {};

    return (list || []).filter(function(place) {

        var key = String(

            place.id ||

            place.name ||

            place.title ||

            ""

        ).trim().toLowerCase();


        if (!key || seen[key]) {

            return false;

        }


        seen[key] = true;

        return true;

    });

}


function getAccessibilityScore(place) {

    var a = place.accessibility || {};


    var values = [

        Number(a.mobility) || 0,

        Number(a.visual) || 0,

        Number(a.hearing) || 0,

        Number(a.cognitive) || 0,

        Number(a.age) || 0

    ];


    var total = values.reduce(function(sum, value) {

        return sum + value;

    }, 0);


    return Math.max(0, Math.min(100, Math.round(total / values.length)));

}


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


// ========================================

// ACCESSIBLE TOURISM - APPLICATION LOGIC

// ========================================

// Map initialization and destination markers are isolated in map.js.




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


    if (typeof markers !== "undefined") {

        markers.forEach(function(item) {

            if (item.marker) {

                item.marker.setMap(null);

            }

        });

    }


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


    function scoreForType(place, type) {

        if (type === "all") return safeScore(place);

        const s = safeAccessibility(place);

        return Number(s[type]) || 0;

    }


    function safeMatches(place, type) {

        if (type === "all") return true;


        const score = scoreForType(place, type);

        const a = place && place.accessibility ? place.accessibility : {};


        if (score >= 60) return true;


        const group = type === "age" ? (a.ageRelated || {}) : (a[type] || {});

        return Object.values(group).some(Boolean);

    }


    function getPlacesWhenReady() {

        return safePlaceList();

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

            result.innerHTML = '<div class="trip-empty"><h3>Destinations are still loading</h3><p>Please wait for the map to load and try again.</p></div>';

            return;

        }


        // Current places data is the source of truth. Nothing is hard-coded.

        places = places.filter(Boolean);


        if (type !== "all") {

            places = places.filter(p => safeMatches(p, type));

        }


        // Rank for the requirement selected by the user, not by one fixed score.

        places.sort((a, b) => {

            const difference = scoreForType(b, type) - scoreForType(a, type);

            if (difference !== 0) return difference;

            return safeScore(b) - safeScore(a);

        });


        if (!places.length) {

            result.innerHTML = '<div class="trip-empty"><h3>No matching destinations</h3><p>There are no destinations matching this accessibility requirement in your current destination data.</p></div>';

            return;

        }


        // Show up to 3 destinations per day. The number of days now directly

        // controls the number of destination cards instead of always showing 4.

        const placesPerDay = 3;

        const maxPlaces = Math.min(places.length, days * placesPerDay);

        const selectedPlaces = places.slice(0, maxPlaces);


        const itinerary = Array.from(

            { length: days },

            (_, i) => ({ day: i + 1, places: [] })

        );


        selectedPlaces.forEach((place, index) => {

            itinerary[index % days].places.push(place);

        });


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

                <h3>Your ${days}-Day Accessible Trip</h3>

                <p>Preference: ${escapeHtml(names[type] || names.all)}</p>

                <p>${selectedPlaces.length} destination${selectedPlaces.length === 1 ? "" : "s"} selected from your current destination data.</p>

            </div>`;


        itinerary.forEach(day => {

            html += `<div class="trip-day"><h3>Day ${day.day}</h3>`;


            if (!day.places.length) {

                html += `<div class="trip-empty"><p>No additional destination available for this day.</p></div>`;

            } else {

                day.places.forEach(place => {

                    const selectedScore = scoreForType(place, type);

                    const overall = safeScore(place);


                    html += `

                        <div class="trip-place">

                            <img src="${escapeHtml(place.image || "")}" alt="${escapeHtml(place.name)}">

                            <div class="trip-place-info">

                                <h4>${escapeHtml(place.name)}</h4>

                                <p>Location: ${escapeHtml(place.location || place.state || "India")}</p>

                                <p>Category: ${escapeHtml(place.category || "Tourist destination")}</p>

                                <span class="trip-score">${escapeHtml(names[type] || "Accessibility")} Score: ${selectedScore}/100</span>

                                <span class="trip-score">Overall Accessibility: ${overall}/100</span>

                            </div>

                            <button type="button" class="trip-view-map-btn" data-place-name="${escapeHtml(place.name)}">View on Map</button>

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





/* ============================================================

   ACCESSIBLE TRAVEL AND TRANSPORT

   This section is self-contained and matches the current HTML.

============================================================ */


(function () {


    function el(id) {

        return document.getElementById(id);

    }


    function getFromInput() {

        return el("travelFrom") || el("transportFrom");

    }


    function getToInput() {

        return el("travelTo") || el("transportTo");

    }


    function getDateInput() {

        return el("travelDate") || el("transportDate");

    }


    function getAccessibilityInput() {

        return el("transportAccessibility");

    }


    function getMessage() {

        return el("transportMessage");

    }


    function showTransportMessage(text, type) {


        var message = getMessage();


        if (!message) {

            console.error(

                "Transport error: #transportMessage was not found."

            );

            return;

        }


        message.textContent = text;


        message.style.color =

            type === "error"

                ? "#dc2626"

                : type === "success"

                    ? "#0f766e"

                    : "#475569";

    }



    function getTransportData() {


        var fromInput = getFromInput();

        var toInput = getToInput();

        var dateInput = getDateInput();

        var accessibilityInput = getAccessibilityInput();


        return {


            fromInput: fromInput,


            toInput: toInput,


            dateInput: dateInput,


            from: fromInput

                ? fromInput.value.trim()

                : "",


            to: toInput

                ? toInput.value.trim()

                : "",


            date: dateInput

                ? dateInput.value

                : "",


            accessibility:

                accessibilityInput

                    ? accessibilityInput.value

                    : "all",


            passengers:

                el("passengers")

                    ? el("passengers").value

                    : "1"

        };

    }



    function transportName(type) {


        if (type === "flight") {

            return "Flight";

        }


        if (type === "train") {

            return "Train";

        }


        if (type === "bus") {

            return "Bus";

        }


        return "Transport";

    }



    function transportUrl(type) {


        if (type === "flight") {

            return "https://www.ixigo.com/flights";

        }


        if (type === "train") {

            return "https://www.confirmtkt.com/";

        }


        if (type === "bus") {

            return "https://www.redbus.in/";

        }


        return null;

    }



    function accessibilityText(type) {


        var names = {


            all:

                "Any accessibility requirement",


            mobility:

                "Mobility / Wheelchair",


            visual:

                "Visual Assistance",


            hearing:

                "Hearing Assistance",


            cognitive:

                "Cognitive Support",


            age:

                "Senior / Age Friendly"

        };


        return names[type] || names.all;

    }



    function formatDate(value) {


        if (!value) {

            return "";

        }


        var parts = value.split("-");


        if (parts.length !== 3) {

            return value;

        }


        return (

            parts[2] +

            "/" +

            parts[1] +

            "/" +

            parts[0]

        );

    }



    function validateTransport() {


        var data = getTransportData();


        if (

            !data.fromInput ||

            !data.toInput ||

            !data.dateInput ||

            !getMessage()

        ) {


            console.error(

                "Transport HTML elements are missing. Expected travelFrom, travelTo, travelDate and transportMessage."

            );


            showTransportMessage(

                "Transport section is not connected correctly.",

                "error"

            );


            return null;

        }



        if (data.from === "") {


            showTransportMessage(

                "Please enter your starting city or state.",

                "error"

            );


            data.fromInput.focus();


            return null;

        }



        if (data.to === "") {


            showTransportMessage(

                "Please enter your destination city or state.",

                "error"

            );


            data.toInput.focus();


            return null;

        }



        if (

            data.from.toLowerCase() ===

            data.to.toLowerCase()

        ) {


            showTransportMessage(

                "Starting location and destination cannot be the same.",

                "error"

            );


            return null;

        }



        if (data.date === "") {


            showTransportMessage(

                "Please select your travel date.",

                "error"

            );


            data.dateInput.focus();


            return null;

        }



        return data;

    }



    function showTransportResult() {


        var data = validateTransport();


        if (!data) {

            return false;

        }



        showTransportMessage(

            "✓ Journey found: " +

            data.from +

            " → " +

            data.to +

            " | " +

            formatDate(data.date) +

            " | " +

            data.passengers +

            " passenger(s). Choose Flight, Train or Bus below.",

            "success"

        );



        var panel =

            el("transport-booking-panel");


        var options =

            document.querySelector(

                ".transport-booking-panel"

            );


        if (options) {


            options.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

        }



        var result =

            el("recommendedTransport");


        if (result) {


            result.innerHTML =

                "<div class='transport-recommendation'>" +

                "<strong>🚆 Recommended transport</strong>" +

                "<p>" +

                "Route: " +

                escapeTransportText(data.from) +

                " → " +

                escapeTransportText(data.to) +

                "</p>" +

                "<p>" +

                "Accessibility: " +

                escapeTransportText(

                    accessibilityText(data.accessibility)

                ) +

                "</p>" +

                "</div>";

        }



        return true;

    }



    function escapeTransportText(value) {


        return String(value)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;")

            .replace(/'/g, "&#039;");

    }



    function searchTransport() {


        showTransportResult();

    }



    function bookTransport(type) {


        var data = validateTransport();


        if (!data) {

            return;

        }



        var url =

            transportUrl(type);


        if (!url) {


            showTransportMessage(

                "Please select a valid transport option.",

                "error"

            );


            return;

        }



        showTransportMessage(

            "Opening " +

            transportName(type) +

            " booking for " +

            data.from +

            " → " +

            data.to +

            "...",

            "success"

        );



        /*

           Open directly from the button click.

           This avoids popup-blocking problems caused by

           delayed callbacks.

        */


        window.open(

            url,

            "_blank"

        );

    }



    function swapTransportLocations() {


        var from = getFromInput();

        var to = getToInput();


        if (!from || !to) {

            return;

        }



        var temp = from.value;


        from.value =

            to.value;


        to.value =

            temp;

    }



    function setMinimumTransportDate() {


        var dateInput =

            getDateInput();


        if (!dateInput) {

            return;

        }



        var today =

            new Date();


        var year =

            today.getFullYear();


        var month =

            String(

                today.getMonth() + 1

            );


        var day =

            String(

                today.getDate()

            );



        if (month.length < 2) {

            month = "0" + month;

        }


        if (day.length < 2) {

            day = "0" + day;

        }



        dateInput.min =

            year +

            "-" +

            month +

            "-" +

            day;

    }



    function connectTransport() {


        setMinimumTransportDate();



        var searchButton =

            el("searchTransportBtn");


        if (searchButton) {


            /*

               Remove the inline onclick behaviour and

               attach one clean handler.

            */


            searchButton.onclick =

                function (event) {


                    event.preventDefault();


                    searchTransport();

                };

        }



        var swap =

            document.querySelector(

                ".transport-swap"

            );


        if (

            swap &&

            !swap.dataset.transportConnected

        ) {


            swap.dataset.transportConnected =

                "true";


            swap.addEventListener(

                "click",

                function (event) {


                    event.preventDefault();


                    swapTransportLocations();

                }

            );


            swap.addEventListener(

                "keydown",

                function (event) {


                    if (

                        event.key === "Enter" ||

                        event.key === " "

                    ) {


                        event.preventDefault();


                        swapTransportLocations();

                    }

                }

            );

        }



        console.log(

            "✓ Transport section connected."

        );

    }



    /*

       Expose these functions globally because the HTML

       currently uses onclick="searchTransport()" and

       onclick="bookTransport('flight')" etc.

    */


    window.searchTransport =

        searchTransport;


    window.bookTransport =

        bookTransport;


    window.swapTransportLocations =

        swapTransportLocations;



    if (

        document.readyState ===

        "loading"

    ) {


        document.addEventListener(

            "DOMContentLoaded",

            connectTransport,

            { once: true }

        );


    } else {


        connectTransport();

    }


})();



/* =========================================================

   HOTEL BOOKING

   Demo hotel suggestions + external booking redirect

========================================================= */


var hotelData = [

    {

        name: "Heritage Grand Hotel",

        city: "Agra",

        state: "Uttar Pradesh",

        rating: 4.5,

        price: "₹3,500 onwards",

        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80"

    },

    {

        name: "Royal Palace Hotel",

        city: "Jaipur",

        state: "Rajasthan",

        rating: 4.6,

        price: "₹4,200 onwards",

        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"

    },

    {

        name: "City View Hotel",

        city: "Mumbai",

        state: "Maharashtra",

        rating: 4.4,

        price: "₹4,800 onwards",

        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80"

    },

    {

        name: "Lake View Resort",

        city: "Udaipur",

        state: "Rajasthan",

        rating: 4.5,

        price: "₹3,900 onwards",

        image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80"

    },

    {

        name: "Riverside Hotel",

        city: "Bhubaneswar",

        state: "Odisha",

        rating: 4.3,

        price: "₹2,800 onwards",

        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"

    },

    {

        name: "Coastal Beach Resort",

        city: "Goa",

        state: "Goa",

        rating: 4.5,

        price: "₹5,200 onwards",

        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"

    },

    {

        name: "Golden Temple Stay",

        city: "Amritsar",

        state: "Punjab",

        rating: 4.4,

        price: "₹3,100 onwards",

        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80"

    },

    {

        name: "Pune City Residency",

        city: "Pune",

        state: "Maharashtra",

        rating: 4.2,

        price: "₹2,700 onwards",

        image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80"

    }

];


function escapeHotelText(value) {


    return String(value || "")

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");

}


function findHotels() {


    var destinationElement =

        document.getElementById("stayDestination");


    var checkInElement =

        document.getElementById("stayCheckIn");


    var checkOutElement =

        document.getElementById("stayCheckOut");


    var guestsElement =

        document.getElementById("stayGuests");


    var message =

        document.getElementById("staysMessage");


    var results =

        document.getElementById("staysResults");


    if (

        !destinationElement ||

        !checkInElement ||

        !checkOutElement ||

        !guestsElement ||

        !message ||

        !results

    ) {

        return;

    }


    var destination =

        destinationElement.value.trim().toLowerCase();


    var checkIn =

        checkInElement.value;


    var checkOut =

        checkOutElement.value;


    var guests =

        guestsElement.value;


    if (destination === "") {


        message.textContent =

            "Please enter your destination.";


        results.innerHTML =

            '<div class="stays-empty">' +

            '<span class="stays-empty-icon">📍</span>' +

            '<h3>Enter a destination</h3>' +

            '<p>Please enter a city or state to search for hotels.</p>' +

            '</div>';


        return;

    }


    if (checkIn === "" || checkOut === "") {


        message.textContent =

            "Please select both check-in and check-out dates.";


        results.innerHTML =

            '<div class="stays-empty">' +

            '<span class="stays-empty-icon">📅</span>' +

            '<h3>Select your dates</h3>' +

            '<p>Please choose your check-in and check-out dates.</p>' +

            '</div>';


        return;

    }


    if (checkOut <= checkIn) {


        message.textContent =

            "Check-out date must be after check-in date.";


        return;

    }


    var matchingHotels =

        hotelData.filter(function(hotel) {


            var searchable =

                (

                    hotel.name + " " +

                    hotel.city + " " +

                    hotel.state

                ).toLowerCase();


            return searchable.indexOf(destination) !== -1;

        });


    /*

       If we don't have a demo hotel for the exact city,

       show general hotel booking options for that destination.

    */

    if (matchingHotels.length === 0) {


        message.textContent =

            "No demo hotel cards are available for " +

            destinationElement.value +

            ". You can still search the booking partner.";


        results.innerHTML =

            '<div class="stays-empty">' +

            '<span class="stays-empty-icon">🏨</span>' +

            '<h3>Hotels are available on our booking partner</h3>' +

            '<p>Continue to the booking partner to see hotels for ' +

            escapeHotelText(destinationElement.value) +

            '.</p>' +

            '<button type="button" class="stay-book-btn" ' +

            'onclick="openHotelBooking()">' +

            '🏨 Search Hotels →' +

            '</button>' +

            '</div>';


        return;

    }


    message.textContent =

        matchingHotels.length +

        " hotel option" +

        (matchingHotels.length === 1 ? "" : "s") +

        " found for " +

        destinationElement.value +

        " for " +

        guests +

        (guests === "1" ? " guest." : " guests.");


    var cards = '<div class="stay-grid">';


    matchingHotels.forEach(function(hotel) {


        cards +=

            '<article class="stay-card">' +


                '<div class="stay-image-wrap">' +


                    '<img src="' +

                        escapeHotelText(hotel.image) +

                        '" alt="' +

                        escapeHotelText(hotel.name) +

                        '">' +


                '</div>' +


                '<div class="stay-content">' +


                    '<div class="stay-rating">' +

                        '⭐ ' + hotel.rating +

                    '</div>' +


                    '<h3>' +

                        escapeHotelText(hotel.name) +

                    '</h3>' +


                    '<p class="stay-location">' +

                        '📍 ' +

                        escapeHotelText(hotel.city) +

                        ', ' +

                        escapeHotelText(hotel.state) +

                    '</p>' +


                    '<p class="hotel-price">' +

                        escapeHotelText(hotel.price) +

                    '</p>' +


                    '<button type="button" ' +

                        'class="stay-book-btn" ' +

                        'onclick="openHotelBooking()">' +

                        '🏨 Book Hotel →' +

                    '</button>' +


                '</div>' +


            '</article>';

    });


    cards += '</div>';


    results.innerHTML = cards;

}


function openHotelBooking() {


    var destinationElement =

        document.getElementById("stayDestination");


    var destination =

        destinationElement

            ? destinationElement.value.trim()

            : "";


    var url =

        "https://www.booking.com/";


    if (destination !== "") {


        url +=

            "?ss=" +

            encodeURIComponent(destination);

    }


    window.open(

        url,

        "_blank",

        "noopener,noreferrer"

    );

}


window.findHotels = findHotels;

window.openHotelBooking = openHotelBooking;

/* ============================================================
   UBER BOOKING
============================================================ */
function bookUber() {
  const pickup = document.getElementById('uberPickup').value.trim();
  const dest = document.getElementById('uberDestination').value.trim();
  const rideType = document.getElementById('uberRideType').value;
  const msg = document.getElementById('uberMessage');

  if (!pickup || !dest) {
    msg.textContent = 'Please enter both a pickup location and a destination.';
    return;
  }

  const params = new URLSearchParams({
    action: 'setPickup',
    'pickup[formatted_address]': pickup,
    'dropoff[formatted_address]': dest
  });

  const url = `https://m.uber.com/ul/?${params.toString()}`;

  document.getElementById('uberRedirect').innerHTML =
    '<div class="redirect-card">' +
      '<h4>' + rideType.toUpperCase() + ' — ' + escapeHtml(pickup) + ' → ' + escapeHtml(dest) + '</h4>' +
      '<p>You\'ll continue to Uber to confirm your ride type, passengers and price.</p>' +
      '<a class="btn btn-dark" href="' + url + '" target="_blank" rel="noopener">Continue to Uber ↗</a>' +
    '</div>';

  msg.textContent = 'Opening Uber to request your ride.';

  window.open(url, '_blank', 'noopener');
}
window.bookUber = bookUber;
const FEEDBACK_API =
    "http://localhost:3000/api";


let feedbackRating = 0;
let feedbackPhotos = [];


/* =====================================================
   GET PROJECT LOCATIONS
===================================================== */

function getFeedbackDestinations() {

    const locations = new Set();

    try {

        if (
            typeof PLACES !== "undefined" &&
            Array.isArray(PLACES)
        ) {

            PLACES.forEach(
                function(place) {

                    if (
                        place &&
                        place.name
                    ) {

                        locations.add(
                            place.name
                        );

                    }

                }
            );

        }

    } catch (error) {}


    if (
        Array.isArray(
            window.PLACES
        )
    ) {

        window.PLACES.forEach(
            function(place) {

                if (
                    place &&
                    place.name
                ) {

                    locations.add(
                        place.name
                    );

                }

            }
        );

    }


    return Array
        .from(locations)
        .sort();
}


/* =====================================================
   POPULATE FEEDBACK LOCATION
===================================================== */

function loadFeedbackLocations() {

    const select =
        document.getElementById(
            "reviewDestination"
        );

    if (!select) return;


    const locations =
        getFeedbackDestinations();


    select.innerHTML =
        '<option value="">Select a destination</option>';


    locations.forEach(
        function(location) {

            const option =
                document.createElement(
                    "option"
                );

            option.value =
                location;

            option.textContent =
                "📍 " + location;

            select.appendChild(
                option
            );

        }
    );


    console.log(
        "Feedback locations:",
        locations
    );
}


/* =====================================================
   STAR RATING
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        const star =
            event.target.closest(
                ".star-btn"
            );

        if (!star) return;


        feedbackRating =
            Number(
                star.dataset.rating
            );


        document
            .querySelectorAll(
                ".star-btn"
            )
            .forEach(
                function(button) {

                    const number =
                        Number(
                            button.dataset.rating
                        );

                    button.classList.toggle(
                        "active",
                        number <=
                            feedbackRating
                    );

                }
            );


        const ratingText =
            document.getElementById(
                "ratingText"
            );


        if (ratingText) {

            ratingText.textContent =
                feedbackRating +
                "/5";

        }

    }
);


/* =====================================================
   SUBMIT FEEDBACK TO DATABASE
===================================================== */

document.addEventListener(
    "submit",
    async function(event) {

        if (
            event.target.id !==
            "reviewForm"
        ) {

            return;

        }


        event.preventDefault();


        const destination =
            document.getElementById(
                "reviewDestination"
            )?.value;


        const name =
            document.getElementById(
                "reviewName"
            )?.value.trim();


        const review =
            document.getElementById(
                "reviewText"
            )?.value.trim();


        const message =
            document.getElementById(
                "reviewMessage"
            );


        if (!destination) {

            if (message) {

                message.textContent =
                    "Please select a destination.";

            }

            return;

        }


        if (!name) {

            if (message) {

                message.textContent =
                    "Please enter your name.";

            }

            return;

        }


        if (!feedbackRating) {

            if (message) {

                message.textContent =
                    "Please select a rating.";

            }

            return;

        }


        if (!review) {

            if (message) {

                message.textContent =
                    "Please write a review.";

            }

            return;

        }


        const formData =
            new FormData();


        formData.append(
            "destination",
            destination
        );


        formData.append(
            "name",
            name
        );


        formData.append(
            "rating",
            feedbackRating
        );


        formData.append(
            "text",
            review
        );


        const photoInput =
            document.getElementById(
                "reviewPhotos"
            );


        if (
            photoInput &&
            photoInput.files
        ) {

            Array
                .from(
                    photoInput.files
                )
                .slice(0, 5)
                .forEach(
                    function(file) {

                        formData.append(
                            "photos",
                            file
                        );

                    }
                );

        }


        try {

            if (message) {

                message.textContent =
                    "Saving feedback...";

            }


            const response =
                await fetch(
                    FEEDBACK_API +
                    "/reviews",
                    {

                        method:
                            "POST",

                        body:
                            formData

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error ||
                    "Could not save feedback."
                );

            }


            if (message) {

                message.textContent =
                    "✓ Feedback saved successfully.";

            }


            document
                .getElementById(
                    "reviewForm"
                )
                ?.reset();


            feedbackRating = 0;


            document
                .querySelectorAll(
                    ".star-btn"
                )
                .forEach(
                    function(button) {

                        button.classList.remove(
                            "active"
                        );

                    }
                );


            loadFeedbackReviews();


        } catch (error) {

            console.error(error);


            if (message) {

                message.textContent =
                    "Database connection failed. " +
                    error.message;

            }

        }

    }
);


/* =====================================================
   LOAD REVIEWS FROM DATABASE
===================================================== */

async function loadFeedbackReviews() {

    try {

        const response =
            await fetch(
                FEEDBACK_API +
                "/reviews"
            );


        const data =
            await response.json();


        const list =
            document.getElementById(
                "reviewsList"
            );


        if (!list) return;


        if (
            !data.reviews ||
            !data.reviews.length
        ) {

            list.innerHTML =
                "<p>No reviews yet.</p>";

            return;

        }


        list.innerHTML =
            data.reviews
                .map(
                    function(review) {

                        return `

                        <div
                            class="review-card"
                        >

                            <strong>
                                ${review.name}
                            </strong>

                            <div>
                                ⭐ ${review.rating}/5
                            </div>

                            <strong>
                                📍 ${review.destination}
                            </strong>

                            <p>
                                ${review.text}
                            </p>


                            ${
                                review.photos
                                    ?.map(
                                        function(photo) {

                                            return `
                                            <img
                                                src="${photo.url}"
                                                style="
                                                    width:90px;
                                                    height:90px;
                                                    object-fit:cover;
                                                    border-radius:8px;
                                                    margin:5px;
                                                "
                                            >
                                            `;

                                        }
                                    )
                                    .join("") ||
                                ""
                            }


                            <button
                                type="button"
                                onclick="deleteFeedback(${review.id})"
                            >
                                🗑️ Delete
                            </button>

                        </div>

                        `;

                    }
                )
                .join("");


    } catch (error) {

        console.error(
            "Could not load reviews:",
            error
        );

    }

}


/* =====================================================
   DELETE FEEDBACK FROM DATABASE
===================================================== */

async function deleteFeedback(
    reviewId
) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this feedback?"
        );


    if (!confirmed) return;


    try {

        const response =
            await fetch(
                FEEDBACK_API +
                "/reviews/" +
                reviewId,
                {

                    method:
                        "DELETE"

                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.error ||
                "Could not delete feedback."
            );

        }


        alert(
            "Feedback deleted successfully."
        );


        loadFeedbackReviews();


    } catch (error) {

        alert(
            "Delete failed: " +
            error.message
        );

    }

}


/* =====================================================
   START FEEDBACK
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadFeedbackLocations();

        loadFeedbackReviews();

    }
);
/* =====================================================
   FEEDBACK — STAR RATING
===================================================== */

let feedbackRating = 0;


/* -----------------------------------------------------
   When user clicks a star
----------------------------------------------------- */

document.addEventListener(
    "click",
    function(event) {

        const star =
            event.target.closest(
                ".star-btn"
            );

        // If the clicked element is not a star,
        // do nothing.
        if (!star) {
            return;
        }


        // Get the rating from data-rating
        feedbackRating =
            Number(
                star.dataset.rating
            );


        /* ---------------------------------------------
           Highlight selected stars
        --------------------------------------------- */

        document
            .querySelectorAll(
                ".star-btn"
            )
            .forEach(
                function(button) {

                    const number =
                        Number(
                            button.dataset.rating
                        );


                    if (
                        number <=
                        feedbackRating
                    ) {

                        button.classList.add(
                            "active"
                        );

                    } else {

                        button.classList.remove(
                            "active"
                        );

                    }

                }
            );


        /* ---------------------------------------------
           Show rating text
        --------------------------------------------- */

        const ratingText =
            document.getElementById(
                "ratingText"
            );


        if (ratingText) {

            const ratingMessages = {

                1: "⭐ Poor",

                2: "⭐⭐ Needs Improvement",

                3: "⭐⭐⭐ Good",

                4: "⭐⭐⭐⭐ Very Good",

                5: "⭐⭐⭐⭐⭐ Excellent"

            };


            ratingText.textContent =
                ratingMessages[
                    feedbackRating
                ];

        }


        console.log(
            "Selected rating:",
            feedbackRating
        );

    }
);
/* =====================================================
   FEEDBACK — PHOTO UPLOAD & PREVIEW
===================================================== */

let feedbackPhotos = [];


/* -----------------------------------------------------
   When user selects photos
----------------------------------------------------- */

document.addEventListener(
    "change",
    function(event) {

        // Check whether this is our photo input
        if (
            event.target.id !==
            "reviewPhotos"
        ) {
            return;
        }


        const files =
            Array.from(
                event.target.files || []
            );


        /* ---------------------------------------------
           Maximum 5 photos
        --------------------------------------------- */

        if (
            files.length > 5
        ) {

            alert(
                "You can upload a maximum of 5 photos."
            );

        }


        // Keep only first 5 photos
        feedbackPhotos =
            files.slice(
                0,
                5
            );


        /* ---------------------------------------------
           Check that all files are images
        --------------------------------------------- */

        const invalidFile =
            feedbackPhotos.find(
                function(file) {

                    return !file.type.startsWith(
                        "image/"
                    );

                }
            );


        if (invalidFile) {

            alert(
                "Please select image files only."
            );

            feedbackPhotos = [];

            event.target.value = "";

            return;
        }


        /* ---------------------------------------------
           Show photo previews
        --------------------------------------------- */

        showFeedbackPhotoPreview();

    }
);


/* =====================================================
   SHOW PHOTO PREVIEW
===================================================== */

function showFeedbackPhotoPreview() {

    const preview =
        document.getElementById(
            "photoPreview"
        );


    if (!preview) {
        return;
    }


    // Clear previous previews
    preview.innerHTML = "";


    feedbackPhotos.forEach(
        function(file, index) {

            const reader =
                new FileReader();


            reader.onload =
                function(e) {

                    const container =
                        document.createElement(
                            "div"
                        );


                    container.className =
                        "feedback-photo-preview";


                    container.innerHTML = `

                        <img
                            src="${e.target.result}"
                            alt="Selected feedback photo"
                        >

                        <button
                            type="button"
                            class="remove-feedback-photo"
                            data-photo-index="${index}"
                        >
                            ×
                        </button>

                    `;


                    preview.appendChild(
                        container
                    );

                };


            reader.readAsDataURL(
                file
            );

        }
    );
}


/* =====================================================
   REMOVE SELECTED PHOTO
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        const button =
            event.target.closest(
                ".remove-feedback-photo"
            );


        if (!button) {
            return;
        }


        const index =
            Number(
                button.dataset.photoIndex
            );


        feedbackPhotos.splice(
            index,
            1
        );


        // Refresh preview
        showFeedbackPhotoPreview();


        // Reset input so the user can
        // select photos again
        const input =
            document.getElementById(
                "reviewPhotos"
            );


        if (input) {

            input.value = "";

        }

    }
);
/* =====================================================
   STEP 5E
   SUBMIT FEEDBACK TO DATABASE
===================================================== */

document.addEventListener(
    "submit",
    async function(event) {

        /* ---------------------------------------------
           Make sure this is the Feedback form
        --------------------------------------------- */

        if (
            event.target.id !==
            "reviewForm"
        ) {
            return;
        }


        /* ---------------------------------------------
           Stop normal page refresh
        --------------------------------------------- */

        event.preventDefault();


        /* ---------------------------------------------
           Get form values
        --------------------------------------------- */

        const destination =
            document.getElementById(
                "reviewDestination"
            )?.value.trim();


        const name =
            document.getElementById(
                "reviewName"
            )?.value.trim();


        const review =
            document.getElementById(
                "reviewText"
            )?.value.trim();


        const message =
            document.getElementById(
                "reviewMessage"
            );


        /* ---------------------------------------------
           VALIDATION
        --------------------------------------------- */

        if (!destination) {

            if (message) {

                message.textContent =
                    "❌ Please select a destination.";

            }

            return;
        }


        if (!name) {

            if (message) {

                message.textContent =
                    "❌ Please enter your name.";

            }

            return;
        }


        if (!feedbackRating) {

            if (message) {

                message.textContent =
                    "❌ Please select a rating.";

            }

            return;
        }


        if (!review) {

            if (message) {

                message.textContent =
                    "❌ Please write your review.";

            }

            return;
        }


        /* ---------------------------------------------
           CREATE FORM DATA
        --------------------------------------------- */

        const formData =
            new FormData();


        formData.append(
            "destination",
            destination
        );


        formData.append(
            "name",
            name
        );


        formData.append(
            "rating",
            feedbackRating
        );


        formData.append(
            "text",
            review
        );


        /* ---------------------------------------------
           ADD PHOTOS
        --------------------------------------------- */

        if (
            Array.isArray(
                feedbackPhotos
            )
        ) {

            feedbackPhotos
                .slice(0, 5)
                .forEach(
                    function(file) {

                        formData.append(
                            "photos",
                            file
                        );

                    }
                );

        }


        /* ---------------------------------------------
           SHOW SAVING MESSAGE
        --------------------------------------------- */

        if (message) {

            message.textContent =
                "⏳ Saving your feedback...";

            message.style.color =
                "#e0921f";

        }


        /* ---------------------------------------------
           SEND TO NODE.JS BACKEND
        --------------------------------------------- */

        try {

            const response =
                await fetch(
                    "http://localhost:3000/api/reviews",
                    {

                        method:
                            "POST",

                        body:
                            formData

                    }
                );


            /* -----------------------------------------
               Read server response
            ----------------------------------------- */

            const data =
                await response.json();


            /* -----------------------------------------
               Check for server error
            ----------------------------------------- */

            if (
                !response.ok
            ) {

                throw new Error(
                    data.error ||
                    "Could not save feedback."
                );

            }


            /* -----------------------------------------
               SUCCESS
            ----------------------------------------- */

            if (message) {

                message.textContent =
                    "✅ Feedback saved successfully!";

                message.style.color =
                    "#16794c";

            }


            console.log(
                "Feedback saved:",
                data
            );


            /* -----------------------------------------
               RESET FORM
            ----------------------------------------- */

            document
                .getElementById(
                    "reviewForm"
                )
                ?.reset();


            /* Reset rating */

            feedbackRating = 0;


            document
                .querySelectorAll(
                    ".star-btn"
                )
                .forEach(
                    function(button) {

                        button.classList.remove(
                            "active"
                        );

                    }
                );


            const ratingText =
                document.getElementById(
                    "ratingText"
                );


            if (ratingText) {

                ratingText.textContent =
                    "Choose a rating";

            }


            /* -----------------------------------------
               RESET PHOTOS
            ----------------------------------------- */

            feedbackPhotos = [];


            const photoPreview =
                document.getElementById(
                    "photoPreview"
                );


            if (photoPreview) {

                photoPreview.innerHTML =
                    "";

            }


            const photoInput =
                document.getElementById(
                    "reviewPhotos"
                );


            if (photoInput) {

                photoInput.value =
                    "";

            }


            /* -----------------------------------------
               LOAD REVIEWS AGAIN
            ----------------------------------------- */

            if (
                typeof loadFeedbackReviews ===
                "function"
            ) {

                loadFeedbackReviews();

            }


        } catch (error) {

            console.error(
                "Feedback database error:",
                error
            );


            /* -----------------------------------------
               CONNECTION ERROR
            ----------------------------------------- */

            if (message) {

                message.textContent =
                    "❌ Could not connect to the feedback database.";

                message.style.color =
                    "#b42318";

            }


            alert(
                "Database connection failed.\n\n" +
                "Make sure the backend is running:\n\n" +
                "npm start"
            );

        }

    }
);
/* ============================================================
   SUGAM YATRA FEEDBACK DATABASE
============================================================ */

let feedbackRating = 0;
let feedbackPhotos = [];


/* ============================================================
   LOAD DESTINATIONS FROM EXISTING MAP
============================================================ */

function loadFeedbackDestinations() {

    const select =
        document.getElementById(
            "reviewDestination"
        );

    if (!select) return;


    select.innerHTML =
        '<option value="">Select a destination</option>';


    /*
       Your existing project stores map places
       inside the "markers" array.
    */

    if (
        typeof markers === "undefined" ||
        !Array.isArray(markers)
    ) {

        console.warn(
            "Map destinations are not available yet."
        );

        return;

    }


    const destinations = [];


    markers.forEach(
        function(item) {

            if (
                item &&
                item.place &&
                item.place.name
            ) {

                destinations.push(
                    item.place.name
                );

            }

        }
    );


    /*
       Remove duplicates
    */

    const uniqueDestinations =
        [...new Set(destinations)];


    uniqueDestinations.forEach(
        function(name) {

            const option =
                document.createElement(
                    "option"
                );

            option.value =
                name;

            option.textContent =
                "📍 " + name;

            select.appendChild(
                option
            );

        }
    );


    console.log(
        "Feedback destinations loaded:",
        uniqueDestinations
    );

}


/* ============================================================
   STAR RATING
============================================================ */

document.addEventListener(
    "click",
    function(event) {

        const star =
            event.target.closest(
                ".star-btn"
            );


        if (!star) return;


        feedbackRating =
            Number(
                star.dataset.rating
            );


        document
            .querySelectorAll(
                ".star-btn"
            )
            .forEach(
                function(button) {

                    const value =
                        Number(
                            button.dataset.rating
                        );


                    button.classList.toggle(
                        "active",
                        value <=
                            feedbackRating
                    );

                }
            );


        const ratingText =
            document.getElementById(
                "ratingText"
            );


        if (ratingText) {

            ratingText.textContent =
                feedbackRating +
                " / 5";

        }

    }
);


/* ============================================================
   PHOTO SELECTION
============================================================ */

document.addEventListener(
    "change",
    function(event) {

        if (
            event.target.id !==
            "reviewPhotos"
        ) {
            return;
        }


        feedbackPhotos =
            Array
                .from(
                    event.target.files || []
                )
                .slice(0, 5);


        const preview =
            document.getElementById(
                "photoPreview"
            );


        if (!preview) return;


        preview.innerHTML = "";


        feedbackPhotos.forEach(
            function(file) {

                const reader =
                    new FileReader();


                reader.onload =
                    function(e) {

                        const img =
                            document.createElement(
                                "img"
                            );


                        img.src =
                            e.target.result;


                        img.style.width =
                            "90px";


                        img.style.height =
                            "90px";


                        img.style.objectFit =
                            "cover";


                        img.style.borderRadius =
                            "8px";


                        img.style.margin =
                            "5px";


                        preview.appendChild(
                            img
                        );

                    };


                reader.readAsDataURL(
                    file
                );

            }
        );

    }
);


/* ============================================================
   SUBMIT FEEDBACK
============================================================ */

document.addEventListener(
    "submit",
    async function(event) {

        if (
            event.target.id !==
            "reviewForm"
        ) {
            return;
        }


        event.preventDefault();


        const destination =
            document.getElementById(
                "reviewDestination"
            )?.value.trim();


        const name =
            document.getElementById(
                "reviewName"
            )?.value.trim();


        const text =
            document.getElementById(
                "reviewText"
            )?.value.trim();


        const message =
            document.getElementById(
                "reviewMessage"
            );


        /* VALIDATION */

        if (!destination) {

            message.textContent =
                "Please select a destination.";

            return;

        }


        if (!name) {

            message.textContent =
                "Please enter your name.";

            return;

        }


        if (!feedbackRating) {

            message.textContent =
                "Please select a rating.";

            return;

        }


        if (!text) {

            message.textContent =
                "Please write a review.";

            return;

        }


        /* CREATE FORM DATA */

        const formData =
            new FormData();


        formData.append(
            "destination",
            destination
        );


        formData.append(
            "name",
            name
        );


        formData.append(
            "rating",
            feedbackRating
        );


        formData.append(
            "text",
            text
        );


        /* ADD PHOTOS */

        feedbackPhotos.forEach(
            function(file) {

                formData.append(
                    "photos",
                    file
                );

            }
        );


        message.textContent =
            "Saving feedback...";


        try {

            const response =
                await fetch(
                    "/api/reviews",
                    {

                        method:
                            "POST",

                        body:
                            formData

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error ||
                    "Could not save feedback."
                );

            }


            message.textContent =
                "✅ Feedback saved successfully!";


            /* RESET */

            event.target.reset();


            feedbackRating = 0;

            feedbackPhotos = [];


            document
                .querySelectorAll(
                    ".star-btn"
                )
                .forEach(
                    function(star) {

                        star.classList.remove(
                            "active"
                        );

                    }
                );


            document
                .getElementById(
                    "ratingText"
                ).textContent =
                    "Choose a rating";


            document
                .getElementById(
                    "photoPreview"
                ).innerHTML =
                    "";


            loadFeedbackReviews();


        } catch (error) {

            console.error(
                "Feedback error:",
                error
            );


            message.textContent =
                "❌ " +
                error.message;

        }

    }
);


/* ============================================================
   LOAD REVIEWS
============================================================ */

async function loadFeedbackReviews() {

    const list =
        document.getElementById(
            "reviewsList"
        );


    if (!list) return;


    try {

        const response =
            await fetch(
                "/api/reviews"
            );


        const data =
            await response.json();


        if (
            !data.reviews ||
            data.reviews.length === 0
        ) {

            list.innerHTML =
                "<p>No reviews yet.</p>";

            return;

        }


        list.innerHTML =
            data.reviews
                .map(
                    function(review) {

                        const stars =
                            "★".repeat(
                                review.rating
                            ) +
                            "☆".repeat(
                                5 -
                                review.rating
                            );


                        const photos =
                            (review.photos || [])
                                .map(
                                    function(photo) {

                                        return `
                                            <img
                                                src="${photo.url}"
                                                style="
                                                    width:90px;
                                                    height:90px;
                                                    object-fit:cover;
                                                    border-radius:8px;
                                                    margin:5px;
                                                "
                                            >
                                        `;

                                    }
                                )
                                .join("");


                        return `

                            <div
                                class="review-card"
                                style="
                                    padding:15px;
                                    margin:15px 0;
                                    border:1px solid #ddd;
                                    border-radius:12px;
                                "
                            >

                                <h4>
                                    ${review.name}
                                </h4>

                                <div>
                                    ${stars}
                                </div>

                                <strong>
                                    📍 ${review.destination}
                                </strong>

                                <p>
                                    ${review.text}
                                </p>

                                <div>
                                    ${photos}
                                </div>

                                <button
                                    type="button"
                                    onclick="
                                        deleteFeedback(
                                            ${review.id}
                                        )
                                    "
                                >
                                    🗑️ Delete
                                </button>

                            </div>

                        `;

                    }
                )
                .join("");


    } catch (error) {

        console.error(
            "Could not load reviews:",
            error
        );

        list.innerHTML =
            "<p>Could not load reviews.</p>";

    }

}


/* ============================================================
   DELETE FEEDBACK
============================================================ */

async function deleteFeedback(id) {

    if (
        !confirm(
            "Delete this feedback?"
        )
    ) {
        return;
    }


    try {

        const response =
            await fetch(
                "/api/reviews/" +
                id,
                {
                    method:
                        "DELETE"
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.error ||
                "Delete failed."
            );

        }


        alert(
            "Feedback deleted successfully."
        );


        loadFeedbackReviews();


    } catch (error) {

        alert(
            "Delete failed: " +
            error.message
        );

    }

}


/* ============================================================
   INITIALIZE FEEDBACK
============================================================ */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        /*
           Wait briefly because the existing map
           creates the markers.
        */

        setTimeout(
            function() {

                loadFeedbackDestinations();

                loadFeedbackReviews();

            },
            1000
        );

    }
);
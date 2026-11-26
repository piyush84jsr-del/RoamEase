const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

function loadLocalEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const i = trimmed.indexOf("=");
    if (i < 0) continue;
    const key = trimmed.slice(0, i).trim();
    let value = trimmed.slice(i + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}
loadLocalEnv();

const db = require("./database");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const crypto = require('crypto');

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const AI_DEMO_MODE =
  String(process.env.AI_DEMO_MODE || (!process.env.GEMINI_API_KEY ? "true" : "false")).toLowerCase() === "true";

const PLACES_FILE = path.join(__dirname, "places-data.json");
let TOURISM_PLACES = [];
try {
  TOURISM_PLACES = JSON.parse(fs.readFileSync(PLACES_FILE, "utf8"));
  if (!Array.isArray(TOURISM_PLACES)) TOURISM_PLACES = [];
} catch (error) {
  console.error("Could not load places-data.json:", error.message);
}

const ADMIN_USERNAME = process.env.SUGAM_ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.SUGAM_ADMIN_PASSWORD || 'SugamAdmin@2026';
const adminTokens = new Set();

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!token || !adminTokens.has(token)) return res.status(401).json({ error: 'Admin login required.' });
  next();
}


/* =====================================================
   FOLDERS
===================================================== */

const uploadsDir =
    path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(
        uploadsDir,
        { recursive: true }
    );
}


/* =====================================================
   MIDDLEWARE
===================================================== */

app.use(cors());

app.use(
    express.json({
        limit: "1mb"
    })
);

app.use(
    express.urlencoded({
        extended: true
    })
);


/* =====================================================
   UPLOAD PHOTOS
===================================================== */

const storage =
    multer.diskStorage({

        destination:
            function(req, file, callback) {

                callback(
                    null,
                    uploadsDir
                );

            },

        filename:
            function(req, file, callback) {

                const ext =
                    path.extname(
                        file.originalname
                    ).toLowerCase();

                const safeExt =
                    [
                        ".jpg",
                        ".jpeg",
                        ".png",
                        ".webp",
                        ".gif"
                    ].includes(ext)
                        ? ext
                        : ".jpg";

                const filename =
                    Date.now() +
                    "-" +
                    Math.random()
                        .toString(36)
                        .substring(2, 10) +
                    safeExt;

                callback(
                    null,
                    filename
                );

            }

    });


const upload =
    multer({

        storage,

        limits: {

            files: 5,

            fileSize:
                5 * 1024 * 1024

        }

    });


/* =====================================================
   SERVE PHOTOS
===================================================== */

app.use(
    "/uploads",
    express.static(
        uploadsDir
    )
);


/* =====================================================
   IMPORTANT:
   SERVE YOUR EXISTING PROJECT FILES
   DIRECTLY FROM C:\Sih\sugam yatra
===================================================== */

app.use(
    express.static(
        __dirname
    )
);


/* =====================================================
   HOME PAGE
===================================================== */

app.get(
    "/",
    function(req, res) {

        res.sendFile(
            path.join(
                __dirname,
                "index.html"
            )
        );

    }
);


/* =====================================================
   DATABASE HEALTH CHECK
===================================================== */

app.get(
    "/api/health",
    function(req, res) {

        res.json({

            success: true,

            message:
                "Sugam Yatra Feedback Database is running."

        });

    }
);


/* =====================================================
   GET REVIEWS
===================================================== */

app.get(
    "/api/reviews",
    function(req, res) {

        try {

            const destination =
                req.query.destination;


            let reviews;


            if (
                destination &&
                destination !== "all"
            ) {

                reviews =
                    db.prepare(`
                        SELECT
                            id,
                            destination,
                            name,
                            rating,
                            review_text AS text,
                            created_at AS createdAt

                        FROM reviews

                        WHERE destination = ?

                        ORDER BY
                            datetime(created_at)
                            DESC
                    `)
                    .all(destination);

            } else {

                reviews =
                    db.prepare(`
                        SELECT
                            id,
                            destination,
                            name,
                            rating,
                            review_text AS text,
                            created_at AS createdAt

                        FROM reviews

                        ORDER BY
                            datetime(created_at)
                            DESC
                    `)
                    .all();

            }


            const photoQuery =
                db.prepare(`
                    SELECT
                        id,
                        filename,
                        original_name

                    FROM review_photos

                    WHERE review_id = ?

                    ORDER BY id ASC
                `);


            reviews =
                reviews.map(
                    function(review) {

                        const photos =
                            photoQuery
                                .all(review.id)
                                .map(
                                    function(photo) {

                                        return {

                                            id:
                                                photo.id,

                                            url:
                                                "/uploads/" +
                                                encodeURIComponent(
                                                    photo.filename
                                                ),

                                            name:
                                                photo.original_name

                                        };

                                    }
                                );


                        return {

                            ...review,

                            photos

                        };

                    }
                );


            const count =
                reviews.length;


            const average =
                count === 0

                    ? 0

                    : reviews.reduce(
                        function(
                            total,
                            review
                        ) {

                            return (
                                total +
                                Number(
                                    review.rating
                                )
                            );

                        },
                        0
                    ) / count;


            res.json({

                success: true,

                reviews,

                summary: {

                    count,

                    average:
                        Number(
                            average.toFixed(2)
                        )

                }

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({

                success: false,

                error:
                    "Could not load reviews."

            });

        }

    }
);


/* =====================================================
   SAVE REVIEW
===================================================== */

app.post(
    "/api/reviews",
    upload.array(
        "photos",
        5
    ),

    function(req, res) {

        const destination =
            String(
                req.body.destination || ""
            ).trim();


        const name =
            String(
                req.body.name || ""
            ).trim();


        const rating =
            Number(
                req.body.rating
            );


        const text =
            String(
                req.body.text || ""
            ).trim();


        if (!destination) {

            return res.status(400).json({

                error:
                    "Please select a destination."

            });

        }


        if (!name) {

            return res.status(400).json({

                error:
                    "Please enter your name."

            });

        }


        if (
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5
        ) {

            return res.status(400).json({

                error:
                    "Rating must be between 1 and 5."

            });

        }


        if (!text) {

            return res.status(400).json({

                error:
                    "Please write a review."

            });

        }


        const files =
            req.files || [];


        try {

            const insertReview =
                db.prepare(`
                    INSERT INTO reviews
                    (
                        destination,
                        name,
                        rating,
                        review_text
                    )

                    VALUES
                    (?, ?, ?, ?)
                `);


            const insertPhoto =
                db.prepare(`
                    INSERT INTO review_photos
                    (
                        review_id,
                        filename,
                        original_name
                    )

                    VALUES
                    (?, ?, ?)
                `);


            const transaction =
                db.transaction(
                    function() {

                        const result =
                            insertReview.run(
                                destination,
                                name,
                                rating,
                                text
                            );


                        const reviewId =
                            Number(
                                result.lastInsertRowid
                            );


                        files.forEach(
                            function(file) {

                                insertPhoto.run(

                                    reviewId,

                                    file.filename,

                                    file.originalname

                                );

                            }
                        );


                        return reviewId;

                    }
                );


            const reviewId =
                transaction();


            res.status(201).json({

                success: true,

                message:
                    "Feedback saved successfully.",

                reviewId

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({

                success: false,

                error:
                    "Could not save feedback."

            });

        }

    }
);


/* =====================================================
   ADMIN LOGIN
===================================================== */
app.post('/api/admin/login', function(req, res) {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '');
  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) return res.status(401).json({ success:false, error:'Invalid admin username or password.' });
  const token = crypto.randomBytes(32).toString('hex');
  adminTokens.add(token);
  res.json({ success:true, token });
});

app.post('/api/admin/logout', requireAdmin, function(req, res) {
  adminTokens.delete(req.headers['x-admin-token']);
  res.json({ success:true });
});

/* =====================================================
   DELETE REVIEW
===================================================== */

app.delete(
    "/api/reviews/:id",

    function(req, res) {

        const id =
            Number(
                req.params.id
            );


        if (
            !Number.isInteger(id)
        ) {

            return res.status(400).json({

                error:
                    "Invalid review ID."

            });

        }


        try {

            const result =
                db.prepare(`
                    DELETE FROM reviews
                    WHERE id = ?
                `)
                .run(id);


            if (
                result.changes === 0
            ) {

                return res.status(404).json({

                    error:
                        "Feedback not found."

                });

            }


            res.json({

                success: true,

                message:
                    "Feedback deleted successfully."

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({

                error:
                    "Could not delete feedback."

            });

        }

    }
);



/* =====================================================
   SOS / EMERGENCY
===================================================== */

app.post("/api/sos/log", (req, res) => {
    try {
        const body = req.body || {};
        const location = body.location || {};
        const user = body.user || {};

        if (!Number.isFinite(Number(location.lat)) ||
            !Number.isFinite(Number(location.lng))) {
            return res.status(400).json({
                success: false,
                error: "Valid GPS coordinates are required."
            });
        }

        console.log("🚨 SOS ALERT", {
            user: user.name || "Unknown user",
            phone: user.phone || "",
            latitude: Number(location.lat),
            longitude: Number(location.lng),
            mapsUrl: body.mapsUrl || "",
            createdAt: new Date().toISOString()
        });

        res.json({
            success: true,
            message: "SOS event recorded."
        });
    } catch (error) {
        console.error("SOS log error:", error);
        res.status(500).json({
            success: false,
            error: "Could not record SOS event."
        });
    }
});

app.post("/api/sos/send-sms", async (req, res) => {
    const { to, body } = req.body || {};

    if (!to || !body) {
        return res.status(400).json({
            success: false,
            error: "Recipient and message are required."
        });
    }

    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_FROM_NUMBER;

    if (!sid || !token || !from) {
        return res.status(503).json({
            success: false,
            configured: false,
            error: "SMS provider is not configured."
        });
    }

    try {
        const auth = Buffer.from(`${sid}:${token}`).toString("base64");

        const form = new URLSearchParams({
            To: String(to),
            From: String(from),
            Body: String(body)
        });

        const response = await fetch(
            `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`,
            {
                method: "POST",
                headers: {
                    "Authorization": `Basic ${auth}`,
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: form
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("SMS provider error:", data);
            return res.status(502).json({
                success: false,
                configured: true,
                error: "SMS provider rejected the message."
            });
        }

        res.json({
            success: true,
            configured: true,
            sid: data.sid || null
        });
    } catch (error) {
        console.error("SMS send error:", error);
        res.status(500).json({
            success: false,
            configured: true,
            error: "Could not send emergency SMS."
        });
    }
});

/* =====================================================
   START SERVER
===================================================== */


/* =====================================================
   ROAMEASE AI TRAVEL PLANNER
===================================================== */

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
}

function accessibilityMatches(place, requirements) {
  if (!requirements.length) return true;
  const a = place.accessibility || {};
  const map = {
    wheelchair: a.mobility?.wheelchair,
    ramp: a.mobility?.ramp,
    accessibleToilet: a.mobility?.accessibleToilet,
    parking: a.mobility?.parking,
    audioGuide: a.visual?.audioGuide,
    braille: a.visual?.braille,
    captions: a.hearing?.captions,
    signLanguage: a.hearing?.signLanguage,
    easyNavigation: a.cognitive?.easyNavigation,
    clearSignage: a.cognitive?.clearSignage,
    quietSpaces: a.cognitive?.quietSpaces,
    seating: a.ageRelated?.seating,
    restArea: a.ageRelated?.restArea,
    lowWalkingDistance: a.ageRelated?.lowWalkingDistance
  };
  return requirements.every(key => map[key] === true);
}

function accessibilityScore(place, requirements) {
  if (!requirements.length) return 0;
  const a = place.accessibility || {};
  const scores = a.scores || {};
  const groups = new Set();
  requirements.forEach(key => {
    if (["wheelchair","ramp","accessibleToilet","parking"].includes(key)) groups.add("mobility");
    if (["audioGuide","braille"].includes(key)) groups.add("visual");
    if (["captions","signLanguage"].includes(key)) groups.add("hearing");
    if (["easyNavigation","clearSignage","quietSpaces"].includes(key)) groups.add("cognitive");
    if (["seating","restArea","lowWalkingDistance"].includes(key)) groups.add("age");
  });
  const values = [...groups].map(group => Number(scores[group]) || 0);
  return values.length ? values.reduce((a,b) => a+b, 0) / values.length : 0;
}

function destinationScope(rawDestination) {
  const raw = normalize(rawDestination);
  const aliases = {
    bombay: "mumbai",
    "mumbai city": "mumbai",
    "new delhi": "delhi",
    bengaluru: "bengaluru",
    bangalore: "bengaluru",
    calcutta: "kolkata",
    madras: "chennai",
    bombai: "mumbai"
  };
  const destination = aliases[raw] || raw;

  if (!destination || destination === "india") return { type: "all", value: "india" };

  // Exact state match takes priority when the user names a state.
  if (TOURISM_PLACES.some(p => normalize(p.state) === destination)) {
    return { type: "state", value: destination };
  }

  // A city is the first component of our stored "City, State" location.
  if (TOURISM_PLACES.some(p => normalize(String(p.location || "").split(",")[0]) === destination)) {
    return { type: "city", value: destination };
  }

  // Accept "city, state" as an exact city scope.
  if (raw.includes(",")) {
    const city = normalize(raw.split(",")[0]);
    const state = normalize(raw.split(",")[1] || "");
    if (TOURISM_PLACES.some(p =>
      normalize(String(p.location || "").split(",")[0]) === city &&
      (!state || normalize(p.state) === state || normalize(String(p.location || "").split(",")[1] || "") === state)
    )) return { type: "city", value: city };
  }

  // Finally allow an exact attraction name as a single-place scope.
  if (TOURISM_PLACES.some(p => normalize(p.name) === destination)) {
    return { type: "place", value: destination };
  }

  return { type: "unknown", value: destination };
}

function isInDestinationScope(place, scope) {
  if (scope.type === "all") return true;
  if (scope.type === "state") return normalize(place.state) === scope.value;
  if (scope.type === "city") return normalize(String(place.location || "").split(",")[0]) === scope.value;
  if (scope.type === "place") return normalize(place.name) === scope.value;
  return false;
}

function candidatePlaces(request) {
  const scope = destinationScope(request.destination);
  const interests = Array.isArray(request.interests) ? request.interests.map(normalize) : [];
  const access = Array.isArray(request.accessibility) ? request.accessibility : [];

  if (scope.type === "unknown") return [];

  return TOURISM_PLACES
    .filter(place => isInDestinationScope(place, scope))
    .map(place => {
      const text = normalize([place.name, place.location, place.state, place.category, place.description].join(" "));
      let score = 1000; // Geographic scope is mandatory, not a soft preference.

      interests.forEach(interest => {
        if (normalize(place.category).includes(interest)) score += 35;
        if (text.includes(interest)) score += 8;
      });

      if (access.length) {
        score += accessibilityMatches(place, access) ? 80 : -80;
        score += accessibilityScore(place, access) / 10;
      }

      return { place, score };
    })
    .sort((a,b) => b.score - a.score)
    .map(item => item.place);
}

function compactPlaces(places) {
  return places.map(p => ({
    name: p.name,
    location: p.location,
    state: p.state,
    category: p.category,
    description: p.description,
    lat: p.lat,
    lng: p.lng,
    bestTime: p.bestTime,
    accessibility: p.accessibility
  }));
}

const TRAVEL_PLAN_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "title","summary","totalEstimatedCost","budgetStatus",
    "foodSuggestions","accommodationSuggestions","tips","days"
  ],
  properties: {
    title: { type: "string" },
    summary: { type: "string" },
    totalEstimatedCost: { type: "number" },
    budgetStatus: { type: "string" },
    foodSuggestions: { type: "string" },
    accommodationSuggestions: { type: "string" },
    tips: { type: "array", items: { type: "string" } },
    days: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["day","title","transport","dayCost","meals","accommodation","notes","places"],
        properties: {
          day: { type: "number" },
          title: { type: "string" },
          transport: { type: "string" },
          dayCost: { type: "number" },
          meals: { type: "string" },
          accommodation: { type: "string" },
          notes: { type: "string" },
          places: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["name","time","reason","accessibilityNote","walkingNote","estimatedCost"],
              properties: {
                name: { type: "string" },
                time: { type: "string" },
                reason: { type: "string" },
                accessibilityNote: { type: "string" },
                walkingNote: { type: "string" },
                estimatedCost: { type: "number" }
              }
            }
          }
        }
      }
    }
  }
};

function responseText(data) {
  if (typeof data.output_text === "string") return data.output_text;
  return (data.output || []).flatMap(item => item.content || [])
    .filter(content => content.type === "output_text")
    .map(content => content.text || "")
    .join("\n");
}

function parseJson(text) {
  try { return JSON.parse(text); } catch (_) {}
  const match = String(text || "").match(/\{[\s\S]*\}/);
  if (!match) return null;
  try { return JSON.parse(match[0]); } catch (_) { return null; }
}

async function callGemini(contents, systemInstruction, generationConfig = {}) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured. Add it to .env on the server.");
  }

  const response = await fetch(
    `${GEMINI_API_URL}${encodeURIComponent(GEMINI_MODEL)}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: {
          temperature: 0.3,
          ...generationConfig
        }
      })
    }
  );

  const raw = await response.text();
  let data;
  try { data = JSON.parse(raw); }
  catch (_) { throw new Error(`Gemini returned an invalid response (${response.status}).`); }

  if (!response.ok) {
    throw new Error(data?.error?.message || `Gemini request failed with status ${response.status}.`);
  }

  const text = (data.candidates?.[0]?.content?.parts || [])
    .map(part => part.text || "")
    .join("\n");
  if (!text.trim()) throw new Error("Gemini returned an empty response.");
  return text;
}

async function generateWithGemini(request, candidates, refinement) {
  const days = Math.max(1, Math.min(14, Number(request.days) || 1));
  const travelerCount = Number(request.travelers) || 1;

  const instructions = `
You are RoamEase, an accessible tourism AI travel planner.

Create a practical ${days}-day itinerary for:
Starting location: ${request.startLocation}
Destination: ${request.destination}
Budget: INR ${Number(request.budget) || 0}
Travelers: ${travelerCount}
Travel type: ${request.travelType || "any"}
Travel date: ${request.travelDate || "not specified"}
Transport: ${request.transportPreference || "any"}
Stay preference: ${request.stayPreference || "any"}
Interests: ${(request.interests || []).join(", ") || "not specified"}
Accessibility requirements: ${(request.accessibility || []).join(", ") || "none"}
User's natural-language request: ${request.userPrompt || "none"}

IMPORTANT SOURCE RULES:
- Tourist places must ONLY come from the supplied VERIFIED TOURISM PLACES.
- GEOGRAPHIC LOCK: every selected place must belong to the exact requested destination scope. If destination is a city such as Mumbai, select only records whose stored location city is Mumbai. Never substitute another city in the same state.
- If the verified candidate list contains too few places for the requested number of days, reuse only those verified local places or leave some time unfilled; NEVER add an outside place.
- Never invent a tourist attraction or accessibility feature.
- Accessibility notes must reflect the supplied place record.
- Do not claim live hotel/restaurant availability or live prices.
- Food suggestions may recommend local dishes/cuisine.
- Accommodation suggestions may recommend stay TYPE/AREA/style, but must not claim current availability.
- Do not invent exact walking distances. If exact distance is unavailable, describe the walking consideration qualitatively.
- Use the coordinates/order of verified places to create a sensible travel order.
- Keep the estimated total near or below the budget when practical.
- This is an estimate, not a live booking.
- Return ONLY valid JSON matching the supplied schema. Do not wrap it in Markdown fences.
${refinement ? `\nUSER REQUEST TO MODIFY THE EXISTING PLAN:\n${refinement}` : ""}

VERIFIED TOURISM PLACES:
${JSON.stringify(compactPlaces(candidates))}
`;

  const prompt = refinement
    ? `Current plan:\n${JSON.stringify(request.currentPlan)}\n\nModify it according to the user's instruction.`
    : "Create the best personalized itinerary now.";

  const text = await callGemini(
    [{ role: "user", parts: [{ text: `${instructions}\n\n${prompt}` }] }],
    "Follow the travel-planning instructions carefully. Use only the verified places supplied by the application.",
    {
      responseMimeType: "application/json",
      responseJsonSchema: TRAVEL_PLAN_SCHEMA,
      maxOutputTokens: 8192
    }
  );

  const plan = parseJson(text);
  if (!plan) throw new Error("Gemini returned a response that could not be converted into a travel plan.");
  return plan;
}

function findChatPlaces(message) {
  const words = normalize(message).split(/\s+/).filter(word => word.length > 2);
  return TOURISM_PLACES.map(place => {
    const haystack = normalize([place.name, place.location, place.state, place.category, place.description].join(" "));
    const score = words.reduce((total, word) => total + (haystack.includes(word) ? 1 : 0), 0);
    return { place, score };
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score)
    .slice(0, 15).map(item => item.place);
}

function validatePlan(plan, candidates, days) {
  const byName = new Map(candidates.map(p => [normalize(p.name), p]));
  if (!plan || !Array.isArray(plan.days) || plan.days.length !== days) {
    throw new Error(`The AI must return exactly ${days} days.`);
  }

  for (const day of plan.days) {
    day.places = (day.places || []).map(item => {
      const verified = byName.get(normalize(item.name));
      if (!verified) return null;
      return {
        ...item,
        name: verified.name,
        location: verified.location,
        state: verified.state,
        category: verified.category,
        lat: verified.lat,
        lng: verified.lng,
        accessibility: verified.accessibility
      };
    }).filter(Boolean);
  }

  if (!plan.days.some(day => day.places.length)) {
    throw new Error("The AI did not select any verified tourism destination.");
  }

  return plan;
}

function demoPlan(request, candidates) {
  const days = Math.max(1, Math.min(14, Number(request.days) || 1));
  const perDay = Math.min(3, Math.max(1, Math.ceil(candidates.length / days)));
  const selected = candidates.slice(0, days * perDay);
  const daily = Math.round((Number(request.budget) || 0) / days);

  return {
    title: `${request.destination} — ${days}-Day RoamEase Plan`,
    summary: "Demo plan generated from RoamEase's verified tourism data. Add a Gemini API key for the real AI planner.",
    totalEstimatedCost: daily * days,
    budgetStatus: "Demo estimate",
    foodSuggestions: "Try local regional dishes and choose restaurants that suit your accessibility and budget needs.",
    accommodationSuggestions: "Choose an accessible stay close to the main attractions to reduce unnecessary travel.",
    tips: [
      "Confirm current opening hours before visiting.",
      "Confirm accessibility arrangements with the destination before travelling.",
      "Keep some flexibility for weather and local travel conditions."
    ],
    days: Array.from({length: days}, (_, i) => {
      const places = selected.slice(i * perDay, (i + 1) * perDay);
      return {
        day: i + 1,
        title: places[0]?.location || `Travel day ${i + 1}`,
        transport: "Follow the places in the listed order and use the selected transport preference.",
        dayCost: daily,
        meals: "Choose local food within the daily budget.",
        accommodation: "Accessible stay near the planned route.",
        notes: "Demo itinerary; real AI refinement is enabled when AI_DEMO_MODE=false and Gemini is configured.",
        places: places.map((p, index) => ({
          name: p.name,
          time: index === 0 ? "Morning" : index === 1 ? "Afternoon" : "Evening",
          reason: p.description,
          accessibilityNote: request.accessibility?.length
            ? (accessibilityMatches(p, request.accessibility)
              ? "Matches the requested accessibility requirements in the verified destination record."
              : "Does not match every requested accessibility requirement.")
            : "No special accessibility requirement was selected.",
          walkingNote: p.accessibility?.ageRelated?.lowWalkingDistance
            ? "The destination record indicates low walking distance support."
            : "The destination record does not indicate low walking-distance support.",
          estimatedCost: Math.round(daily / Math.max(1, places.length))
        }))
      };
    })
  };
}

app.get("/api/travel-plan/status", (req, res) => {
  res.json({
    success: true,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    demoMode: AI_DEMO_MODE,
    model: GEMINI_MODEL,
    verifiedPlaces: TOURISM_PLACES.length
  });
});

app.post("/api/travel-plan", async (req, res) => {
  try {
    const request = req.body || {};
    const days = Number(request.days);
    const budget = Number(request.budget);
    const travelers = Number(request.travelers);

    if (!String(request.startLocation || "").trim()) return res.status(400).json({success:false,error:"Please enter your starting location."});
    if (!String(request.destination || "").trim()) return res.status(400).json({success:false,error:"Please enter your destination."});
    if (!Number.isInteger(days) || days < 1 || days > 14) return res.status(400).json({success:false,error:"Days must be between 1 and 14."});
    if (!Number.isFinite(budget) || budget <= 0) return res.status(400).json({success:false,error:"Please enter a valid budget."});
    if (!Number.isInteger(travelers) || travelers < 1 || travelers > 20) return res.status(400).json({success:false,error:"Travelers must be between 1 and 20."});

    const candidates = candidatePlaces(request);
    if (!candidates.length) return res.status(400).json({success:false,error:`No verified tourism places were found inside the requested destination: ${request.destination}. Try a city/state name such as Mumbai or Maharashtra.`});

    let plan;
    let usedFallback = false;

    if (AI_DEMO_MODE) {
      plan = demoPlan(request, candidates);
      usedFallback = true;
    } else {
      try {
        plan = validatePlan(
          await generateWithGemini(request, candidates),
          candidates,
          days
        );
      } catch (aiError) {
        // Never leave the website with a broken planner when the AI service
        // is temporarily unavailable. Return a useful verified-data plan.
        console.error("RoamEase AI service unavailable; using fallback planner:", aiError.message);
        plan = demoPlan(request, candidates);
        usedFallback = true;
      }
    }

    res.json({
      success: true,
      ai: !usedFallback,
      fallback: usedFallback,
      model: usedFallback ? "verified-data-planner" : GEMINI_MODEL,
      plan
    });
  } catch (error) {
    console.error("RoamEase AI planner:", error);
    res.status(500).json({success:false,error:error.message || "Could not generate the travel plan."});
  }
});

app.post("/api/travel-plan/refine", async (req, res) => {
  try {
    const {request, currentPlan, instruction} = req.body || {};
    if (!request || !currentPlan || !Array.isArray(currentPlan.days)) return res.status(400).json({success:false,error:"A current travel plan is required."});
    if (!String(instruction || "").trim()) return res.status(400).json({success:false,error:"Tell the AI what you want to change."});
    const candidates = candidatePlaces(request);
    if (!candidates.length) return res.status(400).json({success:false,error:`No verified tourism places were found inside the requested destination: ${request.destination}.`});

    if (AI_DEMO_MODE) {
      const fallback = demoPlan(request, candidates);
      fallback.summary = "Your plan was refreshed using RoamEase's verified tourism data. Connect Gemini for natural-language refinements.";
      return res.json({
        success: true,
        ai: false,
        fallback: true,
        model: "verified-data-planner",
        plan: fallback
      });
    }

    try {
      const plan = validatePlan(
        await generateWithGemini({...request, currentPlan}, candidates, instruction),
        candidates,
        Number(request.days)
      );

      return res.json({success:true,ai:true,fallback:false,model:GEMINI_MODEL,plan});
    } catch (aiError) {
      console.error("RoamEase AI refinement unavailable; keeping current plan:", aiError.message);
      currentPlan.summary = "Your current plan is still available. The AI service was temporarily unavailable, so no changes were made.";
      return res.json({
        success: true,
        ai: false,
        fallback: true,
        model: "verified-data-planner",
        plan: currentPlan
      });
    }
  } catch (error) {
    console.error("RoamEase AI refinement:", error);
    res.status(500).json({success:false,error:error.message || "Could not refine the travel plan."});
  }
});


/* =====================================================
   GEMINI TOURISM CHATBOT
===================================================== */
app.post("/api/chat", async (req, res) => {
  try {
    if (AI_DEMO_MODE || !process.env.GEMINI_API_KEY) {
      return res.status(503).json({ success: false, error: "Gemini is not configured yet. Add GEMINI_API_KEY to the server .env file and set AI_DEMO_MODE=false." });
    }

    const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    if (!messages.length) return res.status(400).json({ success: false, error: "Send a message to start the chat." });
    if (messages.length > 12) return res.status(400).json({ success: false, error: "Please send no more than 12 recent chat messages." });

    const safeMessages = [];
    for (const item of messages) {
      const role = item?.role;
      const content = typeof item?.content === "string" ? item.content.trim() : "";
      if (!["user", "model"].includes(role) || !content || content.length > 2000) {
        return res.status(400).json({ success: false, error: "Each message must have a valid role and contain 1–2000 characters." });
      }
      safeMessages.push({ role, parts: [{ text: content }] });
    }
    if (safeMessages[safeMessages.length - 1].role !== "user") {
      return res.status(400).json({ success: false, error: "The latest chat message must be from the user." });
    }

    const latestQuestion = safeMessages[safeMessages.length - 1].parts[0].text;
    const relevantPlaces = findChatPlaces(latestQuestion);
    const systemInstruction = `You are RoamEase's friendly AI tourism assistant for India. Help users with Indian destinations, heritage, culture, trip ideas and accessibility-aware travel. Be clear and practical. Do not claim live opening hours, ticket prices, transport status, hotel availability or restaurant availability. Tell users to verify such details with official sources. Never invent accessibility facilities. If the supplied VERIFIED PLACE RECORDS contain relevant information, use it accurately. If a fact is not in the records and you are unsure, say so rather than inventing it. Keep answers reasonably concise.\n\nVERIFIED PLACE RECORDS RELEVANT TO THE LATEST QUESTION:\n${JSON.stringify(compactPlaces(relevantPlaces))}`;

    const reply = await callGemini(safeMessages, systemInstruction, { maxOutputTokens: 1200 });
    return res.json({ success: true, reply, model: GEMINI_MODEL });
  } catch (error) {
    console.error("RoamEase Gemini chatbot:", error.message);
    return res.status(502).json({ success: false, error: "The AI assistant could not respond right now. Please try again shortly." });
  }
});

/* =====================================================
   AI LOCAL LANGUAGE ASSISTANT
   Separate endpoint; existing /api/chat and planner routes remain unchanged.
===================================================== */
const ROAMEASE_TRANSLATION_LANGUAGES = new Set([
  "English", "Hindi", "Odia", "Bengali", "Tamil", "Telugu", "Kannada",
  "Malayalam", "Marathi", "Gujarati", "Punjabi", "Assamese", "Urdu"
]);

app.post("/api/translate", async (req, res) => {
  try {
    if (AI_DEMO_MODE || !process.env.GEMINI_API_KEY) {
      return res.status(503).json({ success: false, error: "The AI translator is unavailable. Configure the Gemini API key and set AI_DEMO_MODE=false." });
    }

    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
    const sourceLanguage = typeof req.body?.sourceLanguage === "string" ? req.body.sourceLanguage : "auto";
    const targetLanguage = typeof req.body?.targetLanguage === "string" ? req.body.targetLanguage : "";

    if (!text || text.length > 1000) {
      return res.status(400).json({ success: false, error: "Enter a message between 1 and 1000 characters." });
    }
    if (sourceLanguage !== "auto" && !ROAMEASE_TRANSLATION_LANGUAGES.has(sourceLanguage)) {
      return res.status(400).json({ success: false, error: "The source language is not supported." });
    }
    if (!ROAMEASE_TRANSLATION_LANGUAGES.has(targetLanguage)) {
      return res.status(400).json({ success: false, error: "Please select a supported target language." });
    }
    if (sourceLanguage === targetLanguage) {
      return res.json({ success: true, translation: text, sourceLanguage, targetLanguage, model: "no-translation-needed" });
    }

    const instruction = `You are RoamEase's careful travel translator. Translate the user's message into ${targetLanguage}. ${sourceLanguage === "auto" ? "Detect the source language automatically." : `The source language is ${sourceLanguage}.`} Preserve the exact meaning, names, numbers, locations and polite tone. Use natural, commonly understood wording for travellers in India. Do not answer the message, add advice, or invent details. Return only the translated text. If a phrase is ambiguous, choose the most likely literal travel meaning.`;
    const translated = await callGemini(
      [{ role: "user", parts: [{ text }] }],
      instruction,
      { temperature: 0.1, maxOutputTokens: 500 }
    );

    return res.json({ success: true, translation: translated.trim(), sourceLanguage, targetLanguage, model: GEMINI_MODEL });
  } catch (error) {
    console.error("RoamEase language translation:", error.message);
    return res.status(502).json({ success: false, error: "Translation failed right now. Please try again." });
  }
});

app.listen(
    PORT,
    function() {

        console.log(
            "========================================"
        );

        console.log(
            "Sugam Yatra Feedback Server Started"
        );

        console.log(
            "Website:"
        );

        console.log(
            "http://localhost:" + PORT
        );

        console.log(
            "========================================"
        );

    }
);
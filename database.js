const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

const dataDir = path.join(__dirname, "data");

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(
    path.join(dataDir, "sugam-yatra.db")
);

db.pragma("journal_mode = WAL");

db.exec(`
    CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        destination TEXT NOT NULL,
        name TEXT NOT NULL,
        rating INTEGER NOT NULL
            CHECK(rating >= 1 AND rating <= 5),
        review_text TEXT NOT NULL,
        created_at TEXT NOT NULL
            DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS review_photos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        review_id INTEGER NOT NULL,
        filename TEXT NOT NULL,
        original_name TEXT,
        created_at TEXT NOT NULL
            DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY(review_id)
        REFERENCES reviews(id)
        ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS
        idx_reviews_destination
        ON reviews(destination);

    CREATE INDEX IF NOT EXISTS
        idx_review_photos_review
        ON review_photos(review_id);


    CREATE TABLE IF NOT EXISTS sos_contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_email TEXT NOT NULL,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        type TEXT NOT NULL DEFAULT 'relative',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_email, phone)
    );

    CREATE INDEX IF NOT EXISTS
        idx_sos_contacts_user
        ON sos_contacts(user_email);
`);

module.exports = db;
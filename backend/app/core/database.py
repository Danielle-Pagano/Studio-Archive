import sqlite3
from contextlib import contextmanager

from .config import DATABASE_PATH


def get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database() -> None:
    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS artworks (
                id TEXT PRIMARY KEY,
                inventory_number TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                image TEXT NOT NULL DEFAULT '',
                year INTEGER NOT NULL,
                medium TEXT NOT NULL,
                dimensions TEXT NOT NULL DEFAULT '',
                price TEXT NOT NULL DEFAULT '',
                status TEXT NOT NULL,
                series TEXT NOT NULL DEFAULT '',
                current_location TEXT NOT NULL DEFAULT '',
                description TEXT NOT NULL DEFAULT '',
                notes TEXT NOT NULL DEFAULT '',
                tags TEXT NOT NULL DEFAULT '[]',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS shows (
                id TEXT PRIMARY KEY,
                show_title TEXT NOT NULL,
                venue TEXT NOT NULL,
                city_state TEXT NOT NULL,
                deadline TEXT NOT NULL,
                entry_fee TEXT NOT NULL DEFAULT '',
                status TEXT NOT NULL,
                contact_person TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS show_artworks (
                show_id TEXT NOT NULL,
                artwork_id TEXT NOT NULL,
                PRIMARY KEY (show_id, artwork_id),
                FOREIGN KEY (show_id) REFERENCES shows(id) ON DELETE CASCADE,
                FOREIGN KEY (artwork_id) REFERENCES artworks(id) ON DELETE CASCADE
            )
            """
        )
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS contacts (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                relationship_type TEXT NOT NULL,
                context TEXT NOT NULL DEFAULT '',
                city_location TEXT NOT NULL DEFAULT '',
                preferred_contact_method TEXT NOT NULL DEFAULT '',
                email TEXT NOT NULL DEFAULT '',
                phone_number TEXT NOT NULL DEFAULT '',
                website TEXT NOT NULL DEFAULT '',
                instagram TEXT NOT NULL DEFAULT '',
                last_meaningful_touchpoint TEXT NOT NULL DEFAULT '',
                follow_up_date TEXT NOT NULL DEFAULT '',
                notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )
        connection.commit()


@contextmanager
def get_db():
    connection = get_connection()
    try:
        yield connection
    finally:
        connection.close()

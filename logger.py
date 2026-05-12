"""
Logging actions to CSV for tracking progress.
"""

import os
import csv
from datetime import datetime
from config import LOG_FILE


def ensure_log_file():
    """Create log file with headers if it doesn't exist."""
    os.makedirs(os.path.dirname(LOG_FILE), exist_ok=True)
    if not os.path.exists(LOG_FILE):
        with open(LOG_FILE, "w", newline="") as f:
            writer = csv.writer(f)
            writer.writerow(["timestamp", "username", "action", "status"])


def log_action(username: str, action: str, status: str):
    """Append an action result to the log file."""
    ensure_log_file()
    with open(LOG_FILE, "a", newline="") as f:
        writer = csv.writer(f)
        writer.writerow([
            datetime.now().isoformat(),
            username,
            action,
            status,
        ])


def get_processed_usernames() -> set:
    """Get set of usernames already processed (to skip on re-runs)."""
    if not os.path.exists(LOG_FILE):
        return set()

    processed = set()
    with open(LOG_FILE, "r") as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row["status"] in ("blocked", "followed", "already_blocked", "already_following"):
                processed.add(row["username"])
    return processed

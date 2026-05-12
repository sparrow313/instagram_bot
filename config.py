import os
from dotenv import load_dotenv

load_dotenv()

# Instagram credentials
INSTAGRAM_USERNAME = os.getenv("INSTAGRAM_USERNAME")
INSTAGRAM_PASSWORD = os.getenv("INSTAGRAM_PASSWORD")

# Paths
USERNAMES_FILE = "data/usernames.xlsx"
SESSION_FILE = "sessions/state.json"
LOG_FILE = "logs/actions.csv"

# Delays (seconds) — randomized between min and max
DELAY_MIN = 4
DELAY_MAX = 9

# How many accounts to process per run (stay safe)
BATCH_SIZE = 20

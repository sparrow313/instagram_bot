"""
Instagram Blocker - Main entry point.

Usage:
    python main.py              # Block users from the Excel list
    python main.py --login      # Just login and save session (run this first!)
    python main.py --action follow  # Follow instead of block
"""

import argparse
import pandas as pd
from playwright.sync_api import sync_playwright

from config import USERNAMES_FILE, BATCH_SIZE, LOG_FILE
from browser import ensure_dirs, launch_browser, create_context, save_session, login
from actions import block_user, follow_user, random_delay
from logger import log_action, get_processed_usernames


def load_usernames() -> pd.DataFrame:
    """Load usernames from Excel file."""
    df = pd.read_excel(USERNAMES_FILE)
    # Add columns if they don't exist
    if "status" not in df.columns:
        df["status"] = ""
    if "blocked" not in df.columns:
        df["blocked"] = ""
    return df


def mark_status(df: pd.DataFrame, username: str, action: str, status: str):
    """Mark a username's status in the appropriate column."""
    if action == "block":
        df.loc[df["username"] == username, "blocked"] = status
    else:
        df.loc[df["username"] == username, "status"] = status


def save_excel(df: pd.DataFrame):
    """Save the DataFrame back to Excel. Retries if file is locked."""
    for attempt in range(3):
        try:
            df.to_excel(USERNAMES_FILE, index=False)
            return
        except PermissionError:
            if attempt < 2:
                print(f"[!] Cannot save {USERNAMES_FILE} - file is open. Close it and press Enter.")
                input("Press Enter to retry...")
            else:
                print(f"[!] Could not save to {USERNAMES_FILE}. Saving backup to data/usernames_backup.xlsx")
                df.to_excel("data/usernames_backup.xlsx", index=False)


def run_login_only():
    """Launch browser, login, save session, then exit."""
    with sync_playwright() as p:
        browser = launch_browser(p)
        context = create_context(browser)
        page = context.new_page()

        login(page)
        save_session(context)

        print("\n[*] Session saved. You can close the browser.")
        print("[*] Next time, run: python main.py")
        input("Press Enter to close...")

        browser.close()


def run_automation(action: str = "block"):
    """Main automation loop: load usernames, process each one."""
    df = load_usernames()

    # Filter based on action — check the appropriate column
    if action == "block":
        remaining_df = df[(df["blocked"].isna()) | (df["blocked"] == "")]
    else:
        remaining_df = df[(df["status"].isna()) | (df["status"] == "")]

    remaining = remaining_df["username"].tolist()

    if not remaining:
        print("[*] All usernames have already been processed!")
        return

    # Limit to batch size
    batch = remaining[:BATCH_SIZE]
    print(f"[*] Processing {len(batch)} of {len(remaining)} remaining usernames...")
    print(f"[*] Action: {action}")
    print()

    with sync_playwright() as p:
        browser = launch_browser(p)
        context = create_context(browser)
        page = context.new_page()

        # Verify login
        login(page)

        for i, username in enumerate(batch, 1):
            print(f"[{i}/{len(batch)}] {username}")

            if action == "block":
                status = block_user(page, username)
            else:
                status = follow_user(page, username)

            # Mark status in the appropriate Excel column
            mark_status(df, username, action, status)

            # Also log to CSV
            log_action(username, action, status)

            # Random delay between actions
            if i < len(batch):
                random_delay()

        # Save session after run
        save_session(context)

        # Save updated statuses to Excel
        save_excel(df)

        print(f"\n[*] Done! Processed {len(batch)} accounts.")
        print(f"[*] Check {USERNAMES_FILE} for status updates.")

        browser.close()


if __name__ == "__main__":
    ensure_dirs()

    parser = argparse.ArgumentParser(description="Instagram Blocker/Follower Bot")
    parser.add_argument("--login", action="store_true", help="Just login and save session")
    parser.add_argument("--action", choices=["block", "follow"], default="block",
                        help="Action to perform (default: block)")
    args = parser.parse_args()

    if args.login:
        run_login_only()
    else:
        run_automation(args.action)

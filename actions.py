"""
Instagram actions: block, follow, etc.
"""

import time
import random
import re
from playwright.sync_api import Page
from config import DELAY_MIN, DELAY_MAX


def random_delay():
    """Sleep for a random duration to mimic human behavior."""
    delay = random.uniform(DELAY_MIN, DELAY_MAX)
    time.sleep(delay)


def block_user(page: Page, username: str) -> str:
    """
    Navigate to a user's profile and block them.

    Returns:
        "blocked" - successfully blocked
        "already_blocked" - user was already blocked
        "not_found" - profile doesn't exist
        "error" - something went wrong
    """
    try:
        # Navigate to profile
        page.goto(f"https://www.instagram.com/{username}/", wait_until="domcontentloaded")
        page.wait_for_timeout(3000)
        random_delay()

        # Check if page exists
        if page.locator("text=Sorry, this page isn't available").is_visible():
            print(f"  [!] {username} - profile not found")
            return "not_found"

        # Click the three-dot menu (Options)
        more_btn = page.locator('svg[aria-label="Options"]').first
        try:
            more_btn.wait_for(state="visible", timeout=10000)
            more_btn.click()
        except Exception:
            print(f"  [?] {username} - could not find Options menu")
            page.screenshot(path=f"screenshots/no_options_{username}.png")
            return "error"
        page.wait_for_timeout(1500)

        # Click "Block" in the menu
        block_btn = page.locator("text=Block").first
        if block_btn.is_visible(timeout=3000):
            block_btn.click()
            page.wait_for_timeout(1500)

            # Confirm block (Instagram shows a confirmation dialog)
            confirm_btn = page.locator("text=Block").last
            if confirm_btn.is_visible(timeout=3000):
                confirm_btn.click()
                page.wait_for_timeout(2000)
                print(f"  [+] {username} - blocked")
                return "blocked"
        else:
            # Check if "Unblock" is visible (already blocked)
            unblock_btn = page.locator("text=Unblock")
            if unblock_btn.is_visible(timeout=2000):
                print(f"  [~] {username} - already blocked")
                # Close the menu
                page.keyboard.press("Escape")
                return "already_blocked"

        page.keyboard.press("Escape")
        print(f"  [?] {username} - could not determine state")
        return "error"

    except Exception as e:
        print(f"  [!] {username} - error: {e}")
        page.screenshot(path=f"screenshots/error_{username}.png")
        return "error"


def follow_user(page: Page, username: str) -> str:
    """
    Navigate to a user's profile and follow them.

    Returns:
        "followed" - successfully followed
        "already_following" - already following this user
        "requested" - follow request sent (private account)
        "not_found" - profile doesn't exist
        "error" - something went wrong
    """
    try:
        page.goto(f"https://www.instagram.com/{username}/", wait_until="domcontentloaded")
        page.wait_for_timeout(3000)
        random_delay()

        # Check if page exists
        if page.locator("text=Sorry, this page isn't available").is_visible():
            print(f"  [!] {username} - profile not found")
            return "not_found"

        # Look for Follow/Following/Requested button in the profile header
        # The _aade div contains the button text. Filter to only match exact action words.
        follow_div = page.locator("div._aade").filter(has_text=re.compile(r"^(Follow|Following|Requested)$")).first

        try:
            follow_div.wait_for(state="visible", timeout=10000)
        except Exception:
            print(f"  [?] {username} - could not find follow button (page may not have loaded)")
            page.screenshot(path=f"screenshots/no_btn_{username}.png")
            return "error"

        btn_text = follow_div.inner_text().strip()

        if btn_text == "Follow":
            follow_div.click()
            page.wait_for_timeout(2000)
            print(f"  [+] {username} - followed")
            return "followed"
        elif btn_text == "Following":
            print(f"  [~] {username} - already following")
            return "already_following"
        elif btn_text == "Requested":
            print(f"  [~] {username} - already requested")
            return "requested"

        print(f"  [?] {username} - button text: '{btn_text}'")
        return "error"

    except Exception as e:
        print(f"  [!] {username} - error: {e}")
        page.screenshot(path=f"screenshots/error_{username}.png")
        return "error"

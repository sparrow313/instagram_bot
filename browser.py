"""
Browser setup and session management for Instagram automation.
"""

import os
from playwright.sync_api import sync_playwright, Browser, BrowserContext, Page
from config import SESSION_FILE, INSTAGRAM_USERNAME, INSTAGRAM_PASSWORD


def ensure_dirs():
    """Create required directories if they don't exist."""
    os.makedirs("sessions", exist_ok=True)
    os.makedirs("logs", exist_ok=True)
    os.makedirs("screenshots", exist_ok=True)


def has_saved_session() -> bool:
    """Check if a saved session file exists."""
    return os.path.exists(SESSION_FILE)


def launch_browser(playwright) -> Browser:
    """Launch Chromium in headed mode (visible browser)."""
    browser = playwright.chromium.launch(
        headless=False,
        slow_mo=500,  # Slow down actions to appear more human
    )
    return browser


def create_context(browser: Browser) -> BrowserContext:
    """Create browser context, restoring session if available."""
    if has_saved_session():
        print("[*] Restoring saved session...")
        context = browser.new_context(
            storage_state=SESSION_FILE,
            viewport={"width": 1280, "height": 800},
        )
    else:
        print("[*] No saved session found. Starting fresh.")
        context = browser.new_context(
            viewport={"width": 1280, "height": 800},
        )
    return context


def save_session(context: BrowserContext):
    """Save current session state (cookies, localStorage) to file."""
    context.storage_state(path=SESSION_FILE)
    print(f"[*] Session saved to {SESSION_FILE}")


def login(page: Page):
    """
    Log in to Instagram manually or automatically.
    If session is expired, this handles re-authentication.
    """
    # Go directly to the login page to avoid the modal issue
    page.goto("https://www.instagram.com/accounts/login/", wait_until="domcontentloaded")
    page.wait_for_timeout(5000)

    # Check if already logged in (redirected away from login page)
    if "/accounts/login" not in page.url:
        print("[*] Already logged in via saved session.")
        return True

    # Check if "Continue" button is shown (session remembered, just need to click)
    continue_btn = page.locator('span:has-text("Continue")').first
    try:
        if continue_btn.is_visible(timeout=3000):
            print("[*] Session found. Clicking Continue...")
            continue_btn.click()
            page.wait_for_timeout(3000)

            # After Continue, Instagram asks for password only
            pass_input = page.locator('input[name="pass"]')
            if pass_input.is_visible(timeout=5000):
                print("[*] Entering password...")
                pass_input.fill(INSTAGRAM_PASSWORD)
                page.wait_for_timeout(500)
                # Click the Log in button
                page.locator('span:has-text("Log in")').first.click()
                page.wait_for_timeout(5000)

            print("[*] Login successful.")
            return True
    except Exception:
        pass

    # Wait for the login form to appear
    login_input = page.locator('input[name="email"]')
    try:
        login_input.wait_for(state="visible", timeout=15000)
    except Exception:
        # If login form still not visible, maybe there's a cookie banner or overlay
        try:
            cookie_btn = page.locator("text=Allow all cookies")
            if cookie_btn.is_visible(timeout=2000):
                cookie_btn.click()
                page.wait_for_timeout(2000)
        except Exception:
            pass

        # Last resort: ask user to handle it
        if not login_input.is_visible():
            print("[!] Cannot find login form. Please log in manually in the browser.")
            input("Press Enter after you've logged in manually...")
            return True

    print("[*] Logging in...")

    # Fill credentials
    login_input.fill(INSTAGRAM_USERNAME)
    page.locator('input[name="pass"]').fill(INSTAGRAM_PASSWORD)

    # Click login button
    page.locator('div[role="none"] span:has-text("Log in")').first.click()

    # Wait for navigation (Instagram may show 2FA or "Save Info" prompt)
    page.wait_for_timeout(5000)

    # Verify login succeeded
    page.wait_for_timeout(3000)
    if "/accounts/login" in page.url:
        print("[!] Login may have failed. Check for 2FA or captcha.")
        print("[!] Complete login manually in the browser, then press Enter here.")
        input("Press Enter after you've logged in manually...")

    print("[*] Login successful.")
    return True

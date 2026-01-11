
from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the app
        page.goto("http://localhost:3000")

        # The skip link should be present in the DOM
        skip_link = page.get_by_role("link", name="Skip to content")
        expect(skip_link).to_be_attached()

        # It should initially be hidden (due to transform)
        # Playwright's to_be_visible() checks if it's painted and within the viewport.
        # Since we use transform: translateY(-100%), it might be considered 'visible' by some metrics
        # but not effectively visible to the user.
        # Let's focus it.

        page.keyboard.press("Tab")

        # Now it should be focused and visible
        expect(skip_link).to_be_focused()

        # Take a screenshot
        page.screenshot(path="verification/skip_link_focused.png")

        browser.close()

if __name__ == "__main__":
    run()

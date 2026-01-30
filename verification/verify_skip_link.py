from playwright.sync_api import Page, expect, sync_playwright

def test_skip_link(page: Page):
    # 1. Arrange: Go to the homepage.
    page.goto("http://localhost:3000")

    # 2. Act: Press Tab to focus the first element.
    page.keyboard.press("Tab")

    # 3. Assert: Verify the skip link is visible and focused.
    skip_link = page.locator("a.skip-to-content")
    expect(skip_link).to_be_visible()
    expect(skip_link).to_be_focused()
    expect(skip_link).to_have_text("Skip to main content")
    expect(skip_link).to_have_attribute("href", "#main-content")

    # 4. Screenshot: Capture the visible skip link.
    page.screenshot(path="verification/skip_link_visible.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            test_skip_link(page)
            print("Verification successful!")
        except Exception as e:
            print(f"Verification failed: {e}")
        finally:
            browser.close()

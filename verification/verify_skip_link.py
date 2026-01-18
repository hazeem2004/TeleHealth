from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            page.goto("http://localhost:3000")

            # Initially, the skip link should be hidden (off-screen)

            # Press Tab to focus the first element, which should be the skip link
            page.keyboard.press("Tab")

            # Now it should be visible
            link = page.locator(".skip-to-content")
            link.wait_for(state="visible", timeout=5000)

            # Take a screenshot of the visible skip link
            page.screenshot(path="verification/verification_skip_link.png")
            print("Screenshot taken.")
        except Exception as e:
            print(f"Error: {e}")
            # Try to print page content if it failed to load
            try:
                print(page.content())
            except:
                pass
        finally:
            browser.close()

if __name__ == "__main__":
    run()

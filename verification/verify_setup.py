from playwright.sync_api import sync_playwright, expect

def verify_app_launch(page):
    # Capture console logs
    page.on("console", lambda msg: print(f"Browser Console: {msg.text}"))
    page.on("pageerror", lambda exc: print(f"Browser Error: {exc}"))

    print("Navigating to app...")
    page.goto("http://localhost:4173")

    # Check for title
    print("Checking title...")
    expect(page).to_have_title("Lin Sheep Trip 2.0")

    # Check for AI Button
    print("Checking AI button...")
    ai_btn = page.get_by_text("✨ Ask AI")
    expect(ai_btn).to_be_visible()

    # Check for Map placeholder
    print("Checking Map...")
    expect(page.get_by_text("Add your Google Maps API Key")).to_be_visible()

    print("Taking main screenshot...")
    page.screenshot(path="verification/main_view.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            verify_app_launch(page)
        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()

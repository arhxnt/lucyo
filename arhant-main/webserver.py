import os
from pathlib import Path
from aiohttp import web
from dotenv import load_dotenv

BASE_DIR = Path(__file__).parent.resolve()
load_dotenv(BASE_DIR / ".env")

async def serve_index(request):
    return web.FileResponse(BASE_DIR / "index.html")

async def serve_yes_page(request):
    return web.FileResponse(BASE_DIR / "yes_page.html")

async def health_check(request):
    return web.Response(text="Valentine webserver is running ❤️")

app = web.Application()
app.router.add_get("/", serve_index)
app.router.add_get("/yes_page.html", serve_yes_page)
app.router.add_get("/health", health_check)
app.router.add_static("/", path=BASE_DIR, show_index=False)

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8080))
    print(f"💕 Valentine webserver running on http://localhost:{port}")
    web.run_app(app, host="0.0.0.0", port=port) 

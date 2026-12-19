# ☕ Brew Battle — Coffee Rating App

A small Flask + SQLite voting app. Vote for your favourite coffee, see the live vote totals, and watch the leaderboard reorder automatically.

## Features
- Six coffee choices stored in SQLite.
- `GET /items` returns coffees sorted by votes.
- `POST /items/<id>/vote` adds exactly one vote using an SQL update.
- Vote totals are saved in `coffee.db`, so they remain after restarting Flask.
- The leading coffee is highlighted.
- Unknown coffee IDs return HTTP `404`.

## Requirements
- Python 3.9 or newer
- pip

## Setup and run

1. Open a terminal in this project folder.
2. Create and activate a virtual environment:

   **Windows PowerShell**
   ```powershell
   py -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

   **macOS / Linux**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install Flask:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the application:
   ```bash
   python app.py
   ```
5. Open `http://127.0.0.1:5000` in your browser.

The SQLite database is created automatically the first time the app runs.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/items` | Returns all coffees, sorted by vote count |
| POST | `/items/<id>/vote` | Adds one vote to the selected coffee |

Example: `POST /items/1/vote`

If the ID does not exist, the API returns `404` with:
```json
{"error": "Coffee not found"}
```

## Project structure

```text
coffee-rating-app/
├── app.py
├── coffee.db              # created automatically; not committed
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Screenshot

Run the app, open it in your browser, and take a screenshot. Save it as `screenshots/coffee-rating.png`, then add this Markdown below:

```markdown
![Brew Battle Coffee Rating App](screenshots/coffee-rating.png)
```

## Quick checks before submission

1. Vote for a coffee, stop the server, restart it, and confirm the vote is still there.
2. Visit `http://127.0.0.1:5000/items/999/vote` in a tool that supports POST (for example, Postman) and confirm the response status is `404`.
3. Click Vote and confirm the page refreshes its counts from the server response/list.

# Agentic Chat UI (Angular)

ChatGPT-style frontend for the Agentic Analytics API.

## What This UI Does

- Sends questions to `POST http://localhost:8000/api/query`
- Displays headline, answer, key insights, SQL, chart, follow-up questions
- Supports click-to-ask follow-up chips

## Prerequisites

- Node.js 20+
- Running backend API from `agentic_pipeline` on port `8000`

## Run (VS Code Terminal / CMD)

From workspace root:

```cmd
cd /d C:\Users\manju\Desktop\AI-Projects\agentic-chat-ui
npm install
npm start
```

Open: `http://localhost:4200`

## Backend Run Reminder

In a separate terminal:

```cmd
cd /d C:\Users\manju\Desktop\AI-Projects\agentic_pipeline
..\.venv\Scripts\activate.bat
set OPENAI_API_KEY=
python -m uvicorn api:app --host 0.0.0.0 --port 8000 --reload
```

## Build

```cmd
npm run build
```

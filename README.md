Submission: AI-Powered Stakeholder Insights Engine
Repository: Eduardoxex/Prueba_desarrollo_con_IA_2horas

1. Tools Used
Backend: Node.js (ES Modules) with Express.

AI Engine: Google Gemini 1.5 Flash (via @google/generative-ai).

Database: PostgreSQL (using pg pool for connection management).

Frontend: Vanilla JavaScript, HTML5, and CSS3 (Focusing on a high-end Business Intelligence aesthetic).

Environment Management: dotenv for secure credential handling.

2. Architecture Approach
I followed a Layered Architecture (N-Tier) to ensure the MVP is maintainable and scalable:

Presentation Layer: A clean, responsive dashboard that communicates with the backend via REST API.

Service Layer: Dedicated modules for AI logic (iaRequest.js) and database operations (saveInfo.js), decoupling the business logic from the Express controllers.

Data Layer: PostgreSQL for persistent storage, allowing for historical data analysis and statistics.

3. How AI was Used in the Workflow
AI was the core engine of this development, used in two primary ways:

As a Development Copilot: Accelerated the scaffolding of the Express server, SQL schema design, and troubleshooting environment-specific issues (e.g., ESM vs. CommonJS compatibility).

As a Core Feature: Gemini 1.5 Flash is integrated to perform real-time NLP (Natural Language Processing). It transforms unstructured text into structured JSON data, categorizing requests, assigning priority, and generating actionable next steps.

4. Tradeoffs Made
Monolithic vs. Microservices: I chose a Modular Monolith approach. While microservices offer scalability, a monolith allowed for rapid deployment and reduced overhead, which is critical for an MVP under a 2-hour constraint.

Vanilla JS vs. Frameworks: I opted for Vanilla JavaScript for the frontend to avoid build-tool complexity (Webpack/Vite) and ensure instant loading times without external dependencies.

Stateless Processing: The AI requests are processed statelessly to ensure high performance, prioritizing speed of insight over complex multi-turn conversation memory.

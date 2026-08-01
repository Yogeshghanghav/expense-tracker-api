# AI Usage Notes

## AI Tools Used

- ChatGPT

## How I Used AI

I used ChatGPT as a learning and review tool during development.

AI helped me:
- Understand the assignment requirements.
- Plan the project structure (controllers, routes, services).
- Review my code when I encountered errors.
- Suggest improvements for validation and testing.
- Create sample API test cases.

## What I Wrote and Changed Myself

I implemented and modified the project myself after understanding the suggestions.

Changes made by me include:

- Fixed routing mistakes.
- Corrected controller logic.
- Improved input validation.
- Added category filtering.
- Implemented expense summary calculation.
- Implemented expense deletion.
- Added centralized error handling middleware.
- Tested every API using Postman.
- Wrote and updated Jest test cases until all tests passed.

## Validation Performed

Before submission I verified:

- All API endpoints using Postman.
- Error handling for invalid requests.
- Unknown routes return JSON 404 responses.
- Invalid JSON returns a proper error response.
- All Jest tests pass successfully.

## AI Suggestions Not Used

I decided not to implement:

- Authentication (JWT)
- Database integration (MongoDB/MySQL)
- Docker
- Additional frameworks or libraries

These suggestions were intentionally skipped because the assignment required a simple REST API using local JSON file storage.
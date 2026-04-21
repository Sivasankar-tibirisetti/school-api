# School Management API

## Tech Stack
- Node.js
- Express.js
- MySQL (Railway)
- Render (Deployment)

## APIs

### Add School
POST /addSchool

Body:
{
  "name": "Live School",
  "address": "Hyderabad",
  "latitude": 17.385,
  "longitude": 78.4867
}

---

### List Schools
GET /listSchools?lat=17.4&lng=78.4

Returns schools sorted by distance.

---

## Live API
https://school-api-6owm.onrender.com

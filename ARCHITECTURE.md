# Architecture Overview

## How Your Frontend & Backend Work Together

```
┌─────────────────────────────────────────────────────────────┐
│                   USER'S BROWSER (Frontend)                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  HTML Pages (annaporna.html, food.html, etc.)       │  │
│  │                                                      │  │
│  │  <form id="review-form" onsubmit="submitReview()">  │  │
│  │    <input id="review-name" />                       │  │
│  │    <select id="review-rating" />                    │  │
│  │    <textarea id="review-comment" />                 │  │
│  │    <button type="submit">Submit</button>             │  │
│  │  </form>                                             │  │
│  └──────────────────────────────────────────────────────┘  │
│                            ↓                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  JavaScript (frontend-integration.js)                │  │
│  │  - Captures form data                               │  │
│  │  - Sends JSON via fetch() to API                    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓
              HTTP POST Request (JSON)
         POST http://localhost:8000/api/reviews/
         {
           "name": "John",
           "rating": 5,
           "comment": "Great!",
           "place": "Annaporna"
         }
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              DJANGO BACKEND (Your Computer)                 │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  API Endpoint: /api/reviews/                       │    │
│  │  (ReviewViewSet in reviews/views.py)               │    │
│  └────────────────────────────────────────────────────┘    │
│                            ↓                                │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Serializer (ReviewSerializer)                     │    │
│  │  - Validates JSON data                             │    │
│  │  - Converts to Python object                       │    │
│  └────────────────────────────────────────────────────┘    │
│                            ↓                                │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Database Model (Review model)                     │    │
│  │  - Reviews table                                   │    │
│  │  - Fields: name, rating, comment, place, dates   │    │
│  └────────────────────────────────────────────────────┘    │
│                            ↓                                │
│  ┌────────────────────────────────────────────────────┐    │
│  │  SQLite Database (db.sqlite3)                      │    │
│  │  - Stores review data persistently                 │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            ↓
              HTTP Response (JSON)
         200 OK
         {
           "message": "Review submitted successfully!",
           "data": {
             "id": 1,
             "name": "John",
             "rating": 5,
             "comment": "Great!",
             "place": "Annaporna",
             "created_at": "2024-03-26T...",
             "updated_at": "2024-03-26T..."
           }
         }
                            ↓
         Browser receives response & shows success message
```

---

## Key Components Explained

### 1. **Frontend (Your Existing HTML/CSS)**
   - User fills out review form
   - Form inputs collected by JavaScript
   - Data sent to backend API

### 2. **Backend (New Django Project)**
   
   **config/settings.py:**
   - Database configuration (SQLite)
   - Installed apps & middleware
   - CORS settings (allows frontend requests)
   
   **config/urls.py:**
   - Routes `/api/reviews/` to the ViewSet
   
   **reviews/models.py:**
   - Defines Review database model
   - Fields: name, rating, comment, place, created_at, updated_at
   
   **reviews/serializers.py:**
   - Converts Python objects ↔ JSON
   - Validates incoming data
   
   **reviews/views.py:**
   - ViewSet handles full CRUD operations
   - GET: List all reviews
   - POST: Create new review
   - PUT: Update review
   - DELETE: Remove review

### 3. **Communication**
   - Frontend sends JSON via HTTP
   - Backend processes with Django
   - Data stored in SQLite database
   - Response sent back to frontend

---

## Data Flow Example

```
User Action: Submits review form
                ↓
Frontend JavaScript runs: submitReview(event, 'Annaporna')
                ↓
Collects form data:
  {
    "name": "Sarah",
    "rating": 4,
    "comment": "Nice restaurant",
    "place": "Annaporna"
  }
                ↓
fetch() sends POST to: http://localhost:8000/api/reviews/
                ↓
Django receives request in ReviewViewSet.create()
                ↓
ReviewSerializer validates data
                ↓
Review model saves to database
                ↓
Response returns:
  {
    "message": "Review submitted successfully!",
    "data": {
      "id": 42,
      "name": "Sarah",
      ...
    }
  }
                ↓
Frontend displays: "✓ Review submitted successfully!"
                ↓
Form clears & closes
```

---

## File Purposes

| File | Purpose |
|------|---------|
| `manage.py` | Entry point for Django commands |
| `config/settings.py` | Project configuration (DB, apps, CORS) |
| `config/urls.py` | URL routing to API endpoints |
| `config/wsgi.py` | Production server configuration |
| `reviews/models.py` | Database table structure |
| `reviews/views.py` | API logic (CRUD operations) |
| `reviews/serializers.py` | JSON validation & conversion |
| `reviews/admin.py` | Django admin interface |
| `requirements.txt` | Python packages to install |
| `frontend-integration.js` | Ready-to-use JavaScript functions |
| `db.sqlite3` | Database file (created after migrations) |

---

## API Response Examples

### ✓ Successful Review Submission
```json
{
  "message": "Review submitted successfully!",
  "data": {
    "id": 1,
    "name": "John Doe",
    "rating": 5,
    "comment": "Amazing experience!",
    "place": "Annaporna",
    "created_at": "2024-03-26T10:30:45.123456Z",
    "updated_at": "2024-03-26T10:30:45.123456Z"
  }
}
```

### ✓ Get All Reviews
```json
{
  "count": 3,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 3,
      "name": "Alice",
      "rating": 4,
      "comment": "Good food",
      "place": "Annaporna",
      "created_at": "2024-03-26T11:00:00Z",
      "updated_at": "2024-03-26T11:00:00Z"
    },
    {
      "id": 2,
      "name": "Bob",
      "rating": 5,
      "comment": "Excellent!",
      "place": "Annaporna",
      "created_at": "2024-03-26T10:45:00Z",
      "updated_at": "2024-03-26T10:45:00Z"
    },
    {
      "id": 1,
      "name": "John Doe",
      "rating": 5,
      "comment": "Amazing experience!",
      "place": "Annaporna",
      "created_at": "2024-03-26T10:30:45Z",
      "updated_at": "2024-03-26T10:30:45Z"
    }
  ]
}
```

### ❌ Validation Error
```json
{
  "rating": [
    "Ensure this value is less than or equal to 5."
  ],
  "name": [
    "This field may not be blank."
  ]
}
```

---

## Security Notes

- CORS configured to allow your frontend
- Ratings validated (1-5)
- Required fields enforced
- Timestamps auto-generated
- Database queries parameterized (prevents SQL injection)

---

## Future Enhancements

- ✅ Add user authentication
- ✅ Add email notifications for new reviews
- ✅ Add image uploads
- ✅ Filter reviews by date range
- ✅ Deploy to production server
- ✅ Add admin dashboard
- ✅ Add API rate limiting

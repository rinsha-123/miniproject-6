# Complete Setup Instructions

## Backend Setup (Django)

### 1. Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Initialize Database
```bash
python manage.py migrate
```

### 3. Create Admin User (Optional)
```bash
python manage.py createsuperuser
```

### 4. Start Server
```bash
python manage.py runserver
```
✓ Backend runs at: `http://localhost:8000`

---

## Frontend Integration

### Step 1: Add API Script to Your HTML

Add this line before the closing `</body>` tag in your HTML files:

```html
<script src="path/to/frontend-integration.js"></script>
```

Or copy the JavaScript code from `frontend-integration.js` into a `<script>` tag in your HTML.

### Step 2: Update Your Form Handler

**OLD CODE** (Current):
```html
<form id="review-form" class="review-form hidden" onsubmit="submitReview(event)">
```

**NEW CODE** (With Place Name):
```html
<form id="review-form" class="review-form hidden" onsubmit="submitReview(event, 'Annaporna')">
```

Replace `'Annaporna'` with the actual place name for each page.

### Step 3: Test Connection

Open browser console (F12) and run:
```javascript
checkApiConnection()
```

If successful, you'll see:
```
✓ API Connection Successful
✓ Backend is running!
```

---

## Available API Functions

### Submit a Review
```javascript
submitReview(event, 'Place Name')
```

### Load All Reviews
```javascript
const reviews = await loadReviews('Place Name');
console.log(reviews);
```

### Display Reviews on Page
```javascript
const reviews = await loadReviews('Annaporna');
displayReviews(reviews, 'your-container-id');
```

### Get Single Review
```javascript
const review = await getReview(1);
```

### Update Review
```javascript
updateReview(1, {
    name: 'New Name',
    rating: 4,
    comment: 'Updated review'
});
```

### Delete Review
```javascript
deleteReview(1);
```

---

## Project Structure

```
mini-project-2/
├── alappuzha/                    # Your Frontend (DO NOT MODIFY)
│   ├── home.html
│   ├── annaporna.html
│   ├── accommodation.html
│   ├── food.html
│   └── style.css
│
└── backend/                       # New Django Backend
    ├── config/
    │   ├── settings.py           # CORS, Database, Installed Apps
    │   ├── urls.py               # API Routes
    │   └── wsgi.py               # Production config
    ├── reviews/
    │   ├── models.py             # Review database model
    │   ├── views.py              # API ViewSets (CRUD logic)
    │   ├── serializers.py        # JSON conversion
    │   └── admin.py              # Django admin
    ├── manage.py                 # Django CLI
    ├── requirements.txt          # Python packages
    ├── README.md                 # Backend documentation
    └── frontend-integration.js   # JavaScript for frontend
```

---

## API Endpoints Reference

| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/api/` | API info & docs |
| GET | `/api/reviews/` | List all reviews (paginated) |
| POST | `/api/reviews/` | Create new review |
| GET | `/api/reviews/1/` | Get review with ID 1 |
| PUT | `/api/reviews/1/` | Update review with ID 1 |
| DELETE | `/api/reviews/1/` | Delete review with ID 1 |

---

## Testing the Backend

### Using cURL
```bash
# Get all reviews
curl http://localhost:8000/api/reviews/

# Create a review
curl -X POST http://localhost:8000/api/reviews/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "rating": 5,
    "comment": "Amazing place!",
    "place": "Annaporna"
  }'
```

### Using Postman
1. Import the collection from backend/postman_collection.json (if available)
2. Or manually create requests to the endpoints above

### Using Browser
```
http://localhost:8000/api/  - View API docs
http://localhost:8000/api/admin/  - Django Admin (login required)
```

---

## Common Issues & Solutions

### ❌ CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution:** Make sure backend is running and `CORS_ALLOWED_ORIGINS` includes your frontend URL.

### ❌ Connection Refused
```
Failed to connect to http://localhost:8000
```
**Solution:** Start the backend with `python manage.py runserver`

### ❌ Module Not Found
```
ModuleNotFoundError: No module named 'django'
```
**Solution:** Install dependencies: `pip install -r requirements.txt`

### ❌ Database Error
```
django.db.utils.ProgrammingError
```
**Solution:** Run migrations: `python manage.py migrate`

---

## Next Steps

1. **Test the Connection:** Run `checkApiConnection()` in browser console
2. **Submit a Review:** Fill and submit a form from your frontend
3. **View Admin Panel:** Go to `http://localhost:8000/admin/` to see stored reviews
4. **Deploy Later:** When ready, deploy to Heroku, PythonAnywhere, or AWS

---

## Support

For help:
1. Check console errors (F12 in browser)
2. Check terminal output from `python manage.py runserver`
3. Read the `backend/README.md` for detailed documentation

# Alappuzha NaviGo Backend API

This is a Django REST Framework backend for the Alappuzha NaviGo project. It provides API endpoints to handle user reviews.

## Project Structure

```
backend/
├── config/
│   ├── settings.py      # Django settings & CORS configuration
│   ├── urls.py          # URL routing
│   ├── wsgi.py          # WSGI application
│   └── __init__.py
├── reviews/
│   ├── models.py        # Review model definition
│   ├── serializers.py   # DRF serializers
│   ├── views.py         # API ViewSets
│   ├── admin.py         # Django admin configuration
│   ├── apps.py          # App configuration
│   └── __init__.py
├── manage.py            # Django management script
├── requirements.txt     # Python dependencies
└── README.md            # This file
```

## Installation & Setup

### Step 1: Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Run Database Migrations

```bash
python manage.py migrate
```

This creates the SQLite database and tables.

### Step 3: Create a Superuser (Optional - for Admin Panel)

```bash
python manage.py createsuperuser
```

Follow the prompts to create an admin account.

### Step 4: Start Development Server

```bash
python manage.py runserver
```

The server runs at `http://localhost:8000`

## API Endpoints

### Base URL
```
http://localhost:8000/api/
```

### Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/` | API root & documentation |
| GET | `/api/reviews/` | Get all reviews |
| POST | `/api/reviews/` | Create new review |
| GET | `/api/reviews/{id}/` | Get specific review |
| PUT | `/api/reviews/{id}/` | Update review |
| DELETE | `/api/reviews/{id}/` | Delete review |

## How to Connect Frontend to Backend

### Step 1: Update Frontend JavaScript

In your HTML file (where the form is), modify the `submitReview()` function:

```javascript
function submitReview(event) {
    event.preventDefault();

    const name = document.getElementById('review-name').value;
    const rating = document.getElementById('review-rating').value;
    const comment = document.getElementById('review-comment').value;

    // API endpoint
    const apiUrl = 'http://localhost:8000/api/reviews/';

    // Create review object
    const reviewData = {
        name: name,
        rating: parseInt(rating),
        comment: comment,
        place: 'Annaporna'  // Change this for each place
    };

    // Send POST request
    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData)
    })
    .then(response => response.json())
    .then(data => {
        alert('Review submitted successfully!');
        // Clear form
        document.getElementById('review-form').reset();
        document.getElementById('review-form').classList.add('hidden');
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to submit review. Please try again.');
    });
}
```

### Step 2: Make Sure Backend Runs First

In a terminal, navigate to the backend folder:
```bash
cd backend
python manage.py runserver
```

The backend must be running before testing the frontend.

### Step 3: Test the API

You can test the API using:

**Using Browser (for GET requests):**
```
http://localhost:8000/api/reviews/
```

**Using Postman/Thunder Client:**
Create a POST request to `http://localhost:8000/api/reviews/` with JSON body:
```json
{
    "name": "John Doe",
    "rating": 5,
    "comment": "Great place!",
    "place": "Annaporna"
}
```

## Models

### Review Model

| Field | Type | Description |
|-------|------|-------------|
| id | Integer (PK) | Auto-generated ID |
| name | CharField | Reviewer's name (max 100 chars) |
| rating | Integer | 1-5 star rating |
| comment | TextField | Review text |
| place | CharField | Name of place being reviewed |
| created_at | DateTime | Auto-set creation time |
| updated_at | DateTime | Auto-update on changes |

## Admin Panel

Access Django admin at: `http://localhost:8000/admin/`

Log in with the superuser account created earlier to:
- View all reviews
- Edit/delete reviews
- Filter by rating or place
- Search reviews

## CORS Configuration

CORS is already configured to accept requests from:
- `http://localhost:8000`
- `http://127.0.0.1:8000`
- `http://localhost:3000`
- `file://` (local HTML files)

To add more allowed origins, edit `CORS_ALLOWED_ORIGINS` in `config/settings.py`.

## Troubleshooting

**Issue: CORS Error**
- Make sure backend is running
- Check that `http://localhost:8000/api/` is in `CORS_ALLOWED_ORIGINS`

**Issue: Database Error**
- Run: `python manage.py migrate`

**Issue: Module Not Found**
- Make sure all packages in requirements.txt are installed: `pip install -r requirements.txt`

## Next Steps

1. Deploy backend to a hosting service (Heroku, PythonAnywhere, AWS, etc.)
2. Update frontend API URLs to point to deployed backend
3. Add authentication for write operations
4. Add email notifications for new reviews
5. Add advanced filtering/search features

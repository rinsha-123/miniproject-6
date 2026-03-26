# Backend Cheat Sheet

## 🚀 Quick Commands

### Installation (Run Once)
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
```

### Start Backend (Always Run First)
```bash
python manage.py runserver
```
→ Runs at: `http://localhost:8000`

### Create Admin Account (Optional)
```bash
python manage.py createsuperuser
```

### Run Database Migrations (After changes)
```bash
python manage.py makemigrations
python manage.py migrate
```

---

## 📝 Frontend Integration

### 1. Add JavaScript to HTML
```html
<script src="../backend/frontend-integration.js"></script>
```

### 2. Update Form
```html
<!-- Change from -->
<form onsubmit="submitReview(event)">

<!-- To -->
<form onsubmit="submitReview(event, 'Place Name')">
</form>
```

### 3. Test in Console (F12)
```javascript
checkApiConnection()
```

---

## 🔗 API Endpoints

```
GET    http://localhost:8000/api/                    → API docs
GET    http://localhost:8000/api/reviews/            → List reviews
POST   http://localhost:8000/api/reviews/            → Create review
GET    http://localhost:8000/api/reviews/1/          → Get review #1
PUT    http://localhost:8000/api/reviews/1/          → Update review #1
DELETE http://localhost:8000/api/reviews/1/          → Delete review #1
```

---

## 📚 JavaScript Functions

| Function | Usage |
|----------|-------|
| `submitReview(event, 'Place')` | Submit form to backend |
| `loadReviews('Place')` | Get all reviews |
| `getReview(1)` | Get specific review |
| `updateReview(1, {...})` | Modify review |
| `deleteReview(1)` | Remove review |
| `displayReviews(reviews, 'id')` | Show reviews on page |
| `checkApiConnection()` | Test backend |

---

## 🗄️ Review Model Fields

```
Field        | Type      | Rules
-------------|-----------|----------------------------------
id           | Integer   | Auto-generated, unique
name         | String    | Required, max 100 chars
rating       | Integer   | Required, must be 1-5
comment      | Text      | Required, any length
place        | String    | Default: 'Alappuzha'
created_at   | DateTime  | Auto-set when created
updated_at   | DateTime  | Auto-updates on changes
```

---

## 🐛 Common Fixes

| Problem | Fix |
|---------|-----|
| Module not found | `pip install -r requirements.txt` |
| Database error | `python manage.py migrate` |
| Can't connect | `python manage.py runserver` |
| CORS error | Backend must be running |
| Form not sending | Add JavaScript file to HTML |

---

## 🧪 Test API with cURL

```bash
# Get all reviews
curl http://localhost:8000/api/reviews/

# Create review
curl -X POST http://localhost:8000/api/reviews/ \
  -H "Content-Type: application/json" \
  -d '{"name":"John","rating":5,"comment":"Great!","place":"Annaporna"}'

# Update review
curl -X PUT http://localhost:8000/api/reviews/1/ \
  -H "Content-Type: application/json" \
  -d '{"rating":4}'

# Delete review
curl -X DELETE http://localhost:8000/api/reviews/1/
```

---

## 📁 Project Structure

```
mini-project-2/
├── alappuzha/              ← Your existing frontend (DON'T MODIFY)
│   ├── home.html
│   ├── annaporna.html
│   ├── food.html
│   └── style.css
│
└── backend/                ← New Django backend
    ├── config/
    ├── reviews/
    ├── manage.py
    ├── requirements.txt
    ├── frontend-integration.js
    └── db.sqlite3
```

---

## 📋 Review Data Structure

### Send to Backend (POST):
```json
{
  "name": "John Doe",
  "rating": 5,
  "comment": "Excellent service!",
  "place": "Annaporna"
}
```

### Get from Backend (Response):
```json
{
  "id": 1,
  "name": "John Doe",
  "rating": 5,
  "comment": "Excellent service!",
  "place": "Annaporna",
  "created_at": "2024-03-26T14:30:00Z",
  "updated_at": "2024-03-26T14:30:00Z"
}
```

---

## 🔐 Allowed Origins (CORS)

```
✓ http://localhost:8000
✓ http://127.0.0.1:8000
✓ http://localhost:3000
✓ http://127.0.0.1:3000
✓ file://
```

To add more: Edit `CORS_ALLOWED_ORIGINS` in `config/settings.py`

---

## 👨‍💻 Console Commands

| Task | Command |
|------|---------|
| Start server | `python manage.py runserver` |
| Create migrations | `python manage.py makemigrations` |
| Apply migrations | `python manage.py migrate` |
| Create admin | `python manage.py createsuperuser` |
| Shell (advanced) | `python manage.py shell` |
| Run tests | `python manage.py test` |
| Create app | `python manage.py startapp app_name` |
| Collect static files | `python manage.py collectstatic` |

---

## 📊 Admin Panel

**URL:** `http://localhost:8000/admin/`

**Login with:** Superuser credentials created in setup

**Can do:**
- View all reviews
- Edit individual reviews
- Delete reviews
- Filter by rating or place
- Search reviews
- Add new reviews manually

---

## 🔍 Debug Tips

### Check if backend is running:
```javascript
// Open browser console (F12)
checkApiConnection()
```

### View all reviews:
```javascript
const reviews = await loadReviews()
console.log(reviews)
```

### Check backend logs:
Look at terminal where you ran `python manage.py runserver`

### Browser network inspector:
- Open F12
- Go to Network tab
- Submit form
- Click request to `/api/reviews/`
- See request/response details

---

## 📚 Files & Their Purpose

| File | Purpose |
|------|---------|
| `manage.py` | Django CLI |
| `settings.py` | Configuration |
| `urls.py` | API routes |
| `wsgi.py` | Production server |
| `models.py` | Database schema |
| `views.py` | API endpoints |
| `serializers.py` | JSON conversion |
| `admin.py` | Admin interface |
| `frontend-integration.js` | JS functions |
| `requirements.txt` | Dependencies |

---

## ⚡ Performance Tips

- Backend handles pagination (10 reviews per page by default)
- SQLite suitable for small projects (consider PostgreSQL for production)
- CORS middleware adds minimal overhead
- Django ORM handles queries efficiently

---

## 🚀 Deployment Ready

When ready to deploy to production:

1. Change `DEBUG = False` in settings.py
2. Set proper `SECRET_KEY`
3. Point to PostgreSQL database
4. Set appropriate `ALLOWED_HOSTS`
5. Update `CORS_ALLOWED_ORIGINS`
6. Collect static files
7. Deploy to Heroku/AWS/PythonAnywhere

---

## ✅ Before Going Live

- [ ] Backend runs locally: `python manage.py runserver`
- [ ] Database migrations applied: `python manage.py migrate`
- [ ] Reviews can be submitted
- [ ] Reviews appear in `/api/reviews/`
- [ ] Admin panel works
- [ ] Frontend can make API calls
- [ ] All field validation works
- [ ] CORS errors are resolved

---

## 💡 Life Cycle

```
1. User visits webpage
2. Fills review form
3. Clicks Submit
4. JavaScript captures data
5. fetch() sends to /api/reviews/
6. Django ViewSet processes POST
7. Serializer validates data
8. Model saves to database
9. Response returns to frontend
10. Success message shown
11. Form clears and closes
```

---

## 🆘 Emergency Help

**Backend won't start:**
```bash
python manage.py migrate
python manage.py runserver
```

**Database corrupted:**
```bash
rm db.sqlite3
python manage.py migrate
```

**Module errors:**
```bash
pip install -r requirements.txt
```

**CORS issues:**
- Check backend is running
- Verify origin in `CORS_ALLOWED_ORIGINS`
- Check browser console for exact error

---

**Reference Guide v1.0**  
**Last Updated:** March 26, 2026

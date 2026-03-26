# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Python 3.9+ installed
- Command line/Terminal access
- Your existing frontend in the `alappuzha/` folder

---

## Step 1: Install Backend Dependencies (2 min)

**Windows (PowerShell):**
```powershell
cd backend
pip install -r requirements.txt
```

**Mac/Linux:**
```bash
cd backend
pip install -r requirements.txt
```

---

## Step 2: Set Up Database (1 min)

```bash
python manage.py migrate
```

Output should show:
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, sessions, reviews
Running migrations:
  ...
  OK
```

---

## Step 3: Create Admin Account (Optional, 1 min)

```bash
python manage.py createsuperuser
```

Follow prompts:
- Username: `admin`
- Email: `admin@example.com`
- Password: `your-password`

---

## Step 4: Start Backend Server (1 min)

```bash
python manage.py runserver
```

You should see:
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

✓ **Backend is now running!**

---

## Step 5: Test the API (1 min)

Open browser and visit:

```
http://localhost:8000/api/
```

You should see the API documentation page showing available endpoints.

---

## Step 6: Update Your Frontend (2 min)

### In any of your HTML files with a review form (e.g., `annaporna.html`):

1. **Add the JavaScript file** before closing `</body>` tag:
```html
<script src="../backend/frontend-integration.js"></script>
```

2. **Update the form** to pass the place name:
```html
<!-- OLD -->
<form id="review-form" onsubmit="submitReview(event)">

<!-- NEW -->
<form id="review-form" onsubmit="submitReview(event, 'Annaporna')">
```

Change `'Annaporna'` to match the place name on that page.

---

## Step 7: Test the Connection

1. Keep the backend running
2. Open your HTML page in a browser
3. Open **Browser Console** (F12 → Console tab)
4. Type and run:
```javascript
checkApiConnection()
```

You should see:
```
✓ API Connection Successful
✓ Backend is running!
```

---

## Step 8: Submit a Review

1. Fill out the review form in your webpage
2. Click "Submit Review"
3. You should see a success message

✓ **Your review is now saved in the database!**

---

## Step 9: View Your Reviews (Optional)

### In Browser Console:
```javascript
loadReviews('Annaporna')
```

Or visit: `http://localhost:8000/api/reviews/`

### In Admin Panel:
Visit: `http://localhost:8000/admin/`
- Login with your superuser credentials
- Click "Reviews" to see all submitted reviews

---

## 🎉 You're Done!

Your frontend is now connected to your Django backend API!

---

## Troubleshooting Quick Fixes

### Issue: Module not found
```bash
pip install -r requirements.txt
```

### Issue: Database error
```bash
python manage.py migrate
```

### Issue: Backend not accessible
- Make sure it's running: `python manage.py runserver`
- Check you're using: `http://localhost:8000` (not `https://`)

### Issue: CORS Error in Console
- Ensure backend is running
- Your frontend origin must be in `CORS_ALLOWED_ORIGINS` in `config/settings.py`

---

## Next: Repeat for Other Pages

For each HTML page with a review form:

1. Update the `onsubmit` to pass the correct place name
2. Make sure the JavaScript file is included
3. Test the form

Examples:
```html
<!-- food.html -->
<form onsubmit="submitReview(event, 'Kerala Cafe')">

<!-- hospital.html -->
<form onsubmit="submitReview(event, 'City Hospital')">
```

---

## API Reference

| Function | Purpose |
|----------|---------|
| `submitReview(event, 'Place')` | Submit form data to backend |
| `loadReviews('Place')` | Get all reviews for a place |
| `getReview(1)` | Get specific review by ID |
| `updateReview(1, {...})` | Update a review |
| `deleteReview(1)` | Delete a review |
| `displayReviews(reviews, 'id')` | Display reviews on page |
| `checkApiConnection()` | Test if backend is running |

---

## Project Endpoints

| URL | Purpose |
|-----|---------|
| `http://localhost:8000/api/` | API documentation |
| `http://localhost:8000/api/reviews/` | List/Create reviews |
| `http://localhost:8000/api/reviews/1/` | Get/Update/Delete review #1 |
| `http://localhost:8000/admin/` | Admin panel |

---

## Keep Backend Running

The backend server must be running while you test your frontend.

**Terminal 1 (Keep Running):**
```bash
cd backend
python manage.py runserver
```

**Terminal 2 (Open HTML files):**
- Keep Terminal 1 running
- Open your HTML files in browser
- Submit forms and see data appear

---

## ✅ Success Checklist

- [ ] Ran: `pip install -r requirements.txt`
- [ ] Ran: `python manage.py migrate`
- [ ] Backend runs with: `python manage.py runserver`
- [ ] Can visit: `http://localhost:8000/api/`
- [ ] Added JavaScript to HTML: `<script src="../backend/frontend-integration.js"></script>`
- [ ] Updated form `onsubmit` with place name
- [ ] `checkApiConnection()` works in console
- [ ] Can submit review from form
- [ ] Review appears in `http://localhost:8000/api/reviews/`

---

**Congratulations! Your full-stack project is ready! 🎉**

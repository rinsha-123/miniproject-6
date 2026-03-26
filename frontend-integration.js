/**
 * Review API Integration for Alappuzha NaviGo
 * 
 * This script shows how to connect your HTML forms to the Django backend API.
 * Add this to your HTML file or in a separate JS file.
 */

// Configuration
const API_BASE_URL = 'http://localhost:8000/api';
const REVIEWS_ENDPOINT = `${API_BASE_URL}/reviews/`;

/**
 * Submit Review Form
 * Call this in your form's onsubmit handler
 * 
 * Usage in HTML:
 * <form onsubmit="submitReview(event, 'Place Name')">
 */
async function submitReview(event, placeName = 'Alappuzha') {
    event.preventDefault();

    // Get form values
    const name = document.getElementById('review-name').value;
    const rating = document.getElementById('review-rating').value;
    const comment = document.getElementById('review-comment').value;

    // Validate
    if (!name || !rating || !comment) {
        alert('Please fill in all fields');
        return;
    }

    // Prepare data
    const reviewData = {
        name: name.trim(),
        rating: parseInt(rating),
        comment: comment.trim(),
        place: placeName
    };

    try {
        // Show loading state
        const submitBtn = event.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        // Send POST request
        const response = await fetch(REVIEWS_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(reviewData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Success
        alert('✓ Review submitted successfully!');
        console.log('Review created:', data);

        // Reset form
        event.target.reset();
        if (event.target.classList.contains('hidden')) {
            event.target.classList.add('hidden');
        }

        // Optional: Refresh reviews list
        loadReviews(placeName);

    } catch (error) {
        console.error('Error submitting review:', error);
        alert('✗ Failed to submit review. Make sure the backend is running on http://localhost:8000');
    } finally {
        // Restore button
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

/**
 * Get All Reviews
 * Retrieves all reviews from the backend
 */
async function loadReviews(placeName = null) {
    try {
        const response = await fetch(REVIEWS_ENDPOINT);
        if (!response.ok) throw new Error('Failed to fetch reviews');

        const data = await response.json();
        
        // Filter by place if specified
        let reviews = data.results || data;
        if (placeName) {
            reviews = reviews.filter(r => r.place === placeName);
        }

        console.log(`Loaded ${reviews.length} reviews`, reviews);
        return reviews;

    } catch (error) {
        console.error('Error loading reviews:', error);
        return [];
    }
}

/**
 * Get Single Review by ID
 */
async function getReview(reviewId) {
    try {
        const response = await fetch(`${REVIEWS_ENDPOINT}${reviewId}/`);
        if (!response.ok) throw new Error('Review not found');
        
        const review = await response.json();
        console.log('Review:', review);
        return review;

    } catch (error) {
        console.error('Error fetching review:', error);
        return null;
    }
}

/**
 * Update Review
 */
async function updateReview(reviewId, updateData) {
    try {
        const response = await fetch(`${REVIEWS_ENDPOINT}${reviewId}/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });

        if (!response.ok) throw new Error('Failed to update review');
        
        const review = await response.json();
        console.log('Review updated:', review);
        return review;

    } catch (error) {
        console.error('Error updating review:', error);
        alert('Failed to update review');
        return null;
    }
}

/**
 * Delete Review
 */
async function deleteReview(reviewId) {
    if (!confirm('Are you sure you want to delete this review?')) {
        return;
    }

    try {
        const response = await fetch(`${REVIEWS_ENDPOINT}${reviewId}/`, {
            method: 'DELETE',
        });

        if (!response.ok) throw new Error('Failed to delete review');
        
        console.log('Review deleted successfully');
        alert('Review deleted successfully');
        return true;

    } catch (error) {
        console.error('Error deleting review:', error);
        alert('Failed to delete review');
        return false;
    }
}

/**
 * Display Reviews on Page
 * Creates HTML elements for displaying reviews
 */
function displayReviews(reviews, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    if (reviews.length === 0) {
        container.innerHTML = '<p>No reviews yet. Be the first to review!</p>';
        return;
    }

    reviews.forEach(review => {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-item';
        reviewElement.innerHTML = `
            <div class="review-header">
                <h4>${review.name}</h4>
                <span class="rating">${'⭐'.repeat(review.rating)}</span>
            </div>
            <p class="review-text">${review.comment}</p>
            <small class="review-date">${new Date(review.created_at).toLocaleDateString()}</small>
        `;
        container.appendChild(reviewElement);
    });
}

/**
 * Example: Load reviews when page loads
 * Uncomment to use
 */
// document.addEventListener('DOMContentLoaded', async () => {
//     const reviews = await loadReviews('Annaporna');
//     displayReviews(reviews, 'reviews-container');
// });

/**
 * CheckAPI Connection
 * Call this to verify backend is running
 */
async function checkApiConnection() {
    try {
        const response = await fetch(API_BASE_URL);
        const data = await response.json();
        console.log('✓ API Connection Successful:', data);
        alert('✓ Backend is running!');
        return true;
    } catch (error) {
        console.error('✗ API Connection Failed:', error);
        alert('✗ Backend is not running. Start it with: python manage.py runserver');
        return false;
    }
}

// Expose checkApiConnection to console for easy testing: checkApiConnection()
window.checkApiConnection = checkApiConnection;
window.submitReview = submitReview;
window.loadReviews = loadReviews;
window.displayReviews = displayReviews;

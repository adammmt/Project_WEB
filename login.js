document.addEventListener('DOMContentLoaded', () => {
    // שליפת אלמנטים מהדומיין
    const loginForm = document.getElementById('login-form');
    const toggleSignupBtn = document.getElementById('toggle-signup');
    const usernameInput = document.getElementById('username');
    const submitBtn = document.getElementById('submit-btn');
 const errorMessage = document.getElementById('error-message');
    errorMessage.className = 'errorMessage'; 

    let isSigningUp = false; // משתנה עזר לניהול מצב

    // החלפת תצוגה בין מצב טופס התחברות לטופס הרשמה
    toggleSignupBtn.addEventListener('click', () => {
        isSigningUp = !isSigningUp; // החלפת מצב

        if (isSigningUp) {
            // ממשק למצב הרשמה
            usernameInput.style.display = 'block'; // הראה את תיבת שם המשתמש
            submitBtn.textContent = 'Join!'; // שינוי טקסט כפתור
            toggleSignupBtn.textContent = 'I have an account, let me log in';
            loginForm.insertBefore(usernameInput, document.getElementById('email'));
        } else {
            // ממשק למצב התחברות
            usernameInput.style.display = 'none'; // הפוך תיבת שם תמשתמש למוסתרת
            submitBtn.textContent = 'Log In';
            toggleSignupBtn.textContent = "I'm new! Let's create an account";
        }
        errorMessage.textContent = ''; // איפוס הודעת שגיאה במעבר בין מצבים
    });

   // האזנה לאירוע- הגשת טופס
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // איפוס שגיאות ואנימציות לפני בדיקה מחודשת
    errorMessage.textContent = '';
    errorMessage.classList.remove('error-shake');

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const username = isSigningUp ? usernameInput.value.trim() : null;

    let isValid = true;

    // בדיקות אימות קלטים
    if (!validateEmail(email)) {
        errorMessage.textContent = 'Invalid email. Please ensure correct format.';
        isValid = false;
    } else if (password.length < 6) {
        errorMessage.textContent = 'Password must contain at least 6 characters.';
        isValid = false;
    } else if (isSigningUp && username === '') {
        errorMessage.textContent = 'Please enter a username.';
        isValid = false;
    }

    // במקרה של שגיאה, אנימציה של רעד
    if (!isValid) {
        // טכניקה להפעלה מחדש של האנימציה
        void errorMessage.offsetWidth; 
        errorMessage.classList.add('error-shake');
    }

    // פונקצית עזר לבדיקת פורמט אימייל
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(email);
    }

    // מעבר לדף פרופיל במקרה של הצלחה
    if (isValid) {
        console.log(`Email: ${email}, Password: ${password}, Username: ${username}`);
        alert('Login successful! Redirecting to profile...');
        window.location.href = 'profile.html';
    }
});


    }
);





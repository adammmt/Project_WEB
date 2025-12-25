document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('new-recipe-form');
    const ingredientsTableBody = document.querySelector('#ingredients-table tbody');
    const addIngredientBtn = document.getElementById('add-ingredient-btn');

    // הוספת שורה ראשונה אוטומטית עם טעינת הדף
    addIngredientRow();

// 1. האזנה לאירוע- הוספת שורת מרכיב במתכון
addIngredientBtn.addEventListener('click', addIngredientRow); // דרישה ראשונה
    // יצירת שורת קלט חדשה בטבלת רכיבים
    function addIngredientRow() {
        const newRow = ingredientsTableBody.insertRow();
        newRow.innerHTML = `
            <td><input type="text" placeholder="e.g., Flour" class="ingredient-name" required></td>
            <td><input type="text" placeholder="e.g., cups" class="unit-measure" required></td>
            <td><input type="number" min="0" step="0.01" placeholder="1.5" class="quantity" required></td>
            <td><button type="button" class="remove-ingredient-btn">X</button></td>
        `;

        // מחיקת שורה שנוספה
        newRow.querySelector('.remove-ingredient-btn').addEventListener('click', (e) => {
            // ווידוא מינימום רכיב אחד במתכון 
            // כל שדות החובה מולאו
            if (ingredientsTableBody.rows.length > 1) {
                e.target.closest('tr').remove();
            } else {
                alert("You must have at least one ingredient!");
            }
        });
    }

    // 2. שליחת הטופס ובדיקת תקינות השדות
    form.addEventListener('submit', (e) => { // דרישה שניה
        e.preventDefault();

        // איפוס התראות שגיאה קודמות מהמסך
        document.querySelectorAll('.error-text').forEach(el => el.textContent = '');

        if (validateForm()) {
            // אם האימות עובר, הנתונים מוכנים לעיבוד (צד השרת בפרויקט המלא)
            alert('Recipe saved successfully! Navigating to profile...');

            // הודעת הצלחה
            // ניווט חזרה לדף הפרופיל
            window.location.href = 'profile.html';
        } else {
            // אם האימות נכשל, הודעות שגיאה כבר מוצגות על ידי validateForm()
            document.getElementById('general-error').textContent = 'Please fix the errors indicated above.';
        }
    });

    // --- פונקציית אימות בצד הלקוח ---
    function validateForm() {
        let isValid = true;

        // A. אימות שדות בסיסיים
        const recipeName = document.getElementById('recipe-name').value.trim();
        const servings = document.getElementById('servings').value;
        const instructions = document.getElementById('instructions').value.trim();

        if (recipeName === '') {
            document.getElementById('error-name').textContent = 'Recipe Name is required.';
            isValid = false;
        }
        if (servings === '' || parseInt(servings) < 1) {
            document.getElementById('error-servings').textContent = 'Servings must be a positive number.';
            isValid = false;
        }
        if (instructions === '') {
            document.getElementById('error-instructions').textContent = 'Preparation instructions are required.';
            isValid = false;
        }

        // B. אימות רכיבים (השדות מלאים והכמויות הן מספריות)
        const ingredientRows = ingredientsTableBody.rows;
        let ingredientsCount = 0;

        for (let i = 0; i < ingredientRows.length; i++) {
            const inputs = ingredientRows[i].querySelectorAll('input');
            const name = inputs[0].value.trim();
            const unit = inputs[1].value.trim();
            const quantity = inputs[2].value.trim();

            if (name === '' || unit === '' || quantity === '') {
                // יש למלא את כל פרטי הרכיב
                document.getElementById('error-ingredients').textContent = 'All ingredient fields (name, unit, quantity) must be filled.';
                isValid = false;
                break;
            }

            // בדיקה האם הכמות היא מספר
            if (isNaN(parseFloat(quantity))) {
                document.getElementById('error-ingredients').textContent = 'Ingredient quantity must be a number.';
                isValid = false;
                break;
            }

            ingredientsCount++;
        }

        // מינימום רכיב אחד
        if (ingredientsCount === 0) {
            document.getElementById('error-ingredients').textContent = 'At least one ingredient is required.';
            isValid = false;
        }


        return isValid;
    }
});
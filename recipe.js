/* ניהול תצוגת המתכון הנבחר וחישוב דינמי של כמויות הרכיבים
 בהתאם למספר המנות שהמשתמש בוחר.
 */

document.addEventListener('DOMContentLoaded', () => {
    // שליפת אלמנטים לעדכון התוכן בדף מקוד הHTML 
    const titleEl = document.getElementById('recipe-title');
    const imageEl = document.getElementById('recipe-main-image');
    const servingsInput = document.getElementById('current-servings');
    const ingredientsList = document.getElementById('ingredients-list');
    const instructionsEl = document.getElementById('recipe-instructions');

    const shareBtn = document.getElementById('share-btn');
    const shareControls = document.getElementById('share-controls');
    const sendShareBtn = document.getElementById('send-share-btn');
    const shareUsernameInput = document.getElementById('share-username');
    const shareMessage = document.getElementById('share-message');

    // 1. נתוני המתכונים השמורים
    //----------------------------
    const recipes = [
        {
            id: '1',
            title: 'Dreamy Chocolate Cake',
            image: 'images/chocolate-birthday-cake-1365x2048.jpg',
            baseServings: 8,
            instructions:
                'Preheat your oven to 180°C (350°F). Grease and line two round cake pans. ' +
                'In a large bowl, whisk together the dry ingredients. Add the eggs and ' +
                'remaining wet ingredients and mix until smooth. Divide the batter between ' +
                'the pans and bake for about 30 minutes, or until a toothpick comes out clean. ' +
                'Let the cakes cool completely before frosting and serving.',
            ingredients: [
                { name: 'Flour',        baseQty: 2,    unit: 'cups',  isWholeUnit: false },
                { name: 'Eggs',         baseQty: 3,    unit: 'units', isWholeUnit: true  },
                { name: 'Sugar',        baseQty: 1.5,  unit: 'cups',  isWholeUnit: false },
                { name: 'Cocoa powder', baseQty: 0.75, unit: 'cups',  isWholeUnit: false },
                { name: 'Baking soda',  baseQty: 1.5,  unit: 'tsp',   isWholeUnit: false }
            ]
        },
        {
            id: '2',
            title: 'Creamy Pesto Pasta',
            image: 'images/Creamy-Pesto-Pasta-1-scaled.jpg',
            baseServings: 4,
            instructions:
                'Cook the pasta in salted boiling water until al dente. Reserve some pasta water. ' +
                'In a pan, stir together cream, pesto and a bit of pasta water. Add the hot pasta, ' +
                'toss to coat and finish with grated parmesan. Serve immediately.',
            ingredients: [
                 { name: 'Pasta',          baseQty: 300, unit: 'g',    isWholeUnit: false },
                 { name: 'Cooking cream', baseQty: 1,   unit: 'cup',  isWholeUnit: false },
                 { name: 'Pesto',          baseQty: 0.5, unit: 'cup',  isWholeUnit: false  },  
                 { name: 'Parmesan',       baseQty: 0.5, unit: 'unit',  isWholeUnit: true  },  
                 { name: 'Salt',           baseQty: 1,   unit: 'tsp',  isWholeUnit: false }
            ]
        },
        {
            id: '3',
            title: 'Summer Quinoa Salad',
            image: 'images/Summer-Quinoa-Salad-8.jpg',
            baseServings: 3,
            instructions:
                'Rinse quinoa well, then cook in water until fluffy. Let cool completely. ' +
                'Toss with chopped cucumber, cherry tomatoes, herbs and feta. Dress with olive oil, ' +
                'lemon juice, salt and pepper.',
            ingredients: [
                { name: 'Quinoa',          baseQty: 1,   unit: 'cup',  isWholeUnit: false },
                { name: 'Water',           baseQty: 2,   unit: 'cups', isWholeUnit: false },
                { name: 'Cherry tomatoes', baseQty: 1,   unit: 'unit',  isWholeUnit: true  },  
                { name: 'Cucumber',        baseQty: 1,   unit: 'unit',  isWholeUnit: true  },  
                { name: 'Feta cheese',     baseQty: 0.5, unit: 'cup',  isWholeUnit: false }
            ]
        },
        {
            id: '4',
            title: 'Cinnamon French Toast',
            image: 'images/Easy-Cinnamon-French-Toast-Recipe.jpg',
            baseServings: 2,
            instructions:
                'Whisk eggs, milk, sugar and cinnamon in a shallow bowl. Dip bread slices ' +
                'on both sides. Cook in a buttered pan until golden brown. Serve warm with ' +
                'maple syrup or powdered sugar.',
            ingredients: [
                { name: 'Bread slices', baseQty: 4, unit: 'units', isWholeUnit: true },
                { name: 'Eggs',         baseQty: 2, unit: 'units', isWholeUnit: true },
                { name: 'Milk',         baseQty: 0.75, unit: 'cup',   isWholeUnit: false },
                { name: 'Sugar',        baseQty: 2,    unit: 'tbsp',  isWholeUnit: false },
                { name: 'Cinnamon',     baseQty: 1,    unit: 'tsp',   isWholeUnit: false }
            ]
        },
        {
            id: '5',
            title: 'Lentil Vegetable Soup',
            image: 'images/Close-up-of-hearty-vegetable-lentil-soup-with-spinach-and-carrots-in-a-rustic-bowl.jpg',
            baseServings: 5,
            instructions:
                'Sauté onion and carrots in a pot until softened. Add lentils, stock and seasonings. ' +
                'Simmer until the lentils are tender. Finish with lemon juice and fresh herbs and serve hot.',
            ingredients: [
                { name: 'Red lentils',     baseQty: 1, unit: 'cup',  isWholeUnit: false },
                { name: 'Onion',           baseQty: 1, unit: 'unit', isWholeUnit: true  },
                { name: 'Carrots',         baseQty: 2, unit: 'units',isWholeUnit: true  },
                { name: 'Vegetable stock', baseQty: 4, unit: 'cups', isWholeUnit: false }
            ]
        }
    ];

    // 2. זיהוי המתכון להצגה מתוך הפרמטרים בשורת הכתובת (URL)
    //----------------------------------------
    const params = new URLSearchParams(window.location.search);
    const recipeIdFromUrl = params.get('id') || '1';
    let currentRecipe = recipes.find(r => r.id === recipeIdFromUrl) || recipes[0];

    let currentServings = currentRecipe.baseServings;

    // 3. הצגת פרטי המתכון בדף
    //----------------------------
    function initRecipeView() {
        titleEl.textContent = currentRecipe.title;
        imageEl.src = currentRecipe.image;
        imageEl.alt = currentRecipe.title;

        currentServings = currentRecipe.baseServings;
        servingsInput.value = currentServings;

        instructionsEl.textContent = currentRecipe.instructions;
        renderIngredients();
    }

    // 4. חישוב מחדש והצגת הרכיבים לפי כמות המנות
    //-------------------------------------------------
    function renderIngredients() {
        // ניקוי הרשימה לפני הוספת פריטים חדשים
        ingredientsList.innerHTML = '';

        const ratio = currentServings / currentRecipe.baseServings;
        let warningFound = false;

        currentRecipe.ingredients.forEach(item => {
            let newQty = item.baseQty * ratio;
            
            // עיגול תוצאה 2 ספרות אחרי הנקודה
            let displayQty = Number.isInteger(newQty)
                ? newQty
                : parseFloat(newQty.toFixed(2));

            const li = document.createElement('li');
            li.textContent = item.name;

            const qtySpan = document.createElement('span');
            qtySpan.className = 'ingredient-quantity-display';
            qtySpan.textContent = `${displayQty} ${item.unit}`;

            // התראה במקרה של "שברי יחידות" במוצרים שבדרך כלל נספרים כשלמים
            if (item.isWholeUnit && !Number.isInteger(newQty)) {
                qtySpan.classList.add('warning');
                warningFound = true;
            }

            li.appendChild(qtySpan);
            ingredientsList.appendChild(li);
        });

        // הצגה/הסתרה של אזהרת הדיוק במידות
        const warningEl = document.getElementById('ingredients-warning');
        if (warningEl) {
            if (warningFound) {
                warningEl.style.display = 'block';
            } else {
                warningEl.style.display = 'none';
            }
        }
    }

    // עדכון הכמויות בזמן אמת כשהמשתמש משנה את מספר המנות
    servingsInput.addEventListener('input', (e) => {
        const newServings = parseInt(e.target.value, 10);
        if (!isNaN(newServings) && newServings >= 1) {
            currentServings = newServings;
            renderIngredients();
        }
    });

    // 5. ניהול תפריט השיתוף
    //------------------------------------
    shareBtn.addEventListener('click', () => {
        const isVisible = shareControls.style.display === 'flex';
        shareControls.style.display = isVisible ? 'none' : 'flex';
        shareBtn.textContent = isVisible ? 'Share' : 'Cancel';
        shareMessage.textContent = '';
        shareUsernameInput.value = '';
        sendShareBtn.disabled = true;
    });

    // כפתור השליחה יופעל רק אם הוזן שם משתמש באורך מינימלי
    shareUsernameInput.addEventListener('input', () => {
        const username = shareUsernameInput.value.trim();
        sendShareBtn.disabled = username.length < 3;
    });

    // לחיצה על כפתור השליחה
    sendShareBtn.addEventListener('click', () => {
        const targetUsername = shareUsernameInput.value.trim();
        if (targetUsername) {
            shareMessage.style.color = 'green';
            shareMessage.textContent = `Recipe sent to ${targetUsername}!`;
            setTimeout(() => {
                shareControls.style.display = 'none';
                shareBtn.textContent = 'Share';
            }, 2000);
        }
    });

    // 6. טעינת עמוד
    //------------------------------------
    initRecipeView();
});

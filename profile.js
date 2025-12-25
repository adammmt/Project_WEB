document.addEventListener('DOMContentLoaded', () => {

    /* ----------- 1)  "View recipe" כפתור -------------- */

    const recipeCards = document.querySelectorAll('.recipe-card');

    recipeCards.forEach(card => {
        const recipeId = card.getAttribute('data-id');
        const viewButton = card.querySelector('.view-button');

        if (viewButton && recipeId) {
            viewButton.addEventListener('click', () => {
                window.location.href = `recipe.html?id=${recipeId}`;
            });
        }
    });


    /* ---------- 2) הפעלת טאבי קבוצות (אופציונלי) ------------ */

    const groupsRow = document.getElementById('groups-row');

    if (groupsRow) {
        groupsRow.addEventListener('click', (e) => {
            if (e.target.classList.contains('group-tab')) { //בדיקה האם נלחץ אלמנט מסוג group-tab

                // ביטול הסימון הפעיל מכל כפתורי הקבוצות 
                document.querySelectorAll('.group-tab').forEach(btn =>
                    btn.classList.remove('active')
                );
                e.target.classList.add('active');

                //שליפת שם הקבוצה מתוך data-group
                const group = e.target.dataset.group;
                console.log("Selected group:", group);
            }
        });
    }



    /* 
       3) כפתור "+" להוספת קבוצה (ויזואלי בלבד)
       פיצ'ר עתידי – כרגע מציג הודעה בלבד
       -------------------------------------- */

    const addGroupBtn = document.getElementById('add-group-btn');

    if (addGroupBtn) {
        addGroupBtn.addEventListener('click', () => {
            alert("Feature coming soon :)");
        });
    }

});

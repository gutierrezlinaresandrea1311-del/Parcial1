document.addEventListener('DOMContentLoaded', () => {
    const missionText = document.querySelector('.card-text');
    const changeSizeBtn = document.querySelector('.btn:first-of-type');
    const changeColorBtn = document.querySelector('.btn:last-of-type');
    
    let isSmallSize = true;
    let isDefaultColor = true;

    changeSizeBtn.addEventListener('click', () => {
        if (isSmallSize) {
            missionText.style.fontSize = '1.25rem'; 
        } else {
            missionText.style.fontSize = '1rem'; 
        }
        isSmallSize = !isSmallSize;
    });

    changeColorBtn.addEventListener('click', () => {
        if (isDefaultColor) {
            missionText.style.color = '#dc3545';
        } else {
            missionText.style.color = '#6c757d';
        }
        isDefaultColor = !isDefaultColor;
    });
});
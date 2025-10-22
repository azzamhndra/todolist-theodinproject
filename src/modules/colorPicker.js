export default function initColorPicker() {
    const colorOptions = document.querySelector(".color-picker__options");
    const colorPicker = document.querySelector(".color-picker");
    const colorArrow = document.querySelector(".color-picker__arrow");
    const colorSelected = document.querySelector(".color-picker__selected")
    const selectedText = colorSelected.querySelector(".color-picker__text");
    const selectedDot = colorSelected.querySelector(".color-picker__dot")

    let selectedColor = null;

    colorPicker.addEventListener("click", () => {
        colorOptions.classList.toggle("active");
        colorArrow.classList.toggle("active");
    })

    colorOptions.addEventListener("click", (e) => {
        const colorOption = e.target.closest(".color-picker__option");

        if(!colorOption) return;

        selectedColor = colorOption.dataset.value;
        const colorLabel = colorOption.querySelector(".color-picker__label").textContent;
        const colorDot = colorOption.querySelector(".color-picker__dot")

        selectedText.textContent = colorLabel;
        selectedDot.style.backgroundColor = window.getComputedStyle(colorDot).backgroundColor;

        colorOptions.classList.toggle('active');
        colorArrow.classList.toggle('active');
    })

    return {
        getSelectedColor: () => selectedColor,
        reset: () => {
            selectedColor = null;
            selectedDot.style.backgroundColor = 'rgb(84, 84, 84)';
            selectedText.textContent = 'Select a color'
        }
    }
}

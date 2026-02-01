const textareas = document.querySelectorAll("textarea")

textareas.forEach((textarea) => {
  textarea.addEventListener("input", () => {
    const size = textarea.value.length
    textarea.parentElement.querySelector(".maxChar__num").textContent = String(size)
  })
})
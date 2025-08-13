export function hoursClick(){
  const hours = document.querySelectorAll(".hour-available")

  hours.forEach((available) => {
    available.addEventListener("click", (selected) =>{
      //Remove a classe hour-selected de todas a lis nao selecionadas.
      hours.forEach((hour) => {
        hour.classList.remove("hour-selected")
      })
      //adiciona classe na li selecionada
      selected.target.classList.add("hour-selected")
    })
  })
}
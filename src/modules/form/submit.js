import dayjs from "dayjs"
import { schedulesNew } from "../../services/schedules-new.js"

import { schedulesDay } from "../schedules/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")

// Data atual para o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

//Carrega a data atual
selectedDate.value = inputToday

//Define data minima com atual
selectedDate.min = inputToday

form.onsubmit = async(event) => {
  //Previne comportamento padrão de carregar a pagina.
  event.preventDefault()

  try {
    //Recuperando o nome do cliente.
    const name = clientName.value.trim()

    if(!name) {
      return alert("Informe o nome do cliente!")
    }
    // Recupera o horário selecionado.
    const hourSelected = document.querySelector(".hour-selected")

    if(!hourSelected) {
      return alert("Selecione o horário.")
    }
    //Recupera somente a hora.
    const [hour] = hourSelected.innerText.split(":")

    //Insere a hora na data.
    const when = dayjs(selectedDate.value).add(hour,"hour")

    //gera um ID
    const id = new Date().getTime().toString()

    await schedulesNew({
      id,
      name,
      when,
    })

    //Recarrega os agendamentos.
    await schedulesDay()

    //Limpa o nome do cliente.
    clientName.value = ""

  } catch (error) {
    alert("Não foi possível realizar o agendamento.")
    console.log(error)
  }
}
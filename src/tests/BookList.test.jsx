import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import BookList from "../components/BookList"
import fantasyBooks from "../data/fantasy.json"
import historyBooks from "../data/history.json"
import horrorBooks from "../data/horror.json"
import romanceBooks from "../data/romance.json"
import scifiBooks from "../data/scifi.json"

describe("montaggio cards", () => {
  it("checks if the number of bootstrap cards is the same as the number of JSON fanatsyBooks", () => {
    render(<BookList libri={fantasyBooks} />)

    const cardsFantasy = screen.getAllByTestId("cards")
    console.log("Numero di libri Fantasy nel JSON:", fantasyBooks.length)
    console.log("Numero di card Fantasy renderizzate:", cardsFantasy.length)

    expect(cardsFantasy.length).toBe(fantasyBooks.length)
  })

  it("checks if the number of bootstrap cards is the same as the number of JSON historyBooks", () => {
    render(<BookList libri={historyBooks} />)

    const cardsHistory = screen.getAllByTestId("cards")
    console.log("Numero di libri History nel JSON:", historyBooks.length)
    console.log("Numero di card History renderizzate:", cardsHistory.length)

    expect(cardsHistory.length).toBe(historyBooks.length)
  })

  it("checks if the number of bootstrap cards is the same as the number of JSON horrorBooks", () => {
    render(<BookList libri={horrorBooks} />)

    const cardsHorror = screen.getAllByTestId("cards")
    console.log("Numero di libri Horror nel JSON:", horrorBooks.length)
    console.log("Numero di card Horror renderizzate:", cardsHorror.length)

    expect(cardsHorror.length).toBe(horrorBooks.length)
  })

  it("checks if the number of bootstrap cards is the same as the number of JSON romanceBooks", () => {
    render(<BookList libri={romanceBooks} />)

    const cardsRomance = screen.getAllByTestId("cards")
    console.log("Numero di libri Romance nel JSON:", romanceBooks.length)
    console.log("Numero di card Romance renderizzate:", cardsRomance.length)

    expect(cardsRomance.length).toBe(romanceBooks.length)
  })

  it("checks if the number of bootstrap cards is the same as the number of JSON scifiBooks", () => {
    render(<BookList libri={scifiBooks} />)

    const cardsScifi = screen.getAllByTestId("cards")
    console.log("Numero di libri Romance nel JSON:", scifiBooks.length)
    console.log("Numero di card Romance renderizzate:", cardsScifi.length)

    expect(cardsScifi.length).toBe(scifiBooks.length)
  })

  it("checks if by clicking the card becomes red", () => {
    render(<BookList libri={historyBooks} />)
    const cards = screen.getAllByTestId("card")
    const primaCard = cards[0]

    //simulo il click sulla prima card

    expect(primaCard).not.toHaveStyle("border: 3px solid rgb(255, 0, 0)")
    fireEvent.click(primaCard)
    expect(primaCard).toHaveStyle("border: 3px solid rgb(255, 0, 0)")
  })
})

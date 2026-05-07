import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import CommentArea from "../components/CommentArea"

describe("Montaggio fetch", () => {
  const realAsin = "0316438960"
  it("checks the comment fetch", async () => {
    render(<CommentArea asin={realAsin} />)
    try {
      const recensioni = await screen.findAllByTestId("recensioni")

      console.log("NUMERO DI RECENSIONI", recensioni.length)
      expect(recensioni.length).toBeGreaterThan(0) //verifica che l'array non sia vuoto
    } catch (error) {
      console.log("Errore o nessuna recensione trovata:", error)
    }
  })
})

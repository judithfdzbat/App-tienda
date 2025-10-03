import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'

test('buscar filtra productos y añadir al carrito actualiza contador', async () => {
  const user = userEvent.setup()
  render(<App />)

  // Filtra por "taza"
  const input = screen.getByRole('textbox', { name: /buscar productos/i })
  await user.type(input, 'taza')

  // Sólo debería aparecer "Taza Minimal"
  expect(screen.getByText(/Taza Minimal/i)).toBeInTheDocument()
  // Añadir al carrito
  const addBtn = screen.getByRole('button', { name: /añadir taza minimal/i })
  await user.click(addBtn)

  // Abre carrito y comprueba cantidad
  const openCart = screen.getByRole('button', { name: /abrir carrito/i })
  await user.click(openCart)
  expect(screen.getByText('1')).toBeInTheDocument()
})

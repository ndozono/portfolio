import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Input } from './Field'

describe('Input', () => {
  it('associates the label with the control', () => {
    render(<Input label="Email" />)
    // getByLabelText only succeeds if label/htmlFor wiring is correct.
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('marks the field invalid and links the error message via aria-describedby', () => {
    render(<Input label="Email" error="Required" />)
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    const desc = input.getAttribute('aria-describedby')
    expect(desc).toBeTruthy()
    expect(screen.getByRole('alert')).toHaveTextContent('Required')
  })

  it('exposes the hint through aria-describedby when there is no error', () => {
    render(<Input label="Name" hint="Full name" />)
    const input = screen.getByLabelText('Name')
    expect(input.getAttribute('aria-describedby')).toContain('hint')
  })
})

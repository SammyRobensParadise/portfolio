import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'

import EmailModal from '../../components/Email/EmailModal'

jest.mock('axios')
const mockedPost = axios.post as unknown as jest.Mock

describe('EmailModal', () => {
  beforeEach(() => {
    mockedPost.mockResolvedValue({ status: 200 })
  })

  it('renders the contact form when shown', () => {
    render(<EmailModal show setShow={jest.fn()} />)

    expect(
      screen.getByRole('heading', { name: /let's get in touch/i })
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('associates every label with its control', () => {
    render(<EmailModal show setShow={jest.fn()} />)

    expect(screen.getByLabelText(/full name/i)).toHaveAttribute('name', 'name')
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('name', 'email')
    expect(screen.getByLabelText(/message/i)).toHaveAttribute('name', 'message')
  })

  it('blocks submission and shows errors when required fields are empty', async () => {
    const user = userEvent.setup()
    render(<EmailModal show setShow={jest.fn()} />)

    await user.click(screen.getByRole('button', { name: /send message/i }))

    await waitFor(() => {
      expect(screen.getAllByText('Required').length).toBeGreaterThan(0)
    })
    expect(mockedPost).not.toHaveBeenCalled()
  })

  it('posts the form values to /api/email when valid', async () => {
    const user = userEvent.setup()
    render(<EmailModal show setShow={jest.fn()} />)

    await user.type(screen.getByLabelText(/full name/i), 'Sammy')
    await user.type(screen.getByLabelText(/email/i), 'visitor@example.com')
    await user.type(screen.getByLabelText(/message/i), 'Hello there')
    await user.click(screen.getByRole('button', { name: /send message/i }))

    await waitFor(() => {
      expect(mockedPost).toHaveBeenCalledWith('/api/email', {
        name: 'Sammy',
        email: 'visitor@example.com',
        message: 'Hello there'
      })
    })
  })

  it('surfaces a failure message when the request errors', async () => {
    mockedPost.mockRejectedValue(new Error('network'))
    const user = userEvent.setup()
    render(<EmailModal show setShow={jest.fn()} />)

    await user.type(screen.getByLabelText(/full name/i), 'Sammy')
    await user.type(screen.getByLabelText(/email/i), 'visitor@example.com')
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(
      await screen.findByText(/was not sent successfully/i)
    ).toBeInTheDocument()
  })
})

import React from 'react';
import '@testing-library/jest-dom';
import { jest, expect, describe, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import { useQuery } from '@tanstack/react-query';
import App from '../src/App';

jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn(),
  useMutation: jest.fn(() => ({ mutate: jest.fn() })),
  useQueryClient: jest.fn(() => ({ invalidateQueries: jest.fn() })),
}));

jest.mock('../src/NotificationContext', () => ({
  useNotification: jest.fn(() => [null, jest.fn()]),
}));

jest.mock('../src/components/AnecdoteForm', () => {
  const MockAnecdoteForm = () => <div>AnecdoteForm</div>;
  MockAnecdoteForm.displayName = 'MockAnecdoteForm';
  return MockAnecdoteForm;
});

describe('App component', () => {
  it('renders anecdotes and the vote buttons', () => {
    useQuery.mockReturnValue({
      isLoading: false,
      data: [
        { id: '1', content: 'Anecdote 1', votes: 3 },
        { id: '2', content: 'Anecdote 2', votes: 5 },
      ],
    });

    render(<App />);

    expect(screen.getByText('Anecdote app')).toBeInTheDocument();
    expect(screen.getByText('Anecdote 1')).toBeInTheDocument();
    expect(screen.getByText('has 3')).toBeInTheDocument();
    expect(screen.getByText('Anecdote 2')).toBeInTheDocument();
    expect(screen.getByText('has 5')).toBeInTheDocument();
    expect(screen.getAllByText('vote')).toHaveLength(2);
  });
});

import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';

import { env } from '@/lib/env';
import { server } from '@/test/server';
import { renderWithProviders, screen, waitFor, within } from '@/test/test-utils';

import { resetTodos } from '../mocks/handlers';
import { TodosPage } from './todos-page';

describe('TodosPage', () => {
  beforeEach(() => {
    resetTodos();
  });

  it('renders todos from the API', async () => {
    renderWithProviders(<TodosPage />);

    expect(await screen.findByText('Explore the project structure')).toBeInTheDocument();
    expect(screen.getByText('1 remaining')).toBeInTheDocument();
  });

  it('adds a todo', async () => {
    const { user } = renderWithProviders(<TodosPage />);
    await screen.findByText('Explore the project structure');

    await user.type(screen.getByLabelText('New todo'), 'Write tests');
    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(await screen.findByText('Write tests')).toBeInTheDocument();
    expect(screen.getByLabelText('New todo')).toHaveValue('');
  });

  it('shows a validation error for an empty title', async () => {
    const { user } = renderWithProviders(<TodosPage />);

    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Title is required');
  });

  it('toggles and deletes a todo', async () => {
    const { user } = renderWithProviders(<TodosPage />);
    const checkbox = await screen.findByRole('checkbox', { name: /delete src\/features\/todos/i });

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(await screen.findByText('0 remaining')).toBeInTheDocument();

    const list = screen.getByRole('list');
    await user.click(within(list).getByRole('button', { name: /delete "explore/i }));
    await waitFor(() => {
      expect(screen.queryByText('Explore the project structure')).not.toBeInTheDocument();
    });
  });

  it('shows an error state when the request fails', async () => {
    server.use(
      http.get(`${env.VITE_API_URL}/todos`, () =>
        HttpResponse.json({ message: 'Server exploded' }, { status: 500 }),
      ),
    );
    renderWithProviders(<TodosPage />);

    expect(await screen.findByText('Server exploded')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });
});

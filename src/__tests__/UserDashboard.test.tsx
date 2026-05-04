import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import UserDashboard, { API_URL } from '../components/UserDashboard';
import type { User } from '../components/UserDashboard';


const mockUsers: User[] = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor' },
    { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer' },
];


const server = setupServer(
    rest.get(API_URL, (_req, res, ctx) => res(ctx.json(mockUsers)))
);

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());


function renderDashboard() {
    return render(<UserDashboard />);
}


describe('UserDashboard', () => {

    describe('Loading state', () => {
        it('shows a loading spinner while the request is in flight', () => {

            server.use(
                rest.get(API_URL, (_req, res, ctx) =>
                    res(ctx.delay('infinite'), ctx.json([]))
                )
            );

            renderDashboard();

            expect(screen.getByRole('status', { name: /loading users/i })).toBeInTheDocument();
        });

        it('does not show an error or empty state while loading', () => {
            server.use(
                rest.get(API_URL, (_req, res, ctx) =>
                    res(ctx.delay('infinite'), ctx.json([]))
                )
            );

            renderDashboard();

            expect(screen.queryByRole('alert')).not.toBeInTheDocument();
            expect(screen.queryByText(/no records found/i)).not.toBeInTheDocument();
        });
    });


    describe('Success state (data available)', () => {
        it('renders the list of users after a successful fetch', async () => {
            renderDashboard();

            await waitFor(() => {
                expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
            });

            expect(screen.getByText('Bob Smith')).toBeInTheDocument();
            expect(screen.getByText('Carol White')).toBeInTheDocument();
        });

        it("displays each user's email", async () => {
            renderDashboard();

            await waitFor(() => {
                expect(screen.getByText('alice@example.com')).toBeInTheDocument();
            });

            expect(screen.getByText('bob@example.com')).toBeInTheDocument();
            expect(screen.getByText('carol@example.com')).toBeInTheDocument();
        });

        it("displays each user's role badge", async () => {
            renderDashboard();

            await waitFor(() => {
                expect(screen.getByText('Admin')).toBeInTheDocument();
            });

            expect(screen.getByText('Editor')).toBeInTheDocument();
            expect(screen.getByText('Viewer')).toBeInTheDocument();
        });

        it('does not show the loading spinner after data loads', async () => {
            renderDashboard();

            await waitFor(() => {
                expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
            });

            expect(screen.queryByRole('status', { name: /loading users/i })).not.toBeInTheDocument();
        });

        it('does not show an error message when data loads successfully', async () => {
            renderDashboard();

            await waitFor(() => {
                expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
            });

            expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        });
    });


    describe('Empty state (API returns an empty array)', () => {
        beforeEach(() => {
            server.use(
                rest.get(API_URL, (_req, res, ctx) => res(ctx.json([])))
            );
        });

        it('shows "No records found" when the API returns an empty array', async () => {
            renderDashboard();

            await waitFor(() => {
                expect(screen.getByText(/no records found/i)).toBeInTheDocument();
            });
        });

        it('does not render any user list items in the empty state', async () => {
            renderDashboard();

            await waitFor(() => {
                expect(screen.getByText(/no records found/i)).toBeInTheDocument();
            });

            expect(screen.queryByText('Alice Johnson')).not.toBeInTheDocument();
        });

        it('does not show the loading spinner in the empty state', async () => {
            renderDashboard();

            await waitFor(() => {
                expect(screen.getByText(/no records found/i)).toBeInTheDocument();
            });

            expect(screen.queryByRole('status', { name: /loading users/i })).not.toBeInTheDocument();
        });
    });


    describe('Error state (API fails)', () => {
        it('shows an error message when the server returns a 500', async () => {
            server.use(
                rest.get(API_URL, (_req, res, ctx) =>
                    res(ctx.status(500), ctx.json({ message: 'Internal Server Error' }))
                )
            );

            renderDashboard();

            await waitFor(() => {
                expect(screen.getByRole('alert')).toBeInTheDocument();
            });

            expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
        });

        it('shows an error message when the server returns a 404', async () => {
            server.use(
                rest.get(API_URL, (_req, res, ctx) =>
                    res(ctx.status(404), ctx.json({ message: 'Not Found' }))
                )
            );

            renderDashboard();

            await waitFor(() => {
                expect(screen.getByRole('alert')).toBeInTheDocument();
            });
        });

        it('shows an error message when the network request fails entirely', async () => {
            server.use(
                rest.get(API_URL, (_req, res) => res.networkError('Network failure'))
            );

            renderDashboard();

            await waitFor(() => {
                expect(screen.getByRole('alert')).toBeInTheDocument();
            });
        });

        it('does not show the loading spinner after an error', async () => {
            server.use(
                rest.get(API_URL, (_req, res, ctx) =>
                    res(ctx.status(500), ctx.json({}))
                )
            );

            renderDashboard();

            await waitFor(() => {
                expect(screen.getByRole('alert')).toBeInTheDocument();
            });

            expect(screen.queryByRole('status', { name: /loading users/i })).not.toBeInTheDocument();
        });

        it('does not show user data after an error', async () => {
            server.use(
                rest.get(API_URL, (_req, res, ctx) =>
                    res(ctx.status(500), ctx.json({}))
                )
            );

            renderDashboard();

            await waitFor(() => {
                expect(screen.getByRole('alert')).toBeInTheDocument();
            });

            expect(screen.queryByText('Alice Johnson')).not.toBeInTheDocument();
        });
    });

    describe('Page structure', () => {
        it('always renders the "User Dashboard" heading', async () => {
            renderDashboard();

            // Heading is present immediately (before fetch resolves)
            expect(screen.getByRole('heading', { name: /user dashboard/i })).toBeInTheDocument();
        });
    });
});

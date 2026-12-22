import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import App from './App';

afterEach(cleanup);

it('renders the navigation and the About page', () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  expect(screen.getByRole('heading', { name: 'About holDING' })).toBeDefined();
  expect(screen.getByRole('link', { name: 'MyAlbums' })).toBeDefined();
});

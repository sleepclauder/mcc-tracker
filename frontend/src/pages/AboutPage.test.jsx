import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AboutPage from './AboutPage';
import { MCC_LABELS } from '../utils/mcc';
import { version } from '../../package.json';

function renderPage() {
  return render(<MemoryRouter><AboutPage /></MemoryRouter>);
}

describe('AboutPage', () => {
  it('explains what MCC is', () => {
    renderPage();
    expect(screen.getByText('Зачем это нужно')).toBeInTheDocument();
    expect(screen.getByText(/Merchant Category Code/)).toBeInTheDocument();
  });

  it('lists every MCC category from MCC_LABELS', () => {
    renderPage();
    for (const mcc of Object.keys(MCC_LABELS)) {
      expect(screen.getByText(mcc)).toBeInTheDocument();
    }
  });

  it('shows app version and a link back to the map', () => {
    renderPage();
    expect(screen.getByText(`Версия ${version}`)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /На карту/ })).toHaveAttribute('href', '/');
  });
});

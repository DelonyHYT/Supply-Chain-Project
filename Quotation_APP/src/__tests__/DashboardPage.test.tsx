import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import DashboardPage from '../pages/DashboardPage';
import { BrowserRouter } from 'react-router-dom';
import { api } from '../api';

// Mock the API and Auth
vi.mock('../api');
vi.mock('../lib/auth', () => ({
  getRole: () => 'admin'
}));

describe('DashboardPage', () => {
  it('renders loading state initially', () => {
    vi.mocked(api.getProjects).mockReturnValue(new Promise(() => {}));
    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );
    expect(screen.getByText(/正在載入分析數據/i)).toBeDefined();
  });

  it('renders data when API call is successful', async () => {
    vi.mocked(api.getProjects).mockResolvedValue([{ id: 1, name: 'Project 1' }]);
    vi.mocked(api.getProjectAnalysis).mockResolvedValue({
      suppliers: ['Supplier A'],
      category_totals: { ME: { 'Supplier A': 100 } }
    });
    vi.mocked(api.getAIInsights).mockResolvedValue({ insights: 'AI Advice' });

    render(
      <BrowserRouter>
        <DashboardPage />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/視覺化分析看板/i)).toBeDefined();
      expect(screen.getByText(/Supplier A/i)).toBeDefined();
      expect(screen.getByText(/AI Advice/i)).toBeDefined();
    });
  });
});

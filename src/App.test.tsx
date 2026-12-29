import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './App';
import { SosProvider } from './context/SosContext';

function renderApp(initialPath = '/') {
  return render(
    <SosProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <AppRoutes />
      </MemoryRouter>
    </SosProvider>
  );
}

describe('112 India SOS End-to-End Flows', () => {
  it('renders Splash screen with 112 SOS button, PS Kondli card, and Call 112 dock', () => {
    renderApp('/');
    expect(screen.getByRole('button', { name: /112 SOS/i })).toBeInTheDocument();
    expect(screen.getByText('PS Kondli')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Call 112/i })).toBeInTheDocument();
  });

  it('logs in with OTP and reaches Home with Other services', () => {
    renderApp('/login');
    expect(screen.getByRole('heading', { name: /Sign in with OTP/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Verify & continue/i }));
    expect(screen.getByRole('link', { name: /Other services/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /Other services/i }));
    expect(screen.getByText('Medical')).toBeInTheDocument();
    expect(screen.getByText('Elderly')).toBeInTheDocument();
  });

  it('completes full SOS flow: Trigger -> Sending -> Received -> Camera -> Details -> Stop', () => {
    vi.useFakeTimers();
    renderApp('/');

    // Tap 112 SOS
    fireEvent.click(screen.getByRole('button', { name: /112 SOS/i }));
    expect(screen.getByRole('heading', { name: /Sending alert/i })).toBeInTheDocument();

    // Advance to Alert Received
    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.getByRole('heading', { name: /Alert received/i })).toBeInTheDocument();

    // Open Camera View and toggle mode & flash
    fireEvent.click(screen.getByRole('link', { name: /Open full camera view/i }));
    expect(screen.getByRole('heading', { name: /Camera/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Front' }));
    expect(screen.getByRole('tab', { name: 'Front' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('button', { name: /Flash off/i }));
    expect(screen.getByRole('button', { name: /Flash on/i })).toHaveAttribute('aria-pressed', 'true');

    // Back to Received -> More Details -> Retry contact
    fireEvent.click(screen.getByRole('link', { name: /Back to status/i }));
    fireEvent.click(screen.getByRole('link', { name: /More details/i }));
    expect(screen.getByRole('heading', { name: /More details/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'हिन्दी' }));
    expect(screen.getByText(/मुझे .* मदद की ज़रूरत है/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText('Not delivered')).not.toBeInTheDocument();

    // Close Details -> Tap to stop -> Confirm -> Alert Ended
    fireEvent.click(screen.getByRole('link', { name: /Close details/i }));
    fireEvent.click(screen.getByRole('button', { name: /Can't hold\? Tap to stop/i }));
    fireEvent.click(screen.getByRole('button', { name: /Yes, stop alert/i }));
    expect(screen.getByRole('heading', { name: /I am safe/i })).toBeInTheDocument();

    vi.useRealTimers();
  });

  it('never reopens a cancelled alert if a late confirmation arrives', () => {
    vi.useFakeTimers();
    renderApp('/');

    fireEvent.click(screen.getByRole('button', { name: /112 SOS/i }));
    expect(screen.getByRole('heading', { name: /Sending alert/i })).toBeInTheDocument();

    // Cancel via tap fallback while sending
    fireEvent.click(screen.getByRole('button', { name: /Can't hold\? Tap to cancel/i }));
    fireEvent.click(screen.getByRole('button', { name: /Yes, cancel alert/i }));
    expect(screen.getByRole('heading', { name: /Alert cancelled/i })).toBeInTheDocument();

    // Even after 5 seconds, late confirmation must not reopen Alert received
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByRole('heading', { name: /Alert cancelled/i })).toBeInTheDocument();
    vi.useRealTimers();
  });

  it('routes to Failed to Send when offline and supports pin adjustment', () => {
    renderApp('/');
    fireEvent.click(screen.getByRole('button', { name: /Net: Online/i }));
    fireEvent.click(screen.getByRole('button', { name: /112 SOS/i }));
    expect(screen.getByRole('heading', { name: /Alert not sent/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Send SMS with location/i })).toBeInTheDocument();

    // Test Location Pin adjustment
    renderApp('/location');
    fireEvent.click(screen.getByRole('button', { name: 'Thakur Chowk' }));
    fireEvent.click(screen.getByRole('button', { name: /Confirm pin/i }));
    expect(screen.getByText(/Thakur Chowk, Thapar Gate Rd/i)).toBeInTheDocument();
  });

  it('renders status chips in both sending and active stages and toggles volunteer switch', () => {
    vi.useFakeTimers();
    renderApp('/');

    fireEvent.click(screen.getByRole('button', { name: /112 SOS/i }));
    expect(screen.getByText('Location · sharing…')).toBeInTheDocument();
    const sendingVolSwitch = screen.getByRole('switch', { name: /Volunteers/i });
    expect(sendingVolSwitch).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(sendingVolSwitch);
    expect(sendingVolSwitch).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByText('Volunteers · off')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.getByText('Location shared')).toBeInTheDocument();
    const activeSilentSwitch = screen.getByRole('switch', { name: /Silent/i });
    expect(activeSilentSwitch).toHaveAttribute('aria-checked', 'true');

    vi.useRealTimers();
  });

  it('sends an incident note from IncidentNoteCard on Received screen', () => {
    renderApp('/received');
    const input = screen.getByPlaceholderText('Briefly describe the situation.');
    fireEvent.change(input, { target: { value: 'Near Gate 2' } });
    fireEvent.click(screen.getByRole('button', { name: /Send note/i }));
    expect(screen.getAllByText('Note sent').length).toBeGreaterThanOrEqual(1);
  });

  it('shows approximate location banner only when status is approximate', () => {
    renderApp('/location');
    expect(screen.getByText(/GPS accurate/i)).toBeInTheDocument();
    expect(screen.queryByText(/Location approximate/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /GPS: ±8 m/i }));
    expect(screen.getByText(/Location approximate/i)).toBeInTheDocument();
  });

  it('renders new routes and clears notifications unread badge on visit', () => {
    renderApp('/login');
    fireEvent.click(screen.getByRole('button', { name: /Verify & continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /Profile and history menu/i }));
    const notifLink = screen.getByRole('link', { name: /Notifications/i });
    expect(notifLink).toHaveTextContent('1');

    fireEvent.click(notifLink);
    expect(screen.getByRole('heading', { name: /Notifications/i })).toBeInTheDocument();
    expect(screen.getByText(/PS Kondli jurisdiction updated/i)).toBeInTheDocument();

    // Return to Home and verify unread badge cleared
    fireEvent.click(screen.getByRole('link', { name: /Back to Home/i }));
    fireEvent.click(screen.getByRole('button', { name: /Profile and history menu/i }));
    expect(screen.getByRole('link', { name: /Notifications/i })).not.toHaveTextContent('1');

    renderApp('/trackme');
    expect(screen.getByRole('heading', { name: 'TrackMe' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Start sharing/i })).toBeInTheDocument();

    renderApp('/chat');
    expect(screen.getByRole('heading', { name: /Chat us/i })).toBeInTheDocument();

    renderApp('/about');
    expect(screen.getByRole('heading', { name: /About us/i })).toBeInTheDocument();
  });
});

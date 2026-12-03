import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../../App';

function renderPath(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

function paragraphMatching(pattern: RegExp) {
  return (_content: string, element: Element | null | undefined) =>
    Boolean(element && element.tagName === 'P' && pattern.test(element.textContent || ''));
}

test('Pulse promo copy lists Someday as a period, not Later', () => {
  renderPath('/apps/pulse');

  expect(
    screen.getByText(/this year, someday — or pick a specific date/i)
  ).toBeInTheDocument();
  expect(screen.queryByText(/this year, later/i)).not.toBeInTheDocument();
});

test('Pulse AI docs use someday as the undated period and keep later as a legacy alias', () => {
  renderPath('/apps/pulse/ai');

  expect(
    screen.getByText(/year, or someday\. Someday has no date and no reminder/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText(paragraphMatching(/someday is the period for undated tasks/i))
  ).toBeInTheDocument();
  expect(
    screen.getByText(paragraphMatching(/legacy alias for when=someday/i))
  ).toBeInTheDocument();
  expect(
    screen.getByText(/pulse:\/\/add\?text=Read%20later&when=someday/)
  ).toBeInTheDocument();
  expect(
    screen.getByText(paragraphMatching(/Someday is someday, never nextYear/i))
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Reminder time on Someday is rejected/)
  ).toBeInTheDocument();

  expect(
    screen.queryByText(paragraphMatching(/when=someday is not a period/i))
  ).not.toBeInTheDocument();
  expect(
    screen.queryByText(paragraphMatching(/when=later/))
  ).not.toBeInTheDocument();
  expect(
    screen.queryByText(paragraphMatching(/Later is later, never nextYear or someday/i))
  ).not.toBeInTheDocument();
});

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

test('JSON format section contains schemaVersion and type, mentions completedAt, and does not contain isNote', () => {
  renderPath('/apps/pulse/ai');

  const section = screen.getByRole('heading', { level: 3, name: 'JSON format' }).closest('.app__section');
  expect(section).not.toBeNull();
  const text = section?.textContent ?? '';

  expect(text).toContain('schemaVersion');
  expect(text).toContain('type');
  expect(text).toContain('completedAt');
  expect(text).toContain('present only when isCompleted is true');

  // Format 1 is named only so existing shortcuts can be updated. The current key list must not include it.
  const currentFormat = text
    .replace('format 1, with isNote,', 'format 1,')
    .replace('instead of isNote,', 'instead of');
  expect(currentFormat).not.toContain('isNote');
});

test('Pulse app page links to Connect your AI', () => {
  renderPath('/apps/pulse');

  expect(screen.getByRole('link', { name: /connect your ai/i })).toBeInTheDocument();
  expect(screen.queryByText(/use with your AI assistant/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/for AI assistants/i)).not.toBeInTheDocument();
});

test('Pulse AI page opens with a note for the person, then assistant instructions', () => {
  renderPath('/apps/pulse/ai');

  expect(screen.getByRole('heading', { level: 1, name: 'Connect your AI' })).toBeInTheDocument();
  expect(
    screen.getByText(/give your AI assistant the link to this page/i)
  ).toBeInTheDocument();
  const instructions = screen.getByRole('heading', { level: 2, name: 'Instructions for AI' });
  expect(instructions).toHaveClass('t-h2');
  expect(
    screen.getByText(paragraphMatching(/before you promise to list, edit, complete, or delete/i))
  ).toBeInTheDocument();
  expect(
    screen.getByText(paragraphMatching(/the period parameter is when, not group/i))
  ).toBeInTheDocument();
  expect(
    screen.getByText(paragraphMatching(/occasionally again even after Always Allow/i))
  ).toBeInTheDocument();
  expect(
    screen.queryByText(paragraphMatching(/for a one-time test/i))
  ).not.toBeInTheDocument();
});

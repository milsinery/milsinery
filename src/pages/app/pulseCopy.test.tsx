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

  const intro = document.querySelector('.app__intro');
  expect(intro).not.toBeNull();
  const introParagraphs = Array.from(intro?.querySelectorAll(':scope > p') ?? []).map(
    (el) => el.textContent
  );
  expect(introParagraphs).toEqual([
    'Give your AI assistant the link to this page. It will walk you through the rest and help set everything up.',
    'Works on Mac through URLs and Shortcuts, and syncs to your other devices via iCloud.',
    'Once connected, your assistant can add tasks, view your current ones, edit or delete them, and run analytics on your tasks.',
  ]);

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

test('Pulse AI docs tell the assistant to offer cleaning up Done and not delete without agreement', () => {
  renderPath('/apps/pulse/ai');

  expect(
    screen.getByText(
      paragraphMatching(
        /After you review or summarize the completed tasks, offer to clean up the Done list if the person wants\. Do not delete anything unless they agree\./
      )
    )
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      paragraphMatching(
        /Weekly or monthly review\. Run Pulse Get Done Tasks yourself, or read Pulse\.json if the person already sent one\./
      )
    )
  ).toBeInTheDocument();

  const page = document.body.textContent || '';
  expect(page).not.toMatch(/Remove completed tasks from the app/i);
  expect(page).not.toMatch(/switch/i);
  expect(page).not.toMatch(/The person shares/i);
});

test('Pulse AI docs URL examples use future dates and document limits and x-callback-url', () => {
  renderPath('/apps/pulse/ai');

  expect(screen.getByText(/pulse:\/\/add\?text=Dentist&date=2027-03-15/)).toBeInTheDocument();
  expect(
    screen.getByText(/pulse:\/\/add\?text=Call&date=2027-03-15&remind=2027-03-16T09:00/)
  ).toBeInTheDocument();
  expect(screen.queryByText(/2026-11-0[23]/)).not.toBeInTheDocument();
  expect(
    screen.getByText(paragraphMatching(/the text can be at most 500 characters/i))
  ).toBeInTheDocument();
  expect(
    screen.getAllByText(paragraphMatching(/pulse:\/\/x-callback-url\/add.*x-success/)).length
  ).toBeGreaterThan(0);
  expect(
    screen.getByText(/Edit Task cannot set an absolute reminder/)
  ).toBeInTheDocument();
});

test('Pulse AI docs include JSON v2 examples and the Get Done Tasks command', () => {
  renderPath('/apps/pulse/ai');

  const blocks = Array.from(document.querySelectorAll('pre.app__code-block code')).map(
    (el) => JSON.parse(el.textContent || '')
  );
  expect(blocks).toHaveLength(4);
  blocks.forEach((doc) => {
    expect(doc.schemaVersion).toBe(2);
    expect(Array.isArray(doc.items)).toBe(true);
  });

  const [tasks, notes, done, shared] = blocks;
  expect(tasks.items.map((i: { group: string }) => i.group)).toEqual(['today', 'year', 'someday']);
  expect(tasks.items[1]).toMatchObject({ date: '2027-03-15', remind: '09:30' });
  expect(notes.items[0].type).toBe('note');
  expect(Object.keys(notes.items[0]).sort()).toEqual(['id', 'text', 'type']);
  expect(done.items[0]).toMatchObject({ group: 'completed', isCompleted: true });
  expect(done.items[0].completedAt).toBeDefined();
  expect(shared.exportedAt).toBeDefined();
  expect(shared.items[0].group).toBe('completed');
  blocks.forEach((doc) =>
    doc.items.forEach((item: Record<string, unknown>) =>
      Object.values(item).forEach((v) => expect(v).not.toBeNull())
    )
  );

  expect(
    screen.getByText('shortcuts run "Pulse Get Done Tasks" -o done.json')
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { level: 3, name: 'Example workflows' })
  ).toBeInTheDocument();
});

test('Pulse AI docs tell the assistant to create missing Pulse shortcuts itself', () => {
  renderPath('/apps/pulse/ai');

  expect(
    screen.getByText(paragraphMatching(/create it yourself in the Shortcuts app/i))
  ).toBeInTheDocument();
  expect(
    screen.getByText(paragraphMatching(/If Pulse Get Done Tasks is not in shortcuts list, create it yourself/i))
  ).toBeInTheDocument();
  expect(document.body.textContent || '').not.toMatch(/ask the person to create/i);
  expect(
    screen.getByText(paragraphMatching(/ISO-8601 date and time with seconds and the device’s UTC offset/))
  ).toBeInTheDocument();
});

test('Pulse AI docs explain macOS Shortcuts permissions for fewer Allow prompts', () => {
  renderPath('/apps/pulse/ai');

  const setup = screen.getByRole('heading', { level: 3, name: 'Set up once' }).closest('.app__section');
  expect(setup).not.toBeNull();
  const text = setup?.textContent ?? '';
  expect(text).toMatch(/On the first run of each shortcut, macOS may ask for permission/);
  expect(text).toContain('Always Allow');
  expect(text).toContain('Shortcuts → Settings → Advanced');
  expect(text).toContain('Allow Sharing Large Amounts of Data');
  expect(text).toContain('Allow Deleting Without Confirmation');
});

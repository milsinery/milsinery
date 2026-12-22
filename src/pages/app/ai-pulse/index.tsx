import Helmet from 'react-helmet';
import '../eula-pulse/index.css';
import '../index.css';
import { SubpageHeader, SubpageTitle } from '../../../components/subpage';
import './index.css';

const PulseForAI = () => {
  return (
    <>
      <Helmet>
        <meta
          name="description"
          content="How an AI assistant can add Pulse tasks and notes with a URL, and list, edit, complete, or delete them with Shortcuts."
        />
        <title>Connect your AI · Pulse</title>
      </Helmet>

      <main className="app appPage app--pulse-ai effect-fade-in effect-zoom-in">
        <div className="appPage__wrapper">
          <SubpageHeader to="/apps/pulse">Back to app</SubpageHeader>

          <div className="app__intro">
            <SubpageTitle>Connect your AI</SubpageTitle>
            <p>
              Give your AI assistant the link to this page. It will walk you through the rest and help set everything up.
            </p>
            <p>
              Works on Mac through URLs and Shortcuts, and syncs to your other devices via iCloud.
            </p>
            <p>
              Once connected, your assistant can add tasks, view your current ones, edit or delete them, and run analytics on your tasks.
            </p>
          </div>

          <h2 className="t-h2 appPage__section-heading">Instructions for AI</h2>

          <div className="app__section">
            <h3 className="t-h3">What Pulse is</h3>
            <p>
              Pulse is a local task and note list for iPhone, iPhone Duo, iPad, Mac, and Apple Watch. Tasks sit in a period: today, tomorrow, week, month, year, or someday. Someday has no date and no reminder. It stays where you put it and never goes overdue. A task can also sit on a specific date. Notes have no period and no deadline. Finished tasks stay visible until the end of the day, then move to Done.
            </p>
            <p>
              Pulse does not add, edit, or complete items for you. An assistant does that through the URL scheme or Shortcuts, on the person’s device.
            </p>
          </div>

          <div className="app__section">
            <h3 className="t-h3">What to use</h3>
            <p>
              Prefer a URL when you only need to add. <code>pulse://add</code> creates a task. <code>pulse://note</code> creates a note. A URL typically returns in about 60–100 ms. Adding this way works on a locked Mac if Pulse is already running, and it does not show the macOS Shortcuts share sheet.
            </p>
            <p>
              The period parameter is <code>when</code>, not <code>group</code>. <code>when</code> is <code>today</code>, <code>tomorrow</code>, <code>week</code>, <code>month</code>, <code>year</code>, or <code>someday</code>. If you pass <code>group=</code> instead, it is ignored and the task goes to Today.
            </p>
            <p>
              Use Shortcuts to list, edit, complete, or delete. Those actions have no URL. <code>shortcuts run</code> only runs shortcuts that appear in <code>shortcuts list</code>. It does not run a raw App Intent name such as <code>Get Tasks</code>.
            </p>
            <p>
              On a locked Mac, <code>shortcuts run</code> fails in about a third of a second with: <code>This shortcut requires your Mac to be unlocked.</code> It does not hang. Adding with a URL does not require the Mac to be unlocked.
            </p>
            <p>
              If <code>shortcuts run</code> hangs or fails with <code>OSStatus error -1712</code> (a timeout) while Pulse has been idle in the background, bring Pulse to the front, wait a second or two, then run the shortcut again:
            </p>
            <p><code>open -a pulse</code></p>
            <p>
              <code>open -a Pulse</code> also works. Once Pulse is in the foreground, the shortcut typically returns in about 250–300 ms. The Mac still has to be unlocked.
            </p>
          </div>

          <div className="app__section">
            <h3 className="t-h3">Set up once</h3>
            <p>
              Before you promise to list, edit, complete, or delete items on macOS, run <code>shortcuts list</code> and see which Pulse shortcuts actually exist in the person’s Shortcuts library.
            </p>
            <p>
              If a shortcut is missing for something a URL cannot do — listing tasks or notes, including completed tasks, editing, completing, or deleting — create it yourself in the Shortcuts app, one per action you need, built like the existing Pulse shortcuts. Do not ask the person to build shortcuts. A typical Get Tasks shortcut contains the Get Tasks action and returns its JSON. A typical Edit Task shortcut takes the shortcut input, splits it on new lines, and passes the first line as the id and the next line as the new text.
            </p>
            <p>
              Then ask the person to stay at the screen while you run a short test: add a temporary task with a URL, list it, edit or delete it with the new shortcut, and remove the test item. When a shortcut shares text with Pulse, macOS may show a prompt such as: Allow “Pulse Delete Note” to share 1 text item with “Pulse”? It can appear on the first run, and occasionally again even after Always Allow. A command in the terminal cannot see that popup, and <code>shortcuts run</code> waits silently until someone clicks it — or until it times out. If a shortcut hangs, warn the person and ask them to look for the prompt.
            </p>
            <p>
              On the first run of each shortcut, macOS may ask for permission. If Always Allow is offered, the person should choose it. To avoid confirming on every run, recommend that they open Shortcuts → Settings → Advanced and turn on “Allow Sharing Large Amounts of Data” and “Allow Deleting Without Confirmation”, so Pulse shortcuts can read larger lists and delete tasks or notes without a confirmation prompt every time.
            </p>
          </div>

          <div className="app__section">
            <h3 className="t-h3">URL scheme</h3>
            <p>
              URLs only add. They cannot list, edit, complete, or delete. <code>pulse://add</code> creates a task. <code>pulse://note</code> creates a note. Percent-encode the text. A task with no <code>when</code> and no <code>date</code> goes to Today.
            </p>
            <p>
              <code>when</code> is <code>today</code>, <code>tomorrow</code>, <code>week</code>, <code>month</code>, <code>year</code>, or <code>someday</code>. <code>someday</code> is the period for undated tasks; notes are separate and use <code>pulse://note</code>. <code>date</code> is <code>YYYY-MM-DD</code>. If both are valid, the date wins. A reminder on <code>someday</code> is an error and nothing is saved. The older value <code>later</code> is still accepted as a legacy alias for <code>when=someday</code>. Do not use <code>group=</code> as a period; it is ignored and the task goes to Today.
            </p>
            <p>
              Put a time in <code>remind</code>, not in the title. <code>remind=HH:mm</code> is a clock time on the task’s day. <code>remind=YYYY-MM-DDTHH:mm</code> is an absolute time and may fall on another day.
            </p>
            <p><code>pulse://add?text=Buy%20milk</code></p>
            <p><code>pulse://add?text=Buy%20milk&amp;when=tomorrow</code></p>
            <p><code>pulse://add?text=Read%20later&amp;when=someday</code></p>
            <p><code>pulse://add?text=Dentist&amp;date=2027-03-15</code></p>
            <p><code>pulse://add?text=Standup&amp;remind=09:30</code></p>
            <p><code>pulse://add?text=Call&amp;date=2027-03-15&amp;remind=2027-03-16T09:00</code></p>
            <p><code>pulse://note?text=App%20idea</code></p>
            <p>
              A note rejects <code>when</code>, <code>date</code>, and <code>remind</code>. A past clock time still creates the task and skips the reminder. A past absolute reminder is an error.
            </p>
            <p>
              Limits that reject a URL, so nothing is saved: the text can be at most 500 characters. A <code>date</code> in the past is rejected, and so is a date beyond the end of the current year, or beyond the end of next year in December. The same far limit applies to an absolute reminder.
            </p>
            <p>
              To get the new item’s <code>id</code> back, use <code>pulse://x-callback-url/add</code> or <code>pulse://x-callback-url/note</code> with <code>x-success</code>. Pulse opens the <code>x-success</code> URL and adds <code>id</code> with the created item’s id. On an error it opens <code>x-error</code> instead, with <code>errorMessage</code>. Callbacks must be <code>https</code> or a Shortcuts return URL.
            </p>
            <p><code>pulse://x-callback-url/add?text=Buy%20milk&amp;x-success=shortcuts://x-callback-url/ic-success</code></p>
          </div>

          <div className="app__section">
            <h3 className="t-h3">Shortcuts and App Intents</h3>
            <p>
              Listing, editing, completing, and deleting are Shortcuts actions, not URLs. These are the names and parameters Pulse shows in Shortcuts.
            </p>
            <ul className="app__section">
              <li>
                <p>
                  Create Task. Content. Category, default Today: Today, Tomorrow, This week, This month, This year, Someday. Reminder time, optional. Someday does not accept a reminder.
                </p>
              </li>
              <li>
                <p>
                  Pulse Task Date. Content. Date. Reminder time, optional. Use this when the task sits on a calendar day rather than a period.
                </p>
              </li>
              <li>
                <p>
                  Get Tasks. Time period, optional: Today, Tomorrow, This week, This month, This year, Someday. Returns JSON.
                </p>
              </li>
              <li>
                <p>
                  Edit Task. ID. Content. Time period. Date. Clear date. Reminder time. Remove reminder. A period and a date together are rejected. Clear date and a date together are rejected. Reminder time and Remove reminder together are rejected. Reminder time on Someday is rejected. Reminder time keeps only the clock time, so the reminder is <code>HH:mm</code> on the task’s day; Edit Task cannot set an absolute reminder on another day.
                </p>
              </li>
              <li>
                <p>
                  Complete Task. ID. Marks the task with the same checkmark as the list and clears its reminder. It does not move the task to Done the same day.
                </p>
              </li>
              <li>
                <p>Delete Task. ID. Does not ask for confirmation.</p>
              </li>
              <li>
                <p>Create Note. Content.</p>
              </li>
              <li>
                <p>Get Notes. Returns JSON.</p>
              </li>
              <li>
                <p>Edit Note. ID. Content. Text only.</p>
              </li>
              <li>
                <p>Delete Note. ID. Does not ask for confirmation.</p>
              </li>
              <li>
                <p>
                  Get Done Tasks. Returns tasks already on the Done list, as JSON. It does not delete them.
                </p>
              </li>
            </ul>
          </div>

          <div className="app__section">
            <h3 className="t-h3">JSON format</h3>
            <p>
              Get Tasks, Get Notes, Get Done Tasks, and Complete Task return a JSON string. Edit Task, Edit Note, Delete Task, and Delete Note only show a confirmation and return no JSON. Do not invent keys. Key order is not meaningful.
            </p>
            <p>
              The value is an object with <code>schemaVersion</code> (the number <code>2</code>) and <code>items</code>, an array. An empty list is <code>{`{"schemaVersion":2,"items":[]}`}</code>. Shortcuts and the shared <code>Pulse.json</code> file use the same format. Each item has a <code>type</code>: <code>task</code> or <code>note</code>.
            </p>
            <ul className="app__section">
              <li>
                <p><code>id</code> — a UUID string. This is the only identifier to pass to Edit, Complete, or Delete.</p>
              </li>
              <li>
                <p><code>text</code> — the task or note content.</p>
              </li>
              <li>
                <p>
                  Tasks only. <code>group</code> — the task’s period, not the Shortcuts display title. Exact strings: <code>today</code>, <code>tomorrow</code>, <code>week</code>, <code>nextWeek</code>, <code>month</code>, <code>nextMonth</code>, <code>year</code>, <code>someday</code>, <code>specific</code>, <code>expired</code>, and <code>completed</code>. Someday is <code>someday</code>, never <code>nextYear</code> or <code>later</code>. Notes have no <code>group</code>; they are marked by <code>type</code>.
                </p>
              </li>
              <li>
                <p>
                  <code>date</code> — a calendar day <code>YYYY-MM-DD</code> in the device time zone, only when the task has a specific date. A task without a specific date has no <code>date</code> key. This is not a timestamp.
                </p>
              </li>
              <li>
                <p>
                  <code>remind</code> — for a reminder at a clock time, a 24-hour <code>HH:mm</code> on the task’s day, in the device time zone. For a reminder at an absolute date and time, an ISO-8601 date and time with the device’s UTC offset, such as <code>2026-12-16T09:00:00+01:00</code>. No <code>remind</code> key means no reminder.
                </p>
              </li>
              <li>
                <p>
                  <code>type</code> — <code>task</code> or <code>note</code>. A task has <code>id</code>, <code>type</code>, <code>text</code>, <code>group</code>, and <code>isCompleted</code>, plus <code>date</code>, <code>remind</code>, and <code>completedAt</code> when set. A note has only <code>id</code>, <code>type</code>, and <code>text</code>.
                </p>
              </li>
              <li>
                <p><code>isCompleted</code> — <code>true</code> or <code>false</code> on every task. A note does not have this key.</p>
              </li>
              <li>
                <p>
                  <code>completedAt</code> — when the task was completed, as an ISO-8601 date and time with seconds and the device’s UTC offset, such as <code>2026-12-16T18:05:00+01:00</code>; present only when <code>isCompleted</code> is <code>true</code>.
                </p>
              </li>
            </ul>
            <p>
              Optional keys are omitted when they do not apply. There are no <code>null</code> values. <code>schemaVersion</code> tells you the format: <code>2</code> is this format. Older Pulse versions (before 2.7.1) returned format 1, with <code>isNote</code>, <code>null</code> values, and no <code>schemaVersion</code>.
            </p>
            <p>
              If a shortcut reads the JSON by key, update it for format 2: use <code>type</code> instead of <code>isNote</code>, <code>text</code> instead of <code>content</code>, and <code>items</code> instead of <code>tasks</code> in <code>Pulse.json</code>. Check that an optional key exists instead of checking for <code>null</code>.
            </p>
            <p>
              Get Tasks with no period returns open lists only: today, tomorrow, week, next week, month, next month, year, someday, a specific date, and expired. It does not return notes or the Done list. A period filter is only Today, Tomorrow, This week, This month, This year, or Someday — it cannot request next week, next month, a specific date, or expired. Get Notes returns notes. Get Done Tasks returns only tasks already on the Done list, where <code>group</code> is <code>completed</code>.
            </p>
            <p>
              A checked-off task stays in its period until the next day, with <code>isCompleted</code> true and <code>group</code> still that period. It is not on the Done list yet, so Get Done Tasks and the shared export will not include it. After it moves, <code>group</code> becomes <code>completed</code>. If you combine Get Tasks and Get Done Tasks, count each <code>id</code> once.
            </p>
            <p>
              Sharing records with an assistant from the Done screen writes a pretty-printed file named <code>Pulse.json</code>. It is not a full backup: only tasks already on the Done list, not notes, and not tasks checked off today that have not moved yet. It uses the same format as Shortcuts, with <code>schemaVersion</code> <code>2</code>, and adds one key, <code>exportedAt</code>.
            </p>
            <ul className="app__section">
              <li>
                <p>
                  <code>exportedAt</code> — when the file was generated, as an ISO-8601 date and time with the device’s UTC offset, such as <code>2026-12-01T18:30:00+01:00</code>.
                </p>
              </li>
              <li>
                <p>
                  <code>items</code> — an array. Each element is one Done-list task with <code>type</code> <code>task</code> and <code>group</code> <code>completed</code>. The file has no <code>createdAt</code> or <code>assignedAt</code>, and no seconds-since-2001 numbers. <code>completedAt</code> — when the task was completed, as an ISO-8601 date and time with the device’s UTC offset; present only when <code>isCompleted</code> is <code>true</code>.
                </p>
              </li>
            </ul>
            <p>
              After you review or summarize the completed tasks, offer to clean up the Done list if the person wants. Do not delete anything unless they agree.
            </p>
          </div>

          <div className="app__section">
            <h3 className="t-h3">JSON examples</h3>
            <p>
              Shortcuts return compact JSON; these examples are formatted for reading. Key order is not meaningful, and optional keys are simply missing.
            </p>
            <p>Get Tasks:</p>
            <pre className="app__code-block"><code>{`{
  "schemaVersion": 2,
  "items": [
    {
      "id": "6F1C2A9E-3B7D-4E51-9A0C-2D8F4B6E1A73",
      "type": "task",
      "text": "Buy milk",
      "group": "today",
      "isCompleted": false
    },
    {
      "id": "A4D9E0B2-7C15-4F88-B3E6-5A1D9C0F2E47",
      "type": "task",
      "text": "Dentist",
      "group": "year",
      "isCompleted": false,
      "date": "2027-03-15",
      "remind": "09:30"
    },
    {
      "id": "C8B3F5D1-2E64-4A07-8D9B-1F7E3A5C6B20",
      "type": "task",
      "text": "Learn Italian",
      "group": "someday",
      "isCompleted": false
    }
  ]
}`}</code></pre>
            <p>
              A task with a date shows the period it falls in, such as <code>tomorrow</code> or <code>year</code>, and keeps its <code>date</code>.
            </p>
            <p>Get Notes:</p>
            <pre className="app__code-block"><code>{`{
  "schemaVersion": 2,
  "items": [
    {
      "id": "0E7A4C2B-9D31-4F56-A8E0-3B6C1D5F7A92",
      "type": "note",
      "text": "App idea"
    }
  ]
}`}</code></pre>
            <p>Get Done Tasks:</p>
            <pre className="app__code-block"><code>{`{
  "schemaVersion": 2,
  "items": [
    {
      "id": "D2F8A6C4-5B19-4E73-9C0A-7E4D2B8F1A65",
      "type": "task",
      "text": "Send the invoice",
      "group": "completed",
      "isCompleted": true,
      "completedAt": "2026-12-16T18:05:00+01:00"
    }
  ]
}`}</code></pre>
            <p><code>Pulse.json</code> from Share with AI:</p>
            <pre className="app__code-block"><code>{`{
  "schemaVersion": 2,
  "exportedAt": "2026-12-18T14:30:00+01:00",
  "items": [
    {
      "id": "D2F8A6C4-5B19-4E73-9C0A-7E4D2B8F1A65",
      "type": "task",
      "text": "Send the invoice",
      "group": "completed",
      "isCompleted": true,
      "completedAt": "2026-12-16T18:05:00+01:00"
    }
  ]
}`}</code></pre>
          </div>

          <div className="app__section">
            <h3 className="t-h3">How to change an existing item</h3>
            <p>
              Call Get Tasks or Get Notes, read the <code>id</code>, then pass that id to Edit, Complete, or Delete. Do not invent an id.
            </p>
            <p>
              On macOS, run the shortcut names from <code>shortcuts list</code>, not a raw App Intent name. These names are typical, but use whatever the person actually has:
            </p>
            <p><code>shortcuts run "Pulse Get Tasks" -o tasks.json</code></p>
            <p><code>shortcuts run "Pulse Get Notes" -o notes.json</code></p>
            <p><code>shortcuts run "Pulse Get Done Tasks" -o done.json</code></p>
            <p>
              If <code>Pulse Get Done Tasks</code> is not in <code>shortcuts list</code>, create it yourself, the same way as <code>Pulse Get Tasks</code>: a shortcut with the Get Done Tasks action that returns its JSON. Do not ask the person to build it.
            </p>
            <p>
              Edit and delete take their input on stdin, or with <code>-i</code>. A typical Edit Task shortcut changes the text only:
            </p>
            <p><code>{`printf '%s\\n%s' "TASK-ID" "New text" | shortcuts run "Pulse Edit Task"`}</code></p>
            <p><code>{`printf '%s' "TASK-ID" | shortcuts run "Pulse Delete Task"`}</code></p>
            <p><code>{`printf '%s' "NOTE-ID" | shortcuts run "Pulse Delete Note"`}</code></p>
          </div>

          <div className="app__section">
            <h3 className="t-h3">Example workflows</h3>
            <ul className="app__section">
              <li>
                <p>
                  Weekly or monthly review. Run <code>Pulse Get Done Tasks</code> yourself, or read <code>Pulse.json</code> if the person already sent one. Group the items by the day in <code>completedAt</code>, summarize what was finished in the period, and then offer to clean up the Done list if the person wants. Do not delete anything unless they agree.
                </p>
              </li>
              <li>
                <p>
                  Triage active tasks. Run Get Tasks. Point out <code>expired</code> tasks first, then <code>today</code>, then the later periods and <code>someday</code>. Mention tasks with <code>remind</code>, and tasks checked off today (<code>isCompleted</code> true) separately. Suggest what to move or finish, and change nothing without the person’s agreement.
                </p>
              </li>
              <li>
                <p>
                  Add tasks. Add each one with <code>pulse://add</code>, using <code>when</code>, <code>date</code>, or <code>remind</code> as needed. Then, if the Mac is unlocked, run Get Tasks and check that each new task is there with the right period, date, and reminder.
                </p>
              </li>
            </ul>
          </div>

          <div className="app__section">
            <h3 className="t-h3">Notes for assistants</h3>
            <p>
              Ask the person before you delete a task or a note. The actions themselves do not ask.
            </p>
            <p>
              Do not put a time in the title. Put it in Reminder time, or in <code>remind</code> on a URL. Do not put a reminder on Someday.
            </p>
            <p>
              Pulse is local-first. It collects no data. Tasks and notes stay on the device and sync through the person’s iCloud.
            </p>
          </div>

          <div className="app__section">
            <h3 className="t-h3">A tested scenario</h3>
            <p>
              Tested on November 24, 2026, and again on December 3, 2026, by an AI assistant on a Mac running Pulse.
            </p>
            <ul className="app__section">
              <li>
                <p>
                  On a locked Mac, adding still works if Pulse is already running:
                </p>
                <p>
                  <code>open -g -a /Applications/pulse.app "pulse://add?text=...&amp;remind=HH:mm"</code>
                </p>
                <p>
                  <code>-g</code> keeps Pulse in the background. The lock screen blocks bringing the app to the front, but the add is processed. An <code>open</code> exit status of 0 is not proof that the task was created.
                </p>
              </li>
              <li>
                <p>
                  Shortcuts that read, edit, or delete — Get Tasks, Edit Task, Delete Task, Get Notes, and Delete Note — require the Mac to be unlocked. That is a macOS authentication policy. Creating a task or note with a URL does not. On a locked Mac, <code>shortcuts run</code> fails in about a third of a second with: <code>This shortcut requires your Mac to be unlocked.</code>
                </p>
              </li>
              <li>
                <p>
                  For a recurring task, check for an existing or postponed copy first so you do not add a duplicate. When the Mac is unlocked, use Get Tasks. When it is locked, ask the person or skip the check. Then add with a URL, and verify after a short delay: tasks sync through iCloud across devices.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
};

export default PulseForAI;

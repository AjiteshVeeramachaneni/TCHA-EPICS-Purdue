import * as React from 'react';
import './EpicsDemo.css';

const choices = [
  { key: 'sad', face: '🙁', label: 'Not really' },
  { key: 'neutral', face: '😐', label: 'It was okay' },
  { key: 'happy', face: '😄', label: 'Yes!' },
] as const;

export default function EpicsDemo() {
  const [screen, setScreen] = React.useState<'login' | 'dashboard' | 'feedback' | 'thanks' | null>(null);
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [counts, setCounts] = React.useState({ sad: 0, neutral: 0, happy: 0 });
  const [enabled, setEnabled] = React.useState(true);
  const dialog = React.useRef<HTMLDialogElement>(null);
  const opener = React.useRef<HTMLElement | null>(null);
  const headingId = React.useId();

  React.useEffect(() => {
    if (screen && dialog.current && !dialog.current.open) dialog.current.showModal();
    if (!screen && dialog.current?.open) {
      dialog.current.close();
      opener.current?.focus();
    }
  }, [screen]);

  function close() {
    setScreen(null);
    setPassword('');
    setUsername('');
    setError('');
    setShowPassword(false);
  }

  return (
    <div className="epics-demo">
      <div className="epics-demo-toolbar" aria-label="EPICS demonstration controls">
        <button type="button" className="epics-demo-secondary" onClick={e => { opener.current = e.currentTarget; setScreen('login'); }}>⚙ Staff login</button>
        {enabled && <button type="button" className="epics-demo-primary" onClick={e => { opener.current = e.currentTarget; setScreen('feedback'); }}>Finish activity</button>}
      </div>
      <dialog ref={dialog} className="epics-demo-dialog" aria-labelledby={headingId} onCancel={e => { e.preventDefault(); close(); }}>
        <button type="button" className="epics-demo-close" aria-label="Close" onClick={close}>×</button>
        {screen === 'login' && <>
          <div className="epics-demo-kicker">TIPPECANOE BATTLEFIELD · STAFF</div>
          <h2 id={headingId}>Administrator login</h2>
          <p>Sign in to manage the visitor experience.</p>
          <form onSubmit={e => {
            e.preventDefault();
            if (username === 'admin' && password === 'Demo123') { setError(''); setPassword(''); setScreen('dashboard'); }
            else setError('Incorrect demo username or password.');
          }}>
            <label>Username<input autoComplete="off" value={username} onChange={e => setUsername(e.target.value)} required /></label>
            <label>Password<input type={showPassword ? 'text' : 'password'} autoComplete="off" value={password} onChange={e => setPassword(e.target.value)} required /></label>
            <label className="epics-demo-check"><input type="checkbox" checked={showPassword} onChange={e => setShowPassword(e.target.checked)} /> Show password</label>
            {error && <p role="alert" className="epics-demo-error">{error}</p>}
            <button className="epics-demo-primary epics-demo-full" type="submit">Log in</button>
          </form>
          <p className="epics-demo-note">Prototype only · Use admin / Demo123. Do not enter real credentials.</p>
          <button className="epics-demo-link" type="button" onClick={close}>Return to visitor experience</button>
        </>}
        {screen === 'dashboard' && <>
          <div className="epics-demo-kicker">STAFF · DEMONSTRATION ONLY</div>
          <h2 id={headingId}>Administrator dashboard</h2>
          <p>Visitor feedback from this demo session.</p>
          <div className="epics-demo-stats">{choices.map(c => <div key={c.key}><span>{c.face}</span><strong>{counts[c.key]}</strong><small>{c.label}</small></div>)}</div>
          <label className="epics-demo-check"><input type="checkbox" checked={enabled} onChange={e => setEnabled(e.target.checked)} /> Enable visitor feedback</label>
          <p className="epics-demo-note">Counts and settings reset when the page reloads. This is not connected to the Python portal or a database.</p>
          <button type="button" className="epics-demo-primary epics-demo-full" onClick={close}>Log out</button>
        </>}
        {screen === 'feedback' && <>
          <div className="epics-demo-kicker">TELL US WHAT YOU THINK</div>
          <h2 id={headingId} className="epics-demo-center">Did you have fun?</h2>
          <p className="epics-demo-center">Tap a face to tell us!</p>
          <div className="epics-demo-faces">{choices.map(c => <button type="button" className={'epics-demo-face epics-demo-' + c.key} key={c.key} onClick={() => { setCounts(old => ({ ...old, [c.key]: old[c.key] + 1 })); setScreen('thanks'); }}><span aria-hidden="true">{c.face}</span><strong>{c.label}</strong></button>)}</div>
          <button className="epics-demo-link epics-demo-full" type="button" onClick={close}>Skip</button>
        </>}
        {screen === 'thanks' && <div className="epics-demo-center"><div className="epics-demo-big" aria-hidden="true">⭐</div><h2 id={headingId}>Thank you!</h2><p>Thanks for telling us what you think.</p><button type="button" className="epics-demo-primary epics-demo-full" onClick={close}>Done</button></div>}
      </dialog>
    </div>
  );
}

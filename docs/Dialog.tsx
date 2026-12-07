import { useState } from 'react';

function SettingsForm({ onClose }: { onClose: () => void }) {
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <label htmlFor="display-name">Display name</label>
      <input id="display-name" data-testid="display-name" defaultValue="Ada" />
      <div className="row">
        <button type="submit" className="btn" data-testid="save">
          Save
        </button>
        <button type="button" className="btn btn-secondary" data-testid="cancel" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export function Dialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn" data-testid="trigger" onClick={() => setOpen(true)}>
        Open profile settings
      </button>
      {open && (
        <div className="backdrop">
          <div role="dialog" className="dialog" data-testid="dialog">
            <div className="dialog-title-text">Profile settings</div>
            <p>Change how your name appears to others.</p>
            <SettingsForm onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

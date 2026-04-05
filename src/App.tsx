import { useMemoViewModel } from "./viewmodels/useMemoViewModel";
import "./styles/glass.css";

function App() {
  const { memos, activeMemo, addMemo, updateActiveMemo, selectMemo, deleteMemo } =
    useMemoViewModel();

  return (
    <div className="app-container">
      {/* Sidebar: Memo List */}
      <aside className="glass-panel sidebar fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Memos</h2>
          <button className="button-icon" onClick={() => addMemo("New Memo")}>
            <span style={{ fontSize: '1.5rem' }}>+</span>
          </button>
        </div>
        
        <div style={{ overflowY: 'auto' }}>
          {memos.length === 0 && (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '40px' }}>
              No memos yet. Click + to start.
            </p>
          )}
          {memos.map((memo) => (
            <div
              key={memo.id}
              className={`memo-card ${activeMemo?.id === memo.id ? 'active' : ''}`}
              onClick={() => selectMemo(memo)}
              style={{ position: 'relative' }}
            >
              <h3 style={{ fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {memo.content || "Empty Memo"}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {new Date(memo.updatedAt).toLocaleTimeString()}
              </p>
              <button 
                onClick={(e) => { e.stopPropagation(); deleteMemo(memo.id); }}
                style={{ position: 'absolute', right: '10px', top: '10px', background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', opacity: 0.5 }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content: Editor */}
      <main className="glass-panel main-content fade-in" style={{ animationDelay: '0.2s' }}>
        {activeMemo ? (
          <textarea
            className="editor-textarea"
            value={activeMemo.content}
            onChange={(e) => updateActiveMemo(e.target.value)}
            placeholder="Start typing your thoughts..."
            autoFocus
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px', opacity: 0.2 }}>📓</div>
            <p>Select a memo from the sidebar to view or edit.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

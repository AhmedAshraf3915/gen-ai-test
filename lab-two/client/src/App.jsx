import { useEffect, useMemo, useRef, useState } from 'react';

const API_BASE = '';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
}

function formatTime(value) {
  if (!value) return '';

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value));
}

function App() {
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const messagesEndRef = useRef(null);

  const activeMessages = useMemo(
    () => activeConversation?.messages || [],
    [activeConversation]
  );

  async function loadConversations(nextActiveId) {
    const data = await request('/api/conversations');
    setConversations(data.conversations || []);

    if (nextActiveId) {
      const nextConversation = data.conversations?.find((item) => item._id === nextActiveId);
      if (nextConversation) {
        setSelectedId(nextConversation._id);
      }
    }
  }

  async function loadConversation(id) {
    setBusy(true);
    setStatus('Loading conversation...');

    try {
      const data = await request(`/api/conversations/${id}`);
      setActiveConversation(data.conversation);
      setSelectedId(data.conversation._id);
      setStatus('');
      await loadConversations(data.conversation._id);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function createConversation() {
    const data = await request('/api/conversations', {
      method: 'POST',
      body: JSON.stringify({ title: 'New chat' })
    });

    await loadConversations(data.conversation._id);
    await loadConversation(data.conversation._id);
  }

  async function handleDeleteConversation() {
    if (!selectedId) return;

    setBusy(true);
    setStatus('Deleting conversation...');

    try {
      await request(`/api/conversations/${selectedId}`, { method: 'DELETE' });
      setActiveConversation(null);
      setSelectedId(null);
      setStatus('Conversation deleted.');
      await loadConversations();
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleSend(event) {
    event.preventDefault();
    const message = draft.trim();

    if (!message || busy) {
      return;
    }

    setBusy(true);
    setStatus('Thinking...');

    try {
      let conversationId = selectedId;

      if (!conversationId) {
        const created = await request('/api/conversations', {
          method: 'POST',
          body: JSON.stringify({ title: 'New chat' })
        });
        conversationId = created.conversation._id;
        setSelectedId(conversationId);
      }

      const data = await request(`/api/conversations/${conversationId}/messages`, {
        method: 'POST',
        body: JSON.stringify({ message })
      });

      setActiveConversation(data.conversation);
      setSelectedId(data.conversation._id);
      setDraft('');
      setStatus('');
      await loadConversations(data.conversation._id);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    loadConversations().catch((error) => setStatus(error.message));
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeMessages.length]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-row">
          <div>
            <p className="eyebrow">MERN Stack</p>
            <h1>Chat Clone</h1>
          </div>
          <button className="ghost-button" onClick={createConversation} disabled={busy}>
            New chat
          </button>
        </div>

        <div className="conversation-list">
          {conversations.length === 0 ? (
            <div className="conversation-item empty-state">No history yet</div>
          ) : (
            conversations.map((conversation) => (
              <button
                key={conversation._id}
                className={`conversation-item ${selectedId === conversation._id ? 'active' : ''}`}
                onClick={() => loadConversation(conversation._id)}
              >
                <div className="conversation-title">{conversation.title}</div>
                <div className="conversation-preview">
                  {conversation.lastMessagePreview || 'No messages yet'}
                </div>
                <div className="conversation-meta">{formatTime(conversation.updatedAt)}</div>
              </button>
            ))
          )}
        </div>

        <div className="sidebar-footer">
          <p>History is stored in MongoDB.</p>
        </div>
      </aside>

      <main className="chat-panel">
        <header className="chat-header">
          <div>
            <p className="eyebrow">Conversation</p>
            <h2>{activeConversation?.title || 'Select a chat'}</h2>
          </div>

          <button className="ghost-button danger" onClick={handleDeleteConversation} disabled={!selectedId || busy}>
            Delete
          </button>
        </header>

        <section className="messages">
          {activeMessages.length === 0 ? (
            <div className="message empty">
              Start a conversation, then keep replying to the same thread to keep the full history.
            </div>
          ) : (
            activeMessages.map((message, index) => (
              <article key={`${message.role}-${index}`} className={`message ${message.role}`}>
                {message.content}
              </article>
            ))
          )}
          <div ref={messagesEndRef} />
        </section>

        <form className="composer" onSubmit={handleSend}>
          <textarea
            rows="1"
            value={draft}
            placeholder="Send a message..."
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                handleSend(event);
              }
            }}
          />
          <button type="submit" className="send-button" disabled={busy || !draft.trim()}>
            Send
          </button>
        </form>

        <p className="status-text">{status}</p>
      </main>
    </div>
  );
}

export default App;
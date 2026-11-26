/* ============================================================
   ROAMEASE GEMINI TOURISM CHATBOT
============================================================ */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const toggle = $('reChatToggle');
  const panel = $('reChatPanel');
  const close = $('reChatClose');
  const form = $('reChatForm');
  const input = $('reChatInput');
  const messagesBox = $('reChatMessages');
  const send = $('reChatSend');
  if (!toggle || !panel || !form) return;

  const history = [];
  const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:3000' : '';

  function addMessage(text, role) {
    const bubble = document.createElement('div');
    bubble.className = `re-chat-bubble ${role}`;
    bubble.textContent = text;
    messagesBox.appendChild(bubble);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return bubble;
  }

  function openChat() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    input.focus();
  }
  function closeChat() {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => panel.hidden ? openChat() : closeChat());
  close.addEventListener('click', closeChat);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message || send.disabled) return;

    addMessage(message, 'user');
    history.push({ role: 'user', content: message });
    input.value = '';
    send.disabled = true;
    send.textContent = '...';
    const waiting = addMessage('Thinking...', 'assistant');

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-12) })
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error || 'Chat service is unavailable.');
      waiting.textContent = data.reply;
      history.push({ role: 'model', content: data.reply });
      // Keep the browser conversation bounded to six user/assistant pairs.
      if (history.length > 12) history.splice(0, history.length - 12);
    } catch (error) {
      waiting.textContent = error.message || 'Unable to connect to the AI assistant.';
      waiting.classList.add('error');
      history.pop();
    } finally {
      send.disabled = false;
      send.textContent = 'Send';
      input.focus();
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }
  });
})();

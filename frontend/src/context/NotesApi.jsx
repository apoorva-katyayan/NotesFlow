// src/context/NotesApi.jsx
const BACKEND_URL = "http://localhost:5000/api";

const parseJsonSafe = async (res) => {
  try {
    return await res.json();
  } catch {
    return null;
  }
};

export const getNotes = async (token) => {
  const res = await fetch(`${BACKEND_URL}/notes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const body = await parseJsonSafe(res);
  if (!res.ok) {
    const error = new Error(body?.error || 'Failed to fetch notes');
    error.status = res.status;
    throw error;
  }
  return Array.isArray(body) ? body : [];
};

export const createNote = async (token, note) => {
  const res = await fetch(`${BACKEND_URL}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(note),
  });
  const body = await parseJsonSafe(res);
  if (!res.ok) {
    const error = new Error(body?.error || 'Failed to create note');
    error.status = res.status;
    throw error;
  }
  return body;
};

export const updateNote = async (token, id, note) => {
  const res = await fetch(`${BACKEND_URL}/notes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(note),
  });
  const body = await parseJsonSafe(res);
  if (!res.ok) {
    const error = new Error(body?.error || 'Failed to update note');
    error.status = res.status;
    throw error;
  }
  return body;
};

export const deleteNote = async (token, id) => {
  const res = await fetch(`${BACKEND_URL}/notes/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const body = await parseJsonSafe(res);
    const error = new Error(body?.error || 'Failed to delete note');
    error.status = res.status;
    throw error;
  }
};

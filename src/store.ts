import { STORAGE_KEY, type Candidate, type HistoryEvent, type Stage } from './types'

export function loadCandidates(): Candidate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Candidate[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveCandidates(candidates: Candidate[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates))
}

export function createHistoryEvent(
  type: HistoryEvent['type'],
  text: string,
): HistoryEvent {
  return {
    id: crypto.randomUUID(),
    type,
    text,
    timestamp: Date.now(),
  }
}

export function addCandidate(
  list: Candidate[],
  data: { name: string; email: string; role: string },
): Candidate[] {
  const now = Date.now()
  const candidate: Candidate = {
    id: crypto.randomUUID(),
    ...data,
    stage: 'Applied',
    notes: [],
    history: [createHistoryEvent('created', 'Candidate added to pipeline')],
    createdAt: now,
    updatedAt: now,
  }
  return [candidate, ...list]
}

export function addCandidates(
  list: Candidate[],
  rows: { name: string; email: string; role: string }[],
): Candidate[] {
  const now = Date.now()
  const created: Candidate[] = rows.map((row) => ({
    id: crypto.randomUUID(),
    ...row,
    stage: 'Applied',
    notes: [],
    history: [
      createHistoryEvent(
        'created',
        'Candidate added to pipeline (bulk import)',
      ),
    ],
    createdAt: now,
    updatedAt: now,
  }))
  return [...created, ...list]
}

export function updateCandidate(
  list: Candidate[],
  id: string,
  data: { name: string; email: string; role: string },
): Candidate[] {
  return list.map((c) =>
    c.id === id
      ? {
          ...c,
          ...data,
          updatedAt: Date.now(),
          history: [
            ...c.history,
            createHistoryEvent('updated', 'Candidate details updated'),
          ],
        }
      : c,
  )
}

export function deleteCandidate(list: Candidate[], id: string): Candidate[] {
  return list.filter((c) => c.id !== id)
}

export function moveCandidate(
  list: Candidate[],
  id: string,
  to: Stage,
): Candidate[] {
  return list.map((c) => {
    if (c.id !== id || c.stage === to) return c
    return {
      ...c,
      stage: to,
      updatedAt: Date.now(),
      history: [
        ...c.history,
        createHistoryEvent('moved', `Stage changed from ${c.stage} to ${to}`),
      ],
    }
  })
}

export function addNote(
  list: Candidate[],
  id: string,
  text: string,
): Candidate[] {
  return list.map((c) =>
    c.id === id
      ? {
          ...c,
          notes: [...c.notes, text],
          updatedAt: Date.now(),
          history: [...c.history, createHistoryEvent('note', 'Note added')],
        }
      : c,
  )
}

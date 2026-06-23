import { supabase } from '../lib/supabase'

const requireClient = () => {
  if (!supabase) throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY first.')
  return supabase
}

export const coachApi = {
  async profile() {
    const client = requireClient(); const { data: { user } } = await client.auth.getUser()
    if (!user) return null
    const { data, error } = await client.from('profiles').select('*').eq('id', user.id).single()
    if (error) throw error
    return data
  },
  async list(table, query = (builder) => builder) {
    const { data, error } = await query(requireClient().from(table).select('*'))
    if (error) throw error
    return data
  },
  async create(table, record) {
    const { data, error } = await requireClient().from(table).insert(record).select().single()
    if (error) throw error
    return data
  },
  async update(table, id, patch) {
    const { data, error } = await requireClient().from(table).update(patch).eq('id', id).select().single()
    if (error) throw error
    return data
  },
  async recordRoutineLog(routineId, status, occurredOn = new Date().toISOString().slice(0, 10)) {
    const client = requireClient(); const { data: { user } } = await client.auth.getUser()
    if (!user) throw new Error('Please sign in first.')
    const { data, error } = await client.from('routine_logs').upsert({ user_id: user.id, routine_id: routineId, occurred_on: occurredOn, status, completed_at: status === 'completed' ? new Date().toISOString() : null }, { onConflict: 'routine_id,occurred_on' }).select().single()
    if (error) throw error
    return data
  },
  async saveJournal(entry) {
    const client = requireClient(); const { data: { user } } = await client.auth.getUser()
    if (!user) throw new Error('Please sign in first.')
    const { data, error } = await client.from('journals').upsert({ ...entry, user_id: user.id, entry_date: entry.entry_date || new Date().toISOString().slice(0, 10) }, { onConflict: 'user_id,entry_date' }).select().single()
    if (error) throw error
    return data
  },
}

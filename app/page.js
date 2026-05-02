import { supabase } from '../lib/supabase'

export default async function Home() {
  const { data, error } = await supabase.from('test').select('*')

  return (
    <div>
      <h1>Supabase Connected</h1>
      <pre>{JSON.stringify({ data, error }, null, 2)}</pre>
    </div>
  )
}

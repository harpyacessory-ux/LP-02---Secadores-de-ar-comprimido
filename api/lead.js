// Recebe o formulário provisório e repassa ao destino definido em LEAD_WEBHOOK_URL (CRM, Make, n8n, Zapier...).
// Sem a variável, responde 503: a página avisa o visitante em vez de fingir que enviou.
const FIELDS = [
  'nome',
  'empresa',
  'email',
  'telefone',
  'cidade',
  'interesse',
  'mensagem',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
  'pagina',
]
const REQUIRED = ['nome', 'empresa', 'email', 'telefone', 'cidade']

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' })
  let body
  try {
    body = req.body
  } catch {
    return res.status(400).json({ error: 'json' })
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'json' })
  if (body.site) return res.status(200).json({ ok: true }) // honeypot

  const lead = {}
  for (const f of FIELDS)
    lead[f] = String(body[f] ?? '')
      .trim()
      .slice(0, 2000)
  const missing = REQUIRED.filter((f) => !lead[f])
  if (missing.length || !/^\S+@\S+\.\S+$/.test(lead.email))
    return res.status(400).json({ error: 'fields', missing })

  const url = process.env.LEAD_WEBHOOK_URL
  if (!url) return res.status(503).json({ error: 'not_configured' })
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...lead,
        origem: 'LP 02 Secadores de ar comprimido',
        recebido_em: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!r.ok) throw new Error('webhook ' + r.status)
    return res.status(200).json({ ok: true })
  } catch (e) {
    console.error('Falha ao entregar lead:', e.message)
    return res.status(502).json({ error: 'delivery' })
  }
}

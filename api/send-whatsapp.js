/**
 * Vercel Serverless Function — Send Admission Enquiry via Meta WhatsApp Cloud API
 *
 * Reads credentials from environment variables so the token is never exposed
 * to the browser.
 */

const sanitizeParam = (val, fallback = 'N/A') => {
  const cleaned = String(val ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/ {5,}/g, '    ')
    .trim()
  return cleaned || fallback
}

export async function sendWhatsAppEnquiry({ name, phone, program, message }, env = process.env) {
  const phoneNumberId = env.WHATSAPP_PHONE_NUMBER_ID
  const accessToken = env.WHATSAPP_ACCESS_TOKEN
  const receiver = env.WHATSAPP_RECEIVER || '919914300819'
  const templateName = env.WHATSAPP_TEMPLATE_NAME || 'admission_reminder_'
  const templateLang = env.WHATSAPP_TEMPLATE_LANG || 'en_GB'

  if (!phoneNumberId || !accessToken) {
    throw new Error('Missing WHATSAPP_PHONE_NUMBER_ID or WHATSAPP_ACCESS_TOKEN')
  }

  const payload = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: receiver,
    type: 'template',
    template: {
      name: templateName,
      language: {
        policy: 'deterministic',
        code: templateLang,
      },
      components: [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: sanitizeParam(name) },
            { type: 'text', text: sanitizeParam(phone) },
            { type: 'text', text: sanitizeParam(program, 'Playgroup') },
            { type: 'text', text: sanitizeParam(message, 'No additional message') },
          ],
        },
      ],
    },
  }

  const res = await fetch(`https://crmapi.karvatech.com/api/meta/v19.0/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const errMsg = data?.error?.message || `Meta API error (${res.status})`
    const err = new Error(errMsg)
    err.status = res.status
    err.details = data
    throw err
  }

  return data
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  try {
    const { name, phone, program, message } = req.body || {}
    if (!name || !phone) {
      return res.status(400).json({ ok: false, error: 'Name and phone are required' })
    }

    const data = await sendWhatsAppEnquiry({ name, phone, program, message })
    return res.status(200).json({ ok: true, data })
  } catch (err) {
    console.error('WhatsApp API error:', err.details || err.message)
    return res.status(err.status || 500).json({
      ok: false,
      error: err.message,
      details: err.details || null,
    })
  }
}

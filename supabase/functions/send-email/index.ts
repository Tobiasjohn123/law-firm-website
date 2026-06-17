import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';

// ─── EMAILJS CREDENTIALS ───
const EMAILJS_PUBLIC_KEY = 'WZiVszXTbIxvSfp2t';
const EMAILJS_SERVICE_ID = 'service_bbnumic';
const EMAILJS_TEMPLATE_CLIENT = 'template_sf06fgp';   // Client Auto-Reply
const EMAILJS_TEMPLATE_FIRM = 'template_ma63skq';     // Firm Notification

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const payload = await req.json();
    const record = payload.record;

    const fullName = `${record.first_name || ''} ${record.last_name || ''}`.trim() || 'Client';
    const email = record.email;
    const phone = record.phone || 'Not provided';
    const practiceArea = record.practice_area || 'Not specified';
    const budget = record.budget_preference || 'Not specified';
    const id = record.id || 'N/A';
    const message = record.message || 'No message provided';

    // ─── SEND TO CLIENT (Auto-Reply) ───
    const clientResult = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_CLIENT,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: {
          email: email,
          client_name: fullName,
          client_phone: phone,
          practice_area: practiceArea,
          budget: budget,
          reference: `#${String(id).padStart(3, '0')}`,
          client_message: message,
          reply_to: email,
        },
      }),
    });

    if (!clientResult.ok) {
      console.error('EmailJS client error:', await clientResult.text());
    }

    // ─── SEND TO FIRM (Notification) ───
    const firmResult = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_FIRM,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: {
          client_name: fullName,
          client_email: email,
          client_phone: phone,
          reference: `#${String(id).padStart(3, '0')}`,
          practice_area: practiceArea,
          budget: budget,
          client_message: message,
          reply_to: email,
        },
      }),
    });

    if (!firmResult.ok) {
      console.error('EmailJS firm error:', await firmResult.text());
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
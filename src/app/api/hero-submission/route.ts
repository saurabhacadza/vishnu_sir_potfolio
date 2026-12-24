import { NextResponse } from 'next/server';

const SCRIPT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbybbQ6VDZ3Rz6d4GPgO98GGESJgKgQhmhimr2dKCRyfRox0BJR5vsIRAnBHacT5nEYdWQ/exec';

const classes = new Set(['5', '6', '7', '8', '9', '10', '11', '12', 'jee', 'neet']);
const subjects = new Set(['math', 'biology', 'physics', 'chemistry', 'accountancy']);
const responseHeaders = { 'Cache-Control': 'no-store' };

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ success: false, error: 'Send the form as JSON.' }, { status: 415, headers: responseHeaders });
  }

  let payload: unknown;
  try {
    if (Number(request.headers.get('content-length')) > 4096) throw new Error('too large');
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Check the form details and try again.' }, { status: 400, headers: responseHeaders });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return NextResponse.json({ success: false, error: 'Check the form details and try again.' }, { status: 400, headers: responseHeaders });
  }

  const fields = payload as Record<string, unknown>;
  const name = typeof fields.name === 'string' ? fields.name.trim() : '';
  const mobile = typeof fields.mobile === 'string' ? fields.mobile.trim() : '';
  const studentClass = typeof fields.class === 'string' ? fields.class : '';
  const subject = typeof fields.subject === 'string' ? fields.subject : '';
  if (name.length < 2 || name.length > 80 || !/^\d{10}$/.test(mobile) || !classes.has(studentClass) || !subjects.has(subject)) {
    return NextResponse.json({ success: false, error: 'Check the form details and try again.' }, { status: 400, headers: responseHeaders });
  }

  try {
    const response = await fetch(SCRIPT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        mobile,
        class: studentClass,
        subject,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) throw new Error(`Upstream status ${response.status}`);
    const responseText = await response.text();
    let result: { success?: boolean } | null = null;

    try {
      result = JSON.parse(responseText);
    } catch {
      /* The existing endpoint can return plain text. */
    }

    if (result?.success !== true) {
      return NextResponse.json(
        { success: false, error: 'We could not confirm your request. Please contact us by phone or WhatsApp before trying again.' },
        { status: 502, headers: responseHeaders }
      );
    }

    return NextResponse.json({ success: true }, { headers: responseHeaders });
  } catch (error) {
    console.error('Hero submission failed', error);
    return NextResponse.json(
      { success: false, error: 'We could not confirm your request. Please contact us by phone or WhatsApp before trying again.' },
      { status: 502, headers: responseHeaders }
    );
  }
}

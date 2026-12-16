import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getServiceSupabase } from '@/lib/supabaseServer';

const dbPath = path.join(process.cwd(), 'data', 'leads.json');

// GET all leads (ordered by latest first)
export async function GET() {
  try {
    // 1. Try Supabase first
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { data, error } = await supabase
          .from('leads')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data)) {
          const normalised = data.map((l: any) => ({
            id: l.id,
            name: l.name,
            email: l.email,
            phone: l.phone,
            company: l.company || '',
            service: l.service || 'General Inquiry',
            country: l.country || 'India',
            budget: l.budget || '',
            message: l.message || '',
            status: l.status || 'new',
            created_at: l.created_at || l.date || new Date().toISOString(),
            date: l.created_at || l.date || new Date().toISOString()
          }));
          return NextResponse.json({
            success: true,
            leads: normalised,
            count: normalised.length
          });
        }
      }
    } catch (e) {
      console.warn('Supabase leads query fallback:', e);
    }

    // 2. Fallback to local leads.json
    if (fs.existsSync(dbPath)) {
      try {
        const raw = fs.readFileSync(dbPath, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const normalised = parsed.map((l: any) => ({
            ...l,
            created_at: l.created_at || l.date || new Date().toISOString(),
            date: l.created_at || l.date || new Date().toISOString()
          }));
          return NextResponse.json({
            success: true,
            leads: normalised,
            count: normalised.length
          });
        }
      } catch (err) {}
    }

    return NextResponse.json({
      success: true,
      leads: [],
      count: 0
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error?.message || 'Failed to fetch leads' }, { status: 500 });
  }
}

// POST new lead from Contact page form
export async function POST(req: Request) {
  try {
    const body: any = await req.json();
    
    const leadPayload = {
      name: body.name || 'Unknown Visitor',
      email: body.email || 'No Email',
      phone: body.phone || 'No Phone',
      company: body.company || null,
      service: body.service || 'General Inquiry',
      country: body.country || 'India',
      budget: body.budget || null,
      message: body.message || '',
      status: 'new'
    };

    let insertedLead: any = null;
    let savedLocally = false;
    let supabaseError: string | null = 'Supabase not configured';

    // 1. Save to Supabase
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        const { data, error } = await supabase
          .from('leads')
          .insert([leadPayload])
          .select()
          .single();

        if (!error && data) {
          insertedLead = {
            ...data,
            date: data.created_at || new Date().toISOString()
          };
        } else if (error) {
          supabaseError = error.message;
          console.warn('Supabase lead insert warning:', error.message);
        }
      }
    } catch (e) {
      supabaseError = String(e);
      console.warn('Supabase lead insert exception:', e);
    }

    // 2. Mirror to local leads.json safely (ignoring EROFS in serverless)
    try {
      let leads = [];
      if (fs.existsSync(dbPath)) {
        try {
          leads = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
        } catch (e) {}
      }
      const localLead = insertedLead || {
        id: Date.now().toString(),
        ...leadPayload,
        created_at: new Date().toISOString(),
        date: new Date().toISOString()
      };
      leads.unshift(localLead);
      fs.writeFileSync(dbPath, JSON.stringify(leads, null, 2));
      savedLocally = true;
    } catch (fsErr) {
      // Read-only / no filesystem in production (Vercel, Cloudflare) is expected
    }

    // Never tell the visitor it worked if the lead wasn't stored anywhere.
    if (!insertedLead && !savedLocally) {
      console.error('Lead not saved: Supabase insert failed and no local storage available', supabaseError);
      return NextResponse.json(
        { success: false, status: 'error', message: 'Sorry, we could not send your message. Please try again or email us directly.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      status: 'success', 
      lead: insertedLead || leadPayload,
      message: 'Inquiry successfully received and synced to CRM dashboard!' 
    });
  } catch (error: any) {
    console.error('Lead submission error:', error);
    return NextResponse.json({ success: false, status: 'error', message: 'Failed to record lead' }, { status: 500 });
  }
}

// PATCH update lead status
export async function PATCH(req: Request) {
  try {
    const body: any = await req.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Lead ID and status required' }, { status: 400 });
    }

    // 1. Update in Supabase
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        await supabase
          .from('leads')
          .update({ status })
          .eq('id', id);
      }
    } catch (e) {}

    // 2. Update locally if file exists
    try {
      if (fs.existsSync(dbPath)) {
        const raw = fs.readFileSync(dbPath, 'utf8');
        const leads = JSON.parse(raw);
        const updated = leads.map((l: any) => String(l.id) === String(id) ? { ...l, status } : l);
        fs.writeFileSync(dbPath, JSON.stringify(updated, null, 2));
      }
    } catch (e) {}

    return NextResponse.json({ success: true, message: `Lead status updated to ${status}` });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Failed to update status' }, { status: 500 });
  }
}

// DELETE a lead by id
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Lead ID required' }, { status: 400 });
    }

    // 1. Delete from Supabase
    try {
      const supabase = getServiceSupabase();
      if (supabase) {
        await supabase
          .from('leads')
          .delete()
          .eq('id', id);
      }
    } catch (e) {}

    // 2. Delete locally
    try {
      if (fs.existsSync(dbPath)) {
        const raw = fs.readFileSync(dbPath, 'utf8');
        const leads = JSON.parse(raw);
        const filtered = leads.filter((l: any) => String(l.id) !== String(id));
        fs.writeFileSync(dbPath, JSON.stringify(filtered, null, 2));
      }
    } catch (e) {}

    return NextResponse.json({ success: true, message: 'Lead deleted successfully' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Failed to delete lead' }, { status: 500 });
  }
}

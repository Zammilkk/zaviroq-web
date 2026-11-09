import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getServiceSupabase } from '@/lib/supabaseServer';

const dbPath = path.join(process.cwd(), 'data', 'leads.json');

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

        if (!error && data && data.length > 0) {
          return NextResponse.json(data);
        }
      }
    } catch (e) {}

    // 2. Fallback to local leads.json
    if (fs.existsSync(dbPath)) {
      const raw = fs.readFileSync(dbPath, 'utf8');
      return NextResponse.json(JSON.parse(raw));
    }

    return NextResponse.json([]);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body: any = await req.json();
    
    const leadPayload = {
      name: body.name || 'Unknown',
      email: body.email || 'No Email',
      phone: body.phone || 'No Phone',
      company: body.company || null,
      service: body.service || 'Unknown',
      country: body.country || 'Unknown',
      budget: body.budget || 'Unknown',
      message: body.message || '',
      status: 'new'
    };

    let insertedLead: any = null;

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
          insertedLead = data;
        }
      }
    } catch (e) {}

    // 2. Try saving to local leads.json safely (ignoring EROFS in serverless)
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
        date: new Date().toISOString()
      };
      leads.unshift(localLead);
      fs.writeFileSync(dbPath, JSON.stringify(leads, null, 2));
    } catch (fsErr) {
      // EROFS ignored in serverless environments
    }

    return NextResponse.json({ 
      status: 'success', 
      lead: insertedLead || leadPayload,
      message: 'Lead successfully captured!' 
    });
  } catch (error) {
    console.error('Lead submission error:', error);
    return NextResponse.json({ status: 'error', message: 'Failed to record lead' }, { status: 500 });
  }
}

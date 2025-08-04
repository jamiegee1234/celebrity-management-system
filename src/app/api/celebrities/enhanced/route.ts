import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const celebrityId = searchParams.get('celebrityId');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    switch (action) {
      case 'dashboard':
        return await getDashboardData();
      case 'celebrity-detail':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getCelebrityDetail(celebrityId);
      case 'relationships':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getCelebrityRelationships(celebrityId);
      case 'media-assets':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getMediaAssets(celebrityId);
      case 'productions':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getProductions(celebrityId);
      case 'news':
        return await getNewsArticles(limit, offset);
      case 'events':
        return await getEntertainmentEvents(limit, offset);
      case 'historical-periods':
        return await getHistoricalPeriods();
      case 'crises':
        return await getCrises(limit, offset);
      case 'financial':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getFinancialData(celebrityId);
      case 'awards':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getAwards(celebrityId);
      case 'business-ventures':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getBusinessVentures(celebrityId);
      case 'career-milestones':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getCareerMilestones(celebrityId);
      case 'deadlines':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getDeadlines(celebrityId);
      case 'ai-personalities':
        if (!celebrityId) {
          return NextResponse.json({ error: 'Celebrity ID required' }, { status: 400 });
        }
        return await getAIPersonalities(celebrityId);
      default:
        return await getAllCelebrities(limit, offset);
    }
  } catch (error) {
    console.error('Enhanced celebrities API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function getDashboardData() {
  try {
    // Get comprehensive dashboard data
    const [
      { data: celebrities, error: celebritiesError },
      { data: stats, error: statsError },
      { data: recentNews, error: newsError },
      { data: upcomingEvents, error: eventsError },
      { data: activeCrises, error: crisesError }
    ] = await Promise.all([
      supabase.from('celebrities').select('*').limit(10),
      supabase.rpc('get_celebrity_stats'),
      supabase.from('news_articles').select('*').order('published_at', { ascending: false }).limit(5),
      supabase.from('entertainment_events').select('*').gte('event_date', new Date().toISOString()).limit(5),
      supabase.from('crises').select('*').eq('status', 'Active').limit(5)
    ]);

    if (celebritiesError || statsError || newsError || eventsError || crisesError) {
      throw new Error('Database query error');
    }

    return NextResponse.json({
      success: true,
      data: {
        celebrities,
        stats,
        recentNews,
        upcomingEvents,
        activeCrises
      }
    });
  } catch (error) {
    console.error('Dashboard data error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
  }
}

async function getCelebrityDetail(celebrityId: string) {
  try {
    const [
      { data: celebrity, error: celebrityError },
      { data: profile, error: profileError },
      { data: projects, error: projectsError },
      { data: relationships, error: relationshipsError },
      { data: mediaAssets, error: mediaError },
      { data: productions, error: productionsError },
      { data: awards, error: awardsError },
      { data: businessVentures, error: venturesError },
      { data: careerMilestones, error: milestonesError },
      { data: financialData, error: financialError },
      { data: crises, error: crisesError },
      { data: deadlines, error: deadlinesError },
      { data: aiPersonality, error: aiError }
    ] = await Promise.all([
      supabase.from('celebrities').select('*').eq('id', celebrityId).single(),
      supabase.from('celebrity_profiles').select('*').eq('celebrity_id', celebrityId).single(),
      supabase.from('celebrity_projects').select('*, projects(*)').eq('celebrity_id', celebrityId),
      supabase.from('celebrity_relationships').select('*, celebrities!celebrity_relationships_celebrity_id_2_fkey(*)').eq('celebrity_id_1', celebrityId),
      supabase.from('media_assets').select('*').eq('celebrity_id', celebrityId),
      supabase.from('productions').select('*, celebrity_projects!inner(*)').eq('celebrity_projects.celebrity_id', celebrityId),
      supabase.from('awards').select('*').eq('celebrity_id', celebrityId),
      supabase.from('business_ventures').select('*').eq('celebrity_id', celebrityId),
      supabase.from('career_milestones').select('*').eq('celebrity_id', celebrityId),
      supabase.from('financial_transactions').select('*').eq('celebrity_id', celebrityId),
      supabase.from('crises').select('*').eq('celebrity_id', celebrityId),
      supabase.from('deadlines').select('*').eq('celebrity_id', celebrityId),
      supabase.from('ai_personalities').select('*').eq('celebrity_id', celebrityId).single()
    ]);

    if (celebrityError) {
      throw new Error('Failed to fetch celebrity data');
    }

    return NextResponse.json({
      success: true,
      data: {
        celebrity,
        profile,
        projects,
        relationships,
        mediaAssets,
        productions,
        awards,
        businessVentures,
        careerMilestones,
        financialData,
        crises,
        deadlines,
        aiPersonality
      }
    });
  } catch (error) {
    console.error('Celebrity detail error:', error);
    return NextResponse.json({ error: 'Failed to fetch celebrity detail' }, { status: 500 });
  }
}

async function getCelebrityRelationships(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('celebrity_relationships')
      .select(`
        *,
        celebrities!celebrity_relationships_celebrity_id_1_fkey(*),
        celebrities!celebrity_relationships_celebrity_id_2_fkey(*)
      `)
      .or(`celebrity_id_1.eq.${celebrityId},celebrity_id_2.eq.${celebrityId}`);

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Relationships error:', error);
    return NextResponse.json({ error: 'Failed to fetch relationships' }, { status: 500 });
  }
}

async function getMediaAssets(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('media_assets')
      .select('*')
      .eq('celebrity_id', celebrityId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Media assets error:', error);
    return NextResponse.json({ error: 'Failed to fetch media assets' }, { status: 500 });
  }
}

async function getProductions(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('productions')
      .select(`
        *,
        celebrity_projects!inner(*)
      `)
      .eq('celebrity_projects.celebrity_id', celebrityId);

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Productions error:', error);
    return NextResponse.json({ error: 'Failed to fetch productions' }, { status: 500 });
  }
}

async function getNewsArticles(limit: number, offset: number) {
  try {
    const { data, error } = await supabase
      .from('news_articles')
      .select('*')
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('News articles error:', error);
    return NextResponse.json({ error: 'Failed to fetch news articles' }, { status: 500 });
  }
}

async function getEntertainmentEvents(limit: number, offset: number) {
  try {
    const { data, error } = await supabase
      .from('entertainment_events')
      .select('*')
      .order('event_date', { ascending: true })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Entertainment events error:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}

async function getHistoricalPeriods() {
  try {
    const { data, error } = await supabase
      .from('historical_periods')
      .select('*')
      .order('start_year', { ascending: true });

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Historical periods error:', error);
    return NextResponse.json({ error: 'Failed to fetch historical periods' }, { status: 500 });
  }
}

async function getCrises(limit: number, offset: number) {
  try {
    const { data, error } = await supabase
      .from('crises')
      .select('*, celebrities(*)')
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Crises error:', error);
    return NextResponse.json({ error: 'Failed to fetch crises' }, { status: 500 });
  }
}

async function getFinancialData(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('financial_transactions')
      .select('*')
      .eq('celebrity_id', celebrityId)
      .order('transaction_date', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Financial data error:', error);
    return NextResponse.json({ error: 'Failed to fetch financial data' }, { status: 500 });
  }
}

async function getAwards(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('awards')
      .select('*')
      .eq('celebrity_id', celebrityId)
      .order('year', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Awards error:', error);
    return NextResponse.json({ error: 'Failed to fetch awards' }, { status: 500 });
  }
}

async function getBusinessVentures(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('business_ventures')
      .select('*')
      .eq('celebrity_id', celebrityId)
      .order('launched_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Business ventures error:', error);
    return NextResponse.json({ error: 'Failed to fetch business ventures' }, { status: 500 });
  }
}

async function getCareerMilestones(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('career_milestones')
      .select('*')
      .eq('celebrity_id', celebrityId)
      .order('achieved_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Career milestones error:', error);
    return NextResponse.json({ error: 'Failed to fetch career milestones' }, { status: 500 });
  }
}

async function getDeadlines(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('deadlines')
      .select('*')
      .eq('celebrity_id', celebrityId)
      .order('due_date', { ascending: true });

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Deadlines error:', error);
    return NextResponse.json({ error: 'Failed to fetch deadlines' }, { status: 500 });
  }
}

async function getAIPersonalities(celebrityId: string) {
  try {
    const { data, error } = await supabase
      .from('ai_personalities')
      .select('*')
      .eq('celebrity_id', celebrityId)
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('AI personalities error:', error);
    return NextResponse.json({ error: 'Failed to fetch AI personality' }, { status: 500 });
  }
}

async function getAllCelebrities(limit: number, offset: number) {
  try {
    const { data, error } = await supabase
      .from('celebrities')
      .select('*')
      .order('name', { ascending: true })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('All celebrities error:', error);
    return NextResponse.json({ error: 'Failed to fetch celebrities' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data } = body;

    switch (action) {
      case 'create-celebrity':
        return await createCelebrity(data);
      case 'update-celebrity':
        return await updateCelebrity(data);
      case 'create-project':
        return await createProject(data);
      case 'create-relationship':
        return await createRelationship(data);
      case 'create-crisis':
        return await createCrisis(data);
      case 'create-news':
        return await createNewsArticle(data);
      case 'create-event':
        return await createEntertainmentEvent(data);
      case 'create-production':
        return await createProduction(data);
      case 'create-media-asset':
        return await createMediaAsset(data);
      case 'update-ai-personality':
        return await updateAIPersonality(data);
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error) {
    console.error('Enhanced celebrities POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function createCelebrity(data: any) {
  try {
    const { data: celebrity, error } = await supabase
      .from('celebrities')
      .insert(data)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: celebrity });
  } catch (error) {
    console.error('Create celebrity error:', error);
    return NextResponse.json({ error: 'Failed to create celebrity' }, { status: 500 });
  }
}

async function updateCelebrity(data: any) {
  try {
    const { id, ...updateData } = data;
    const { data: celebrity, error } = await supabase
      .from('celebrities')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: celebrity });
  } catch (error) {
    console.error('Update celebrity error:', error);
    return NextResponse.json({ error: 'Failed to update celebrity' }, { status: 500 });
  }
}

async function createProject(data: any) {
  try {
    const { data: project, error } = await supabase
      .from('projects')
      .insert(data)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: project });
  } catch (error) {
    console.error('Create project error:', error);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

async function createRelationship(data: any) {
  try {
    const { data: relationship, error } = await supabase
      .from('celebrity_relationships')
      .insert(data)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: relationship });
  } catch (error) {
    console.error('Create relationship error:', error);
    return NextResponse.json({ error: 'Failed to create relationship' }, { status: 500 });
  }
}

async function createCrisis(data: any) {
  try {
    const { data: crisis, error } = await supabase
      .from('crises')
      .insert(data)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: crisis });
  } catch (error) {
    console.error('Create crisis error:', error);
    return NextResponse.json({ error: 'Failed to create crisis' }, { status: 500 });
  }
}

async function createNewsArticle(data: any) {
  try {
    const { data: article, error } = await supabase
      .from('news_articles')
      .insert(data)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: article });
  } catch (error) {
    console.error('Create news article error:', error);
    return NextResponse.json({ error: 'Failed to create news article' }, { status: 500 });
  }
}

async function createEntertainmentEvent(data: any) {
  try {
    const { data: event, error } = await supabase
      .from('entertainment_events')
      .insert(data)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: event });
  } catch (error) {
    console.error('Create entertainment event error:', error);
    return NextResponse.json({ error: 'Failed to create entertainment event' }, { status: 500 });
  }
}

async function createProduction(data: any) {
  try {
    const { data: production, error } = await supabase
      .from('productions')
      .insert(data)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: production });
  } catch (error) {
    console.error('Create production error:', error);
    return NextResponse.json({ error: 'Failed to create production' }, { status: 500 });
  }
}

async function createMediaAsset(data: any) {
  try {
    const { data: asset, error } = await supabase
      .from('media_assets')
      .insert(data)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: asset });
  } catch (error) {
    console.error('Create media asset error:', error);
    return NextResponse.json({ error: 'Failed to create media asset' }, { status: 500 });
  }
}

async function updateAIPersonality(data: any) {
  try {
    const { celebrity_id, ...updateData } = data;
    const { data: personality, error } = await supabase
      .from('ai_personalities')
      .upsert({ celebrity_id, ...updateData })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: personality });
  } catch (error) {
    console.error('Update AI personality error:', error);
    return NextResponse.json({ error: 'Failed to update AI personality' }, { status: 500 });
  }
} 
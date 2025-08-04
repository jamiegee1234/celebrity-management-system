import { NextApiRequest, NextApiResponse } from 'next';
import { createEntertainmentQuestIntegration } from '../../../lib/entertainment/entertainment-integration';
import { PlayerState } from '../../../lib/quest-engine/types';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const entertainmentIntegration = createEntertainmentQuestIntegration();

  try {
    switch (req.method) {
      case 'GET':
        return handleGet(req, res, entertainmentIntegration);
      case 'POST':
        return handlePost(req, res, entertainmentIntegration);
      default:
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Entertainment Quest API Error:', error);
    return res.status(500).json({ 
      success: false, 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

async function handleGet(req: NextApiRequest, res: NextApiResponse, entertainmentIntegration: any) {
  const { era, category, celebrityId } = req.query;

  if (!era) {
    return res.status(400).json({ success: false, error: 'Era parameter required' });
  }

  try {
    // Get entertainment data for quest generation
    const celebrities = await entertainmentIntegration.getCelebritiesForQuest(era as string, category ? [category as string] : []);
    const events = await entertainmentIntegration.getEventsForQuest(era as string, ['concert', 'award-show', 'premiere']);
    const productions = await entertainmentIntegration.getProductionsForQuest(era as string, ['movie', 'album', 'show']);
    const historicalPeriod = await entertainmentIntegration.getHistoricalPeriodForQuest(era as string);

    return res.status(200).json({
      success: true,
      data: {
        celebrities: celebrities.length,
        events: events.length,
        productions: productions.length,
        historicalPeriod: historicalPeriod ? historicalPeriod.name : null,
        era: era,
        category: category || 'all'
      }
    });
  } catch (error) {
    console.error('Error fetching entertainment data:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch entertainment data' });
  }
}

async function handlePost(req: NextApiRequest, res: NextApiResponse, entertainmentIntegration: any) {
  const { action, era, category, playerState, celebrityId, chainLength } = req.body;

  if (!action || !era || !playerState) {
    return res.status(400).json({ 
      success: false, 
      error: 'Missing required parameters: action, era, playerState' 
    });
  }

  try {
    switch (action) {
      case 'generate_quest':
        const quest = await entertainmentIntegration.generateEntertainmentQuest(
          era,
          category || 'entertainment',
          playerState as PlayerState,
          celebrityId
        );
        
        return res.status(200).json({
          success: true,
          data: {
            quest,
            entertainment_data: quest.metadata.entertainment_data
          }
        });

      case 'generate_chain':
        const chainLengthNum = chainLength || 3;
        const chain = await entertainmentIntegration.generateEntertainmentQuestChain(
          era,
          playerState as PlayerState,
          chainLengthNum
        );
        
        return res.status(200).json({
          success: true,
          data: {
            chain,
            chain_length: chainLengthNum
          }
        });

      case 'get_analytics':
        const analytics = await entertainmentIntegration.getEntertainmentAnalytics();
        
        return res.status(200).json({
          success: true,
          data: analytics
        });

      case 'get_network':
        if (!celebrityId) {
          return res.status(400).json({ 
            success: false, 
            error: 'celebrityId required for network data' 
          });
        }
        
        const network = await entertainmentIntegration.getCelebrityNetwork(celebrityId as string);
        
        return res.status(200).json({
          success: true,
          data: network
        });

      default:
        return res.status(400).json({ 
          success: false, 
          error: 'Invalid action. Use: generate_quest, generate_chain, get_analytics, or get_network' 
        });
    }
  } catch (error) {
    console.error('Error processing entertainment quest request:', error);
    return res.status(500).json({ 
      success: false, 
      error: 'Failed to process entertainment quest request',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
} 
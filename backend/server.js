const express = require('express');
const cors = require('cors');
const { TwitterApi } = require('twitter-api-v2');
const Snoowrap = require('snoowrap');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize API clients
const twitterClient = new TwitterApi(process.env.TWITTER_BEARER_TOKEN);

// Fix Reddit client initialization
const redditClient = new Snoowrap({
  userAgent: 'CrowdSense/1.0.0',
  clientId: process.env.REDDIT_CLIENT_ID || '',
  clientSecret: process.env.REDDIT_CLIENT_SECRET || '',
  refreshToken: process.env.REDDIT_REFRESH_TOKEN || ''
});

// Remove async IIFE and move sentiment pipeline to a proper initialization
const { pipeline } = require('@xenova/transformers');
let sentimentPipeline = null;

async function initializePipeline() {
  try {
    sentimentPipeline = await pipeline('sentiment-analysis');
  } catch (error) {
    console.error('Failed to initialize sentiment pipeline:', error);
  }
}

initializePipeline();

async function analyzeSentiment(texts) {
  if (!sentimentPipeline) {
    throw new Error('Sentiment pipeline not initialized');
  }
  return Promise.all(
    texts.map(async (item) => {
      const text = item.text || item.title || item;
      const result = await sentimentPipeline(text);
      return {
        text,
        sentiment: result[0].label,
        score: result[0].score
      };
    })
  );
}

app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Replace the /api/topics/:topic route
app.get('/api/topics/:topic', async (req, res) => {
  const { topic } = req.params;
  try {
    // Fetch Twitter data
    const tweets = await twitterClient.v2.search(topic);
    // Fetch Reddit data
    const redditPosts = await redditClient.searchSubreddits({ query: topic });
    
    const tweetTexts = tweets.data?.map(tweet => ({ text: tweet.text })) || [];
    const redditTexts = redditPosts?.map(post => ({ text: post.title })) || [];
    
    const results = await analyzeSentiment([...tweetTexts, ...redditTexts]);
    res.json(results);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

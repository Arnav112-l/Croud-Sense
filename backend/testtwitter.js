const { TwitterApi } = require('twitter-api-v2');

// Using the Bearer Token you provided
const BEARER_TOKEN = "AAAAAAAAAAAAAAAAAAAAANic4QEAAAAAphoKIiu5ngPHMi0dMpyUGk%2FEc24%3D7k9x7NPAH4WvhHMHC9rU4DTm48het8huU0DQ6teUmZmz9ApmZa";

const client = new TwitterApi(BEARER_TOKEN);

async function fetchTweets(query) {
  try {
    // Test authentication by fetching your account info
    const authTest = await client.v2.me();
    console.log('Authentication successful:');
    console.log(authTest);

    // Fetch recent tweets about the query
    const response = await client.v2.search(query, { 
      max_results: 10, // free tier minimum is 10
      'tweet.fields': 'author_id,created_at,text'
    });

    console.log('Tweets fetched successfully:');
    console.log(response.data);

  } catch (error) {
    if (error.code === 429) {
      console.warn('Rate limit hit! Waiting 1 minute before retrying...');
      await new Promise(resolve => setTimeout(resolve, 60000)); // wait 60s
      return fetchTweets(query); // retry
    } else {
      console.error('Twitter API error:', error);
    }
  }


fetchTweets('dsa');}
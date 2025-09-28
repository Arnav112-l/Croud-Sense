import tweepy

# Your Bearer Token
BEARER_TOKEN = "AAAAAAAAAAAAAAAAAAAAANic4QEAAAAAphoKIiu5ngPHMi0dMpyUGk%2FEc24%3D7k9x7NPAH4WvhHMHC9rU4DTm48het8huU0DQ6teUmZmz9ApmZa"

# Initialize Twitter client
client = tweepy.Client(bearer_token=BEARER_TOKEN)


def test_twitter_api():
    try:
        query = "bitcoin"
        tweets = client.search_recent_tweets(query=query, max_results=10)  # min 10
        if tweets.data:
            print("Tweets fetched successfully:")
            for tweet in tweets.data:
                print(f"- {tweet.text}")
        else:
            print("No tweets found for this query.")
    except Exception as e:
        print("Twitter API error:", e)


if __name__ == "__main__":
    test_twitter_api()

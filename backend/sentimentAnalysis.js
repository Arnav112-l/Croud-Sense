const { pipeline } = require('@xenova/transformers');

class SentimentAnalyzer {
  constructor() {
    this.pipeline = null;
    this.initialize();
  }

  async initialize() {
    this.pipeline = await pipeline('sentiment-analysis');
  }

  async analyzeBatch(texts) {
    if (!this.pipeline) await this.initialize();
    
    const results = await Promise.all(
      texts.map(async (text) => {
        const result = await this.pipeline(text);
        return {
          text,
          sentiment: result[0].label,
          score: result[0].score
        };
      })
    );
    return results;
  }
}

module.exports = new SentimentAnalyzer();

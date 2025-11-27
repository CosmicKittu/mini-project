import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { analyzeSentiment, generateMarketSummary } from "../services/GeminiService";
import { TrendingUp, TrendingDown, Minus, ExternalLink, Loader2 } from 'lucide-react';

const News = () => {
  const [analyzedNews, setAnalyzedNews] = useState([]);
  const [marketSummary, setMarketSummary] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const fetchNews = async () => {
    const finnhubKey = import.meta.env.VITE_FINNHUB_API_KEY;
    let newsData = [];

    try {
      if (finnhubKey) {
        const res = await fetch(`https://finnhub.io/api/v1/news?category=crypto&token=${finnhubKey}`);
        if (res.ok) {
          newsData = await res.json();
        }
      }

      // Fallback to CryptoCompare if Finnhub fails or no key (User requirement was Finnhub, but we need a fallback for now)
      if (newsData.length === 0) {
        console.warn("Finnhub key missing or failed. Falling back to CryptoCompare.");
        const res = await fetch("https://min-api.cryptocompare.com/data/v2/news/?lang=EN");
        if (res.ok) {
          const data = await res.json();
          newsData = data.Data.map(item => ({
            id: item.id,
            headline: item.title,
            summary: item.body,
            url: item.url,
            image: item.imageurl,
            source: item.source_info.name,
            datetime: item.published_on * 1000
          }));
        }
      }
    } catch (error) {
      console.error("News fetch error:", error);
    }

    return newsData;
  };

  const { data: newsItems = [], isLoading, isError } = useQuery({
    queryKey: ["marketNews"],
    queryFn: fetchNews,
    staleTime: 300000,
  });

  // Run AI Analysis when news is loaded
  useEffect(() => {
    const runAnalysis = async () => {
      if (newsItems.length > 0 && !isAnalyzing) {
        // Check Cache
        const cachedData = localStorage.getItem("newsAnalysisCache");
        if (cachedData) {
          const { timestamp, summary, analyzed } = JSON.parse(cachedData);
          const now = new Date().getTime();
          // Cache valid for 24 hours (24 * 60 * 60 * 1000 ms)
          if (now - timestamp < 24 * 60 * 60 * 1000) {
            setMarketSummary(summary);
            setAnalyzedNews(analyzed);
            return;
          }
        }

        if (analyzedNews.length === 0) {
          setIsAnalyzing(true);

          // Generate Summary from top 6 items
          const summary = await generateMarketSummary(newsItems.slice(0, 6));
          setMarketSummary(summary);

          // Analyze Sentiment for top 6 items to save tokens/time
          const analyzed = await Promise.all(newsItems.slice(0, 6).map(async (item) => {
            const sentimentScore = await analyzeSentiment(item.headline, item.summary);
            return { ...item, sentimentScore };
          }));

          const finalAnalyzedNews = [...analyzed, ...newsItems.slice(6)];
          setAnalyzedNews(finalAnalyzedNews);

          // Save to Cache
          localStorage.setItem("newsAnalysisCache", JSON.stringify({
            timestamp: new Date().getTime(),
            summary,
            analyzed: finalAnalyzedNews
          }));

          setIsAnalyzing(false);
        }
      }
    };

    runAnalysis();
  }, [newsItems]);

  const getSentimentColor = (score) => {
    if (score >= 4) return "text-emerald-400 border-emerald-500/50 bg-emerald-500/10";
    if (score <= 2) return "text-rose-400 border-rose-500/50 bg-rose-500/10";
    return "text-amber-400 border-amber-500/50 bg-amber-500/10";
  };

  const getSentimentLabel = (score) => {
    if (score === 5) return "Very Bullish";
    if (score === 4) return "Bullish";
    if (score === 3) return "Neutral";
    if (score === 2) return "Bearish";
    if (score === 1) return "Very Bearish";
    return "Neutral";
  };

  if (isLoading) return <div className="flex justify-center items-center h-screen text-cyan-400 animate-pulse">Loading Market News...</div>;
  if (isError) return <div className="text-center mt-10 text-rose-500">Error loading news. Please check your connection or API keys.</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 space-y-8">
      <header>
        <h2 className="text-4xl font-extrabold text-gradient">
          Market Intelligence
        </h2>
        <p className="text-slate-400 mt-2">AI-Powered Market Analysis & News</p>
      </header>

      {/* AI Summary Section */}
      <section className="glass-card p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500"></div>
        <h3 className="text-xl font-bold mb-4 text-slate-200 flex items-center gap-2">
          <Loader2 className={`w-5 h-5 text-indigo-400 ${isAnalyzing ? 'animate-spin' : ''}`} />
          AI Market Summary
        </h3>
        <p className="text-slate-300 leading-relaxed text-lg">
          {marketSummary || "Generating market insights..."}
        </p>
      </section>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(analyzedNews.length > 0 ? analyzedNews : newsItems).map((item, index) => (
          <div key={item.id || index} className="glass-card flex flex-col h-full group hover:-translate-y-1 transition-transform duration-300">
            <div className="relative h-48 overflow-hidden rounded-t-xl">
              <img
                src={item.image}
                alt={item.headline}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => (e.target.src = "https://via.placeholder.com/400x200?text=Financial+News")}
              />
              <div className="absolute top-3 right-3">
                {item.sentimentScore && (
                  <span className={`px-3 py-1 text-xs font-bold rounded-full border backdrop-blur-md ${getSentimentColor(item.sentimentScore)}`}>
                    {getSentimentLabel(item.sentimentScore)}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                  {item.source}
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(item.datetime).toLocaleDateString()}
                </span>
              </div>

              <h3 className="text-lg font-bold mb-3 text-slate-100 line-clamp-2 group-hover:text-indigo-400 transition-colors">
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.headline}
                </a>
              </h3>

              <p className="text-slate-400 text-sm line-clamp-3 mb-6 flex-1">
                {item.summary}
              </p>

              <div className="mt-auto pt-4 border-t border-slate-700/50 flex justify-between items-center">
                {item.sentimentScore ? (
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div key={star} className={`w-2 h-2 rounded-full ${star <= item.sentimentScore ? (item.sentimentScore >= 4 ? 'bg-emerald-400' : item.sentimentScore <= 2 ? 'bg-rose-400' : 'bg-amber-400') : 'bg-slate-700'}`}></div>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-slate-500">Analysis pending...</span>
                )}

                <a href={item.url} target="_blank" rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white flex items-center gap-1 text-sm font-medium transition-colors">
                  Read <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
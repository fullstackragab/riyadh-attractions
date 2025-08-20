"use client";
import React, { useState, useEffect, useRef } from "react";
import AnimatedBackground from "../components/AnimatedBackground";
import {
  SparkleIcon,
  SendIcon,
  LoadingIcon,
  ChatBubbleIcon,
  RiyadhLandmarkIcon,
} from "../components/icons";

// Enhanced text formatting with proper structure and Arabic support
function formatBotResponse(text: string): string {
  // First apply linkify
  let formatted = linkify(text);

  // Detect if text contains Arabic
  const containsArabic =
    /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(
      text
    );
  const dirAttribute = containsArabic ? ' dir="rtl"' : "";

  // Pre-process to combine list items with their following Google Maps links
  // Match pattern: bullet point + text + newline + Google Maps URL
  formatted = formatted.replace(
    /^(\s*[-•*]\s+)(.+?)\n(https:\/\/maps\.app\.goo\.gl\/[^\s]+)/gm,
    "$1$2 - $3"
  );

  // Also handle cases where there might be extra whitespace or the link is on the same line
  formatted = formatted.replace(
    /^(\s*[-•*]\s+)(.+?)\s+(https:\/\/maps\.app\.goo\.gl\/[^\s]+)/gm,
    "$1$2 - $3"
  );

  // Handle general Google Maps links that appear after text
  formatted = formatted.replace(
    /^(\s*[-•*]\s+)(.+?)\n\s*(https:\/\/maps\.app\.goo\.gl\/[^\s]+)/gm,
    "$1$2 - $3"
  );

  // Format lists and bullet points with RTL support
  formatted = formatted.replace(
    /^\s*[-•*]\s+(.+)$/gm,
    `<li class="mb-2 pl-2"${dirAttribute}>$1</li>`
  );
  formatted = formatted.replace(
    /(<li[^>]*>.*?<\/li>\s*)+/g,
    `<ul class="list-disc pl-6 space-y-2 my-4"${dirAttribute}>$&</ul>`
  );

  // Format numbered lists with RTL support
  formatted = formatted.replace(
    /^\s*(\d+)\.\s+(.+)$/gm,
    `<li class="mb-2 pl-2" value="$1"${dirAttribute}>$2</li>`
  );
  formatted = formatted.replace(
    /(<li[^>]*value[^>]*>.*?<\/li>\s*)+/g,
    `<ol class="list-decimal pl-6 space-y-2 my-4"${dirAttribute}>$&</ol>`
  );

  // Format headers (lines that end with :) with RTL support
  formatted = formatted.replace(
    /^(.+):$/gm,
    `<h3 class="font-semibold text-lg mt-6 mb-3 text-slate-800 dark:text-slate-200"${dirAttribute}>$1</h3>`
  );

  // Format bold text
  formatted = formatted.replace(
    /\*\*(.*?)\*\*/g,
    '<strong class="font-semibold text-slate-900 dark:text-slate-100">$1</strong>'
  );

  // Format italic text
  formatted = formatted.replace(
    /\*(.*?)\*/g,
    '<em class="italic text-slate-700 dark:text-slate-300">$1</em>'
  );

  // Format paragraphs (double line breaks) with RTL support
  formatted = formatted.replace(
    /\n\n+/g,
    `</p><p class="mb-4 leading-relaxed"${dirAttribute}>`
  );
  formatted =
    `<p class="mb-4 leading-relaxed"${dirAttribute}>` + formatted + "</p>";

  // Clean up empty paragraphs
  formatted = formatted.replace(/<p[^>]*><\/p>/g, "");

  // Handle Google Maps links that should be inside list items
  // First, handle links that appear right after individual list items (before they're wrapped in ul/ol)
  formatted = formatted.replace(
    /(<li[^>]*>)(.*?)(<\/li>)[\s]*<p[^>]*>[\s]*(<a [^>]*href[^>]*>.*?<\/a>)[\s]*<\/p>/g,
    '$1$2<br><span class="text-sm opacity-90 block mt-1">$4</span>$3'
  );

  // Handle remaining links that appear after completed lists
  formatted = formatted.replace(
    /(<\/[uo]l>)[\s]*<p class="mb-4 leading-relaxed"[^>]*>[\s]*(<a [^>]*href[^>]*>.*?<\/a>)[\s]*<\/p>/g,
    '$1<p class="-mt-2 mb-2 leading-relaxed text-sm opacity-90 pl-4">$2</p>'
  );

  // Also handle links that come after headings
  formatted = formatted.replace(
    /(<\/h3>)[\s]*<p class="mb-4 leading-relaxed"[^>]*>[\s]*(<a [^>]*href[^>]*>.*?<\/a>)[\s]*<\/p>/g,
    '$1<p class="-mt-2 mb-2 leading-relaxed text-sm opacity-90 pl-4">$2</p>'
  );

  // Handle links that come after regular paragraphs (like attraction descriptions followed by Google Maps links)
  formatted = formatted.replace(
    /(<\/p>)[\s]*<p class="mb-4 leading-relaxed"[^>]*>[\s]*(<a [^>]*href[^>]*>.*?<\/a>)[\s]*<\/p>/g,
    '$1<p class="-mt-2 mb-2 leading-relaxed text-sm opacity-90 pl-4">$2</p>'
  );

  return formatted;
}

// Convert URLs in text to clickable anchor tags (basic sanitizer)
function linkify(text: string): string {
  // Regex for URLs
  const urlPattern = /(https?:\/\/[^\s]+)/g;
  return text.replace(urlPattern, (url) => {
    // Escape double quotes in URL for safety
    const safeUrl = url.replace(/"/g, "&quot;");
    return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline underline-offset-2 transition-colors font-medium">${safeUrl}</a>`;
  });
}

// Simple function to detect RTL scripts (Arabic, Hebrew, etc.)
function getDirection(text: string): "rtl" | "ltr" {
  // Unicode ranges for Arabic, Hebrew, etc.
  const rtlPattern = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;
  return rtlPattern.test(text) ? "rtl" : "ltr";
}

export default function Home() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<{ role: "user" | "bot"; text: string }[]>(
    []
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isWelcomeVisible, setIsWelcomeVisible] = useState(true);
  const [language, setLanguage] = useState<"ar" | "en">("en");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Language content
  const content = {
    ar: {
      title: "معالم الرياض",
      subtitle: "المعالم والمطاعم ونصائح السفر ✨",
      welcomeTitle: "مرحباً بكم في الرياض! 🌟",
      welcomeMessage:
        "أنا دليلكم الذكي لاستكشاف مدينة الرياض الرائعة. اسألوني عن المعالم السياحية والمطاعم ونصائح السفر للاستفادة القصوى من زيارتكم لعاصمة المملكة العربية السعودية!",
      inputLabel: "اسأل عن المعالم والمطاعم ونصائح السفر 💬",
      placeholder: "مثال: ما هي أفضل المطاعم التراثية في الرياض؟ 🍽️",
      loadingText: "جاري استكشاف الرياض لك...",
      sendButton: "إرسال",
      footer:
        "معالم الرياض والمطاعم ونصائح السفر • مدعوم بالذكاء الاصطناعي • صنع بـ 💜 للمملكة العربية السعودية",
      quickPrompts: [
        {
          icon: "🏛️",
          text: "المعالم التاريخية",
          prompt: "ما هي أفضل المعالم التاريخية في الرياض؟",
        },
        {
          icon: "🍽️",
          text: "المطاعم التراثية",
          prompt: "أنصحني بأفضل المطاعم السعودية التراثية في الرياض",
        },
        {
          icon: "⭐",
          text: "أهم المعالم",
          prompt: "ما هي أهم المعالم السياحية التي يجب زيارتها في الرياض؟",
        },
        {
          icon: "🧭",
          text: "نصائح السفر",
          prompt: "أعطني نصائح مهمة لزيارة مدينة الرياض",
        },
        {
          icon: "🌟",
          text: "التجارب المحلية",
          prompt: "ما هي التجارب المحلية الفريدة التي يجب أن أجربها في الرياض؟",
        },
        {
          icon: "☕",
          text: "المقاهي والمطاعم",
          prompt: "أين توجد أفضل المقاهي والمطاعم في الرياض؟",
        },
      ],
    },
    en: {
      title: "Riyadh Attractions",
      subtitle: "Attractions, Restaurants & Travel Tips ✨",
      welcomeTitle: "Welcome to Riyadh! 🌟",
      welcomeMessage:
        "I'm your AI guide to the magnificent city of Riyadh. Ask me about attractions, restaurants, and travel tips to make the most of your visit to Saudi Arabia's capital!",
      inputLabel: "💬 Ask about attractions, restaurants, and travel tips",
      placeholder:
        "e.g., What are the best traditional restaurants in Riyadh? 🍽️",
      loadingText: "Exploring Riyadh for you...",
      sendButton: "Send",
      footer:
        "Riyadh Attractions, Restaurants & Travel Tips • Powered by AI • Made with 💜 for Saudi Arabia",
      quickPrompts: [
        {
          icon: "🏛️",
          text: "Historic attractions",
          prompt: "What are the best historic attractions in Riyadh?",
        },
        {
          icon: "🍽️",
          text: "Traditional restaurants",
          prompt: "Recommend traditional Saudi restaurants in Riyadh",
        },
        {
          icon: "⭐",
          text: "Must-see attractions",
          prompt: "What are the top must-see attractions in Riyadh?",
        },
        {
          icon: "🧭",
          text: "Travel tips",
          prompt: "Give me essential travel tips for visiting Riyadh",
        },
        {
          icon: "🌟",
          text: "Local experiences",
          prompt: "What unique local experiences should I try in Riyadh?",
        },
        {
          icon: "☕",
          text: "Cafes & dining",
          prompt: "Where are the best cafes and restaurants in Riyadh?",
        },
      ],
    },
  };

  const currentContent = content[language];

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setError(null);
    setIsWelcomeVisible(false);
    const userMsg = message;
    setChat((prev) => [...prev, { role: "user", text: userMsg }]);
    setMessage("");

    try {
      const res = await fetch(
        "https://abdelfattahragab.app.n8n.cloud/webhook/webhook",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userMsg }),
        }
      );
      if (!res.ok) throw new Error("Failed to get response. Please try again.");
      const data = await res.text();
      setChat((prev) => [...prev, { role: "bot", text: data }]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setMessage(prompt);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-purple-950 dark:via-indigo-950 dark:to-slate-900 relative">
      {/* Animated Background Components */}
      <AnimatedBackground />

      <div className="w-full min-h-screen flex flex-col items-center px-4 py-8 relative z-10">
        <div className="w-full max-w-5xl flex flex-col rounded-3xl shadow-2xl bg-white/80 dark:bg-slate-900/90 backdrop-blur-sm border border-white/50 dark:border-slate-700/50 overflow-hidden my-8">
          {/* Header with vibrant gradient and animations */}
          <header className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 py-8 px-8 flex items-center gap-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/80 via-pink-600/80 to-orange-500/80"></div>
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/20 to-transparent animate-shimmer"></div>
            </div>

            <div className="relative z-10 flex items-center justify-between w-full">
              <div className="flex items-center gap-6">
                {/* Animated avatar */}
                <div className="relative">
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/30 hover:scale-105 transition-transform duration-300">
                    <RiyadhLandmarkIcon className="w-10 h-10 text-white animate-pulse" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-ping"></div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
                </div>

                <div>
                  <h1
                    className="text-3xl font-bold text-white tracking-tight animate-fade-in-up"
                    dir={language === "ar" ? "rtl" : "ltr"}
                  >
                    {currentContent.title}
                  </h1>
                  <p
                    className="text-white/90 text-lg font-medium mt-1 animate-fade-in-up delay-100"
                    dir={language === "ar" ? "rtl" : "ltr"}
                  >
                    {currentContent.subtitle}
                  </p>
                </div>
              </div>

              {/* Language Toggle Button */}
              <button
                onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 text-white font-medium transition-all hover:scale-105 flex items-center gap-2"
              >
                <span className="text-lg">
                  {language === "ar" ? "🇺🇸" : "🇸🇦"}
                </span>
                <span className="text-sm">
                  {language === "ar" ? "EN" : "العربية"}
                </span>
              </button>
            </div>

            {/* Decorative elements */}
            <div className="absolute right-8 top-8 opacity-20">
              <svg
                width="80"
                height="80"
                viewBox="0 0 80 80"
                fill="none"
                className="text-white animate-spin-slow"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="10,5"
                />
              </svg>
            </div>
          </header>

          {/* Chat Container with enhanced styling */}
          <div className="flex flex-col gap-6 px-8 py-8 bg-transparent relative chat-container">
            {/* Welcome Screen */}
            {isWelcomeVisible && chat.length === 0 && (
              <div className="text-center select-none flex flex-col items-center gap-8 py-12 animate-fade-in">
                {/* Animated Welcome Avatar */}
                <div className="relative">
                  <div className="p-8 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-3xl shadow-lg">
                    <ChatBubbleIcon className="w-20 h-20 text-purple-600 dark:text-purple-400 animate-bounce-gentle" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse">
                    <SparkleIcon className="w-6 h-6 text-white p-1" />
                  </div>
                </div>

                <div className="space-y-4 max-w-2xl">
                  <h3
                    className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400"
                    dir={language === "ar" ? "rtl" : "ltr"}
                  >
                    {currentContent.welcomeTitle}
                  </h3>
                  <p
                    className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed"
                    dir={language === "ar" ? "rtl" : "ltr"}
                  >
                    {currentContent.welcomeMessage}
                  </p>
                </div>

                {/* Quick Prompt Buttons */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl w-full">
                  {currentContent.quickPrompts.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickPrompt(item.prompt)}
                      className="group bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-700 border border-slate-200 dark:border-slate-600 rounded-2xl p-6 text-left hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-600"
                      dir={language === "ar" ? "rtl" : "ltr"}
                    >
                      <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <div className="text-slate-700 dark:text-slate-300 font-medium group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {item.text}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Messages */}
            {chat.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                } animate-message-appear`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div
                  className={
                    msg.role === "user"
                      ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-3xl rounded-br-lg px-6 py-4 max-w-[80%] shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300"
                      : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-3xl rounded-bl-lg px-6 py-4 max-w-[85%] shadow-lg hover:shadow-xl transition-all duration-300 relative"
                  }
                  dir={getDirection(msg.text)}
                  style={{
                    textAlign:
                      getDirection(msg.text) === "rtl" ? "right" : "left",
                  }}
                >
                  {msg.role === "bot" && (
                    <div className="absolute -left-4 top-4 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  )}

                  <div
                    className={
                      msg.role === "bot"
                        ? "prose prose-sm max-w-none dark:prose-invert prose-purple ml-4"
                        : "font-medium"
                    }
                    dangerouslySetInnerHTML={{
                      __html:
                        msg.role === "bot"
                          ? formatBotResponse(msg.text)
                          : linkify(msg.text),
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Loading Animation */}
            {loading && (
              <div className="flex justify-start animate-message-appear">
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl rounded-bl-lg px-6 py-4 max-w-[85%] shadow-lg relative">
                  <div className="absolute -left-4 top-4 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>

                  <div className="flex items-center gap-4 ml-4">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce"></div>
                      <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce delay-75"></div>
                      <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce delay-150"></div>
                    </div>
                    <span className="text-slate-600 dark:text-slate-400 text-sm font-medium animate-pulse">
                      {currentContent.loadingText}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Enhanced Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 px-8 py-6 bg-gradient-to-r from-slate-50 via-white to-slate-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-800 border-t border-slate-200 dark:border-slate-700"
          >
            <label
              htmlFor="message"
              className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 text-sm"
              dir={language === "ar" ? "rtl" : "ltr"}
            >
              {currentContent.inputLabel}
            </label>
            <div className="flex gap-4">
              <div className="flex-1 relative group">
                <textarea
                  id="message"
                  className="w-full resize-none rounded-2xl border-2 border-slate-200 dark:border-slate-600 p-6 min-h-[60px] focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-base transition-all shadow-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 group-hover:shadow-md"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={currentContent.placeholder}
                  required
                  disabled={loading}
                  dir={getDirection(message)}
                  style={{
                    textAlign:
                      getDirection(message) === "rtl" ? "right" : "left",
                  }}
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/0 via-pink-500/0 to-orange-500/0 group-focus-within:from-purple-500/10 group-focus-within:via-pink-500/10 group-focus-within:to-orange-500/10 transition-all duration-300 pointer-events-none"></div>
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-4 rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transform hover:-translate-y-1 active:translate-y-0 relative overflow-hidden group"
                disabled={loading || !message.trim()}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                <div className="relative z-10 flex items-center gap-3">
                  {loading ? (
                    <LoadingIcon className="animate-spin h-6 w-6" />
                  ) : (
                    <>
                      <span>{currentContent.sendButton}</span>
                      <SendIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </button>
            </div>

            {error && (
              <div className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/30 dark:to-pink-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm py-4 px-6 rounded-2xl animate-shake">
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 animate-pulse"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-medium">{error}</span>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Enhanced Footer */}
        <footer className="mt-8 text-center text-slate-500 dark:text-slate-400 animate-fade-in-up delay-300">
          <p
            className="text-sm font-medium"
            dir={language === "ar" ? "rtl" : "ltr"}
          >
            ✨ &copy; {new Date().getFullYear()} {currentContent.footer}
          </p>
        </footer>
      </div>

      <style jsx global>{`
        /* Import Arabic fonts */
        @import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;500;600;700&display=swap");

        /* Global font support for Arabic and English */
        * {
          font-family: "Noto Sans Arabic", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        /* RTL text improvements */
        [dir="rtl"] {
          text-align: right;
        }

        [dir="rtl"] .prose {
          text-align: right;
        }

        [dir="rtl"] .prose h3 {
          text-align: right;
        }

        [dir="rtl"] .prose ul,
        [dir="rtl"] .prose ol {
          padding-right: 1.5rem;
          padding-left: 0;
        }

        [dir="rtl"] .prose li {
          text-align: right;
        }

        /* Arabic text line height adjustments */
        .arabic-text {
          line-height: 1.8;
          font-weight: 400;
        }

        /* Enhanced Animations */
        @keyframes animate-fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes message-appear {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(1deg);
          }
          66% {
            transform: translateY(5px) rotate(-1deg);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(8px) rotate(-1deg);
          }
          66% {
            transform: translateY(-12px) rotate(1deg);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-8px) rotate(0.5deg);
          }
        }

        @keyframes bounce-gentle {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          10%,
          30%,
          50%,
          70%,
          90% {
            transform: translateX(-2px);
          }
          20%,
          40%,
          60%,
          80% {
            transform: translateX(2px);
          }
        }

        /* Apply animations */
        .animate-fade-in {
          animation: animate-fade-in 0.4s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }

        .animate-message-appear {
          animation: message-appear 0.5s ease-out;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }

        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        /* Delay classes */
        .delay-100 {
          animation-delay: 100ms;
        }

        .delay-200 {
          animation-delay: 200ms;
        }

        .delay-300 {
          animation-delay: 300ms;
        }

        .delay-75 {
          animation-delay: 75ms;
        }

        .delay-150 {
          animation-delay: 150ms;
        }

        /* Enhanced prose styling for formatted content */
        .prose h3 {
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
          color: #7c3aed;
        }
        .prose ul,
        .prose ol {
          margin-top: 1rem;
          margin-bottom: 1rem;
        }
        .prose li {
          margin-top: 0.25rem;
          margin-bottom: 0.25rem;
        }

        .prose strong {
          background: linear-gradient(to right, #7c3aed, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Fix spacing for links that appear after lists or headings */
        .prose ul + p,
        .prose ol + p,
        .prose h3 + p,
        .prose p + p {
          margin-top: -0.5rem;
        }

        /* Specific styling for paragraphs containing only links */
        .prose p:has(> a:only-child) {
          margin-top: -0.5rem;
          margin-bottom: 0.5rem;
          padding-left: 1rem;
          font-size: 0.875rem;
          opacity: 0.9;
        }

        /* Additional styling for link paragraphs to appear connected */
        .prose p:has(> a[href*="maps"]) {
          margin-top: -0.5rem;
          margin-bottom: 0.5rem;
          padding-left: 1rem;
          font-size: 0.875rem;
          opacity: 0.9;
        }

        /* Dark mode adjustments */
        .dark .prose h3 {
          color: #a78bfa;
        }
        .dark .prose strong {
          background: linear-gradient(to right, #a78bfa, #f472b6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Smooth transitions for all interactive elements */
        * {
          transition-property: color, background-color, border-color,
            text-decoration-color, fill, stroke, opacity, box-shadow, transform,
            filter, backdrop-filter;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          transition-duration: 150ms;
        }

        /* Enhanced focus states */
        button:focus-visible,
        textarea:focus-visible {
          outline: 2px solid #a855f7;
          outline-offset: 2px;
        }

        /* Improved selection colors */
        ::selection {
          background-color: #a855f7;
          color: white;
        }

        /* Loading animation enhancement */
        @keyframes pulse-glow {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(168, 85, 247, 0.7);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(168, 85, 247, 0);
          }
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s infinite;
        }
      `}</style>
    </div>
  );
}

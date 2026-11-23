<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Log;

class BlockAIBots
{
    /**
     * AI Bot User-Agents to block
     */
    private $blockedBots = [
        // OpenAI
        'GPTBot',
        'ChatGPT-User',
        'ChatGPT',
        
        // Google AI
        'Google-Extended',
        'GoogleOther',
        
        // Anthropic (Claude)
        'anthropic-ai',
        'Claude-Web',
        'claude-web',
        
        // Meta AI
        'FacebookBot',
        'Meta-ExternalAgent',
        'facebookexternalhit',
        
        // Common Crawl (AI training)
        'CCBot',
        'omgili',
        'omgilibot',
        
        // Perplexity AI
        'PerplexityBot',
        
        // Cohere AI
        'cohere-ai',
        
        // AI2 Bot
        'AI2Bot',
        
        // Diffbot
        'Diffbot',
        
        // SEO/Marketing Bots
        'AhrefsBot',
        'SemrushBot',
        'MJ12bot',
        'DotBot',
        'Mediatoolkitbot',
        'BLEXBot',
        'DataForSeoBot',
        'PetalBot',
        'MegaIndex',
        'SeznamBot',
        
        // Scraping Tools
        'scrapy',
        'python-requests',
        'HTTrack',
        'WebCopier',
        'WebZIP',
        'WebReaper',
        'WebStripper',
        'SiteSnagger',
        'ProWebWalker',
        'CheeseBot',
        'Teleport',
        'TeleportPro',
        'MIIxpc',
        'Offline Explorer',
        'grub-client',
        'k2spider',
        'NPBot',
        
        // Content Scrapers
        'EmailCollector',
        'EmailSiphon',
        'EmailWolf',
        'ExtractorPro',
        'CopyRightCheck',
        'Crescent',
        'SiteSucker',
        'Stripper',
        'Sucker',
        'Telesoft',
        'WebAuto',
        'WebBandit',
        'WebSauger',
        'WebSite Quester',
        'Webster',
        'WebWhacker',
        'WWW-Collector-E',
        'Xenu',
        
        // Generic patterns (REMOVED - too aggressive)
        // 'bot',
        // 'crawler',
        // 'spider',
        // 'scraper',
    ];

    /**
     * Allowed bots (search engines)
     */
    private $allowedBots = [
        'Googlebot',
        'Bingbot',
        'Slurp',  // Yahoo
        'DuckDuckBot',
        'Baiduspider',
        'YandexBot',
    ];

    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Skip admin routes completely
        if ($request->is('admin') || $request->is('admin/*')) {
            return $next($request);
        }
        
        // Skip webhook routes
        if ($request->is('webhook/*') || $request->is('whatsapp/webhook')) {
            return $next($request);
        }
        
        $userAgent = $request->userAgent();
        
        // Skip check if no user agent
        if (empty($userAgent)) {
            Log::warning('🚫 Blocked: Empty User-Agent', [
                'ip' => $request->ip(),
                'url' => $request->fullUrl()
            ]);
            return $this->blockResponse();
        }
        
        // Check if it's an allowed bot first
        foreach ($this->allowedBots as $allowedBot) {
            if (stripos($userAgent, $allowedBot) !== false) {
                // Allowed search engine bot
                return $next($request);
            }
        }
        
        // Check if it's a blocked bot
        foreach ($this->blockedBots as $blockedBot) {
            if (stripos($userAgent, $blockedBot) !== false) {
                Log::warning('🚫 AI Bot Blocked', [
                    'bot' => $blockedBot,
                    'user_agent' => $userAgent,
                    'ip' => $request->ip(),
                    'url' => $request->fullUrl(),
                    'method' => $request->method()
                ]);
                
                return $this->blockResponse();
            }
        }
        
        // Check for suspicious patterns
        if ($this->isSuspiciousUserAgent($userAgent)) {
            Log::warning('🚫 Suspicious User-Agent Blocked', [
                'user_agent' => $userAgent,
                'ip' => $request->ip(),
                'url' => $request->fullUrl()
            ]);
            
            return $this->blockResponse();
        }
        
        return $next($request);
    }

    /**
     * Check if user agent is suspicious
     */
    private function isSuspiciousUserAgent(string $userAgent): bool
    {
        // Too short user agent
        if (strlen($userAgent) < 10) {
            return true;
        }
        
        // Contains suspicious keywords
        $suspiciousKeywords = [
            'scrape',
            'harvest',
            'extract',
            'download',
            'copy',
            'mirror',
            'offline',
            'siphon',
            'reaper',
            'sucker',
            'stripper',
            'collector',
        ];
        
        foreach ($suspiciousKeywords as $keyword) {
            if (stripos($userAgent, $keyword) !== false) {
                return true;
            }
        }
        
        return false;
    }

    /**
     * Return block response
     */
    private function blockResponse(): Response
    {
        return response()->json([
            'error' => 'Access Denied',
            'message' => 'AI bots and scrapers are not allowed to access this website.',
            'code' => 'BOT_BLOCKED'
        ], 403);
    }
}

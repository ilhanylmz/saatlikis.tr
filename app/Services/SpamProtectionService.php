<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class SpamProtectionService
{
    /**
     * Spam kelimeler - bunları kullanmayın
     */
    private const SPAM_WORDS = [
        'free', 'winner', 'click here', 'act now', 'limited time',
        'urgent', 'congratulations', 'you won', 'cash bonus',
        'risk free', 'satisfaction guaranteed', 'no obligation',
        'call now', 'order now', 'buy now', 'subscribe now',
        'viagra', 'casino', 'lottery', 'prize', 'million dollars'
    ];

    /**
     * Email içeriğinin spam skorunu hesapla (0-100, düşük = iyi)
     */
    public function calculateSpamScore(string $subject, string $htmlContent): array
    {
        $score = 0;
        $issues = [];

        // 1. Konu satırı kontrolleri
        if (strlen($subject) > 70) {
            $score += 5;
            $issues[] = 'Konu çok uzun (70 karakterden kısa olmalı)';
        }

        if (preg_match('/[A-Z]{5,}/', $subject)) {
            $score += 10;
            $issues[] = 'Konuda çok fazla BÜYÜK HARF var';
        }

        if (preg_match('/!{2,}/', $subject)) {
            $score += 10;
            $issues[] = 'Konuda çok fazla ünlem işareti var';
        }

        // 2. Spam kelime kontrolü
        $content = strtolower($subject . ' ' . strip_tags($htmlContent));
        $spamWordCount = 0;
        foreach (self::SPAM_WORDS as $word) {
            if (stripos($content, $word) !== false) {
                $spamWordCount++;
            }
        }
        if ($spamWordCount > 0) {
            $score += $spamWordCount * 5;
            $issues[] = "{$spamWordCount} spam kelime bulundu";
        }

        // 3. HTML kontrolleri
        if (strpos($htmlContent, '<form') !== false) {
            $score += 15;
            $issues[] = 'HTML formlar spam olarak algılanabilir';
        }

        if (strpos($htmlContent, 'javascript:') !== false) {
            $score += 20;
            $issues[] = 'JavaScript linkleri spam olarak algılanır';
        }

        // 4. Link kontrolü
        $linkCount = substr_count($htmlContent, '<a href');
        if ($linkCount > 10) {
            $score += 10;
            $issues[] = 'Çok fazla link var (10\'dan az olmalı)';
        }

        // 5. Resim/Metin oranı
        $imageCount = substr_count($htmlContent, '<img');
        $textLength = strlen(strip_tags($htmlContent));
        if ($imageCount > 5 && $textLength < 500) {
            $score += 15;
            $issues[] = 'Çok fazla resim, az metin (spam olarak algılanabilir)';
        }

        // 6. Unsubscribe link kontrolü
        if (strpos($htmlContent, 'unsubscribe') === false && 
            strpos($htmlContent, '{{unsubscribe_link}}') === false) {
            $score += 25;
            $issues[] = 'Abonelik iptali linki yok (ÇOK ÖNEMLİ!)';
        }

        return [
            'score' => min($score, 100),
            'level' => $this->getScoreLevel($score),
            'issues' => $issues,
            'passed' => $score < 50,
        ];
    }

    private function getScoreLevel(int $score): string
    {
        if ($score < 20) return 'Mükemmel';
        if ($score < 40) return 'İyi';
        if ($score < 60) return 'Orta';
        if ($score < 80) return 'Kötü';
        return 'Çok Kötü - SPAM!';
    }

    /**
     * Email header'larını spam korumalı olarak hazırla
     */
    public function getAntiSpamHeaders(string $recipientEmail, string $unsubscribeUrl): array
    {
        return [
            // List-Unsubscribe header (Gmail, Outlook için ÇOK ÖNEMLİ)
            'List-Unsubscribe' => "<{$unsubscribeUrl}>",
            'List-Unsubscribe-Post' => 'List-Unsubscribe=One-Click',
            
            // Email kimlik doğrulama
            'X-Mailer' => 'Saatlik İş Email System',
            'X-Priority' => '3',
            'X-MSMail-Priority' => 'Normal',
            
            // Spam filtrelerini atlatmak için
            'Precedence' => 'bulk',
            'X-Auto-Response-Suppress' => 'OOF, AutoReply',
            
            // MIME type
            'Content-Type' => 'text/html; charset=UTF-8',
            'MIME-Version' => '1.0',
        ];
    }

    /**
     * Rate limiting - aynı domain'e çok fazla mail gönderme
     */
    public function checkRateLimit(string $recipientEmail): bool
    {
        $domain = substr(strrchr($recipientEmail, "@"), 1);
        $key = "email_rate_limit:{$domain}";
        
        $count = Cache::get($key, 0);
        
        // Aynı domain'e dakikada max 50 mail
        if ($count >= 50) {
            Log::warning("Rate limit exceeded for domain: {$domain}");
            return false;
        }
        
        Cache::put($key, $count + 1, now()->addMinute());
        return true;
    }

    /**
     * Bounce kontrolü - daha önce bounce olan email'e gönderme
     */
    public function checkBounceHistory(string $email): bool
    {
        $bounceKey = "email_bounced:{$email}";
        return !Cache::has($bounceKey);
    }

    /**
     * Email'i bounce listesine ekle
     */
    public function markAsBounced(string $email, string $reason = ''): void
    {
        $bounceKey = "email_bounced:{$email}";
        Cache::put($bounceKey, [
            'reason' => $reason,
            'bounced_at' => now()->toDateTimeString(),
        ], now()->addDays(30));
        
        Log::info("Email marked as bounced: {$email}", ['reason' => $reason]);
    }

    /**
     * Complaint kontrolü - spam şikayeti yapan kullanıcılar
     */
    public function checkComplaintHistory(string $email): bool
    {
        $complaintKey = "email_complaint:{$email}";
        return !Cache::has($complaintKey);
    }

    /**
     * Spam şikayeti ekle
     */
    public function markAsComplaint(string $email): void
    {
        $complaintKey = "email_complaint:{$email}";
        Cache::forever($complaintKey, now()->toDateTimeString());
        
        Log::warning("Email marked as complaint: {$email}");
    }

    /**
     * Email gönderim öncesi tüm kontroller
     */
    public function validateBeforeSend(string $recipientEmail, string $subject, string $htmlContent): array
    {
        $errors = [];
        $warnings = [];

        // 1. Rate limit kontrolü
        if (!$this->checkRateLimit($recipientEmail)) {
            $errors[] = 'Rate limit aşıldı. Lütfen bekleyin.';
        }

        // 2. Bounce kontrolü
        if (!$this->checkBounceHistory($recipientEmail)) {
            $errors[] = 'Bu email daha önce bounce olmuş. Gönderilmeyecek.';
        }

        // 3. Complaint kontrolü
        if (!$this->checkComplaintHistory($recipientEmail)) {
            $errors[] = 'Bu kullanıcı spam şikayeti yapmış. Gönderilmeyecek.';
        }

        // 4. Spam score kontrolü
        $spamCheck = $this->calculateSpamScore($subject, $htmlContent);
        if ($spamCheck['score'] > 60) {
            $warnings[] = "Spam skoru yüksek: {$spamCheck['score']}/100";
            $warnings = array_merge($warnings, $spamCheck['issues']);
        }

        return [
            'can_send' => empty($errors),
            'errors' => $errors,
            'warnings' => $warnings,
            'spam_score' => $spamCheck['score'] ?? 0,
        ];
    }

    /**
     * Email authentication bilgilerini kontrol et
     */
    public function checkEmailAuthentication(): array
    {
        $domain = parse_url(config('app.url'), PHP_URL_HOST);
        $issues = [];
        $recommendations = [];

        // SPF kontrolü
        $spfRecord = dns_get_record($domain, DNS_TXT);
        $hasSPF = false;
        foreach ($spfRecord as $record) {
            if (isset($record['txt']) && strpos($record['txt'], 'v=spf1') !== false) {
                $hasSPF = true;
                break;
            }
        }
        
        if (!$hasSPF) {
            $issues[] = 'SPF kaydı bulunamadı';
            $recommendations[] = "DNS'e SPF kaydı ekleyin: v=spf1 include:_spf.google.com ~all";
        }

        // DKIM kontrolü önerisi
        $recommendations[] = 'DKIM imzalama aktif olmalı (mail sunucunuzda yapılandırın)';
        
        // DMARC kontrolü
        $dmarcRecord = dns_get_record("_dmarc.{$domain}", DNS_TXT);
        if (empty($dmarcRecord)) {
            $issues[] = 'DMARC kaydı bulunamadı';
            $recommendations[] = "DNS'e DMARC kaydı ekleyin: v=DMARC1; p=quarantine; rua=mailto:dmarc@{$domain}";
        }

        return [
            'has_spf' => $hasSPF,
            'has_dmarc' => !empty($dmarcRecord),
            'issues' => $issues,
            'recommendations' => $recommendations,
            'status' => empty($issues) ? 'Mükemmel' : 'Düzeltme Gerekli',
        ];
    }
}

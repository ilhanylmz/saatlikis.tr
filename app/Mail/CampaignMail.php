<?php

namespace App\Mail;

use App\Models\Campaign;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class CampaignMail extends Mailable
{
    use Queueable, SerializesModels;

    public $campaign;
    public $unsubscribeUrl;

    public function __construct(Campaign $campaign, $subscriber = null)
    {
        $this->campaign = $campaign;
        
        if ($subscriber) {
            $this->unsubscribeUrl = route('newsletter.unsubscribe', ['token' => $subscriber->unsubscribe_token]);
        } else {
            $this->unsubscribeUrl = '#';
        }
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->campaign->subject,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.campaign',
            with: [
                'campaign' => $this->campaign,
                'unsubscribeUrl' => $this->unsubscribeUrl,
            ]
        );
    }

    public function attachments(): array
    {
        return [];
    }
}

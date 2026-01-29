<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class BlogReminderMail extends Mailable
{
    use Queueable, SerializesModels;

    public $intro;
    public $outro;
    public $post;
    public $unsubscribeUrl;

    public function __construct($intro, $outro, $post = null, $subscriber = null)
    {
        $this->intro = $intro;
        $this->outro = $outro;
        $this->post = $post;
        
        if ($subscriber) {
             // Generate signed URL valid for 30 days (or indefinitely if preferred, but signed requires expiry usually or null)
             // Actually URL::signedRoute default doesn't expire unless temporarySignedRoute is used.
             // Let's use temporary for safety, say 1 year.
             $this->unsubscribeUrl = route(
                 'newsletter.unsubscribe', 
                 ['token' => $subscriber->unsubscribe_token ?? \Illuminate\Support\Str::random(64)]
             );
        } else {
            $this->unsubscribeUrl = '#';
        }
    }

    public function envelope(): Envelope
    {
        $subject = $this->post ? $this->post->title : 'Yeni Blog Yazısı';

        return new Envelope(
            subject: $subject,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.blog.reminder',
            with: [
                'intro' => $this->intro,
                'outro' => $this->outro,
                'post' => $this->post,
                'unsubscribeUrl' => $this->unsubscribeUrl,
            ]
        );
    }

    public function attachments(): array
    {
        return [];
    }
}

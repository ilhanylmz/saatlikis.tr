<?php

namespace App\Observers;

use App\Models\BlogPost;
use App\Models\User;
use App\Models\SiteSetting;
use App\Mail\BlogReminderMail;
use Illuminate\Support\Facades\Mail;

class BlogPostObserver
{
    /**
     * Handle the BlogPost "created" event.
     */
    public function created(BlogPost $post): void
    {
        if ($post->is_published) {
            $this->sendNotification($post);
        }
    }

    /**
     * Handle the BlogPost "updated" event.
     */
    public function updated(BlogPost $post): void
    {
        // Check if the post was just published
        if ($post->is_published && $post->wasChanged('is_published')) {
            $this->sendNotification($post);
        }
    }

    protected function sendNotification(BlogPost $post)
    {
        // Dispatch the job to the queue
        \App\Jobs\SendNewBlogPostNotification::dispatch($post);
    }
}

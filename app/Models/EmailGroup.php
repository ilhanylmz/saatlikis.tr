<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class EmailGroup extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'color',
        'description',
        'recipient_count',
    ];

    public function recipients()
    {
        return $this->belongsToMany(EmailRecipient::class, 'email_group_recipient');
    }

    public function updateRecipientCount()
    {
        $this->update(['recipient_count' => $this->recipients()->count()]);
    }
}

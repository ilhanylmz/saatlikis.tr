<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsAppGroup extends Model
{
    protected $table = 'whatsapp_groups';

    protected $fillable = [
        'name',
        'color',
        'description',
        'contacts_count',
    ];

    public function contacts()
    {
        return $this->belongsToMany(WhatsAppContact::class, 'whatsapp_group_contact', 'group_id', 'contact_id');
    }

    public function updateContactCount()
    {
        $this->contacts_count = $this->contacts()->count();
        $this->save();
    }
}

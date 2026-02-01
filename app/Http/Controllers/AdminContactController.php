<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminContactController extends Controller
{
    public function index(Request $request)
    {
        $query = ContactMessage::query()->latest();

        // Filter by status
        if ($request->has('status')) {
            if ($request->status === 'unread') {
                $query->unread();
            } elseif ($request->status === 'read') {
                $query->read();
            }
        }

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('message', 'like', "%{$search}%");
            });
        }

        $messages = $query->paginate(20);
        $unreadCount = ContactMessage::unread()->count();

        return Inertia::render('Admin/Contact/Index', [
            'messages' => $messages,
            'unreadCount' => $unreadCount,
            'filters' => [
                'status' => $request->status,
                'search' => $request->search,
            ],
        ]);
    }

    public function show(ContactMessage $message)
    {
        // Mark as read
        if (!$message->is_read) {
            $message->markAsRead();
        }

        return Inertia::render('Admin/Contact/Show', [
            'message' => $message,
        ]);
    }

    public function markAsRead(ContactMessage $message)
    {
        $message->markAsRead();

        return back()->with('success', 'Mesaj okundu olarak işaretlendi.');
    }

    public function markAsUnread(ContactMessage $message)
    {
        $message->update([
            'is_read' => false,
            'read_at' => null,
        ]);

        return back()->with('success', 'Mesaj okunmadı olarak işaretlendi.');
    }

    public function destroy(ContactMessage $message)
    {
        $message->delete();

        return back()->with('success', 'Mesaj silindi.');
    }

    public function bulkDelete(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'exists:contact_messages,id',
        ]);

        ContactMessage::whereIn('id', $request->ids)->delete();

        return back()->with('success', count($request->ids) . ' mesaj silindi.');
    }
}

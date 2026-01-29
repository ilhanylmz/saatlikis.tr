<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function index(Request $request)
    {
        $query = BlogPost::published()->latest('published_at');
        
        // Category filter
        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }
        
        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('excerpt', 'like', "%{$search}%")
                  ->orWhere('content', 'like', "%{$search}%");
            });
        }
        
        // Tag filter
        if ($request->filled('tag')) {
            $query->whereJsonContains('tags', $request->tag);
        }
        
        $posts = $query->paginate(9)->withQueryString();
        
        // Get unique categories and tags for filters
        $categories = BlogPost::published()->pluck('category')->unique()->values();
        $allTags = BlogPost::published()->pluck('tags')
            ->flatten()
            ->unique()
            ->filter()
            ->values();
        
        return Inertia::render('Blog/Index', [
            'posts' => $posts->items(),
            'categories' => $categories,
            'tags' => $allTags,
            'filters' => $request->only(['category', 'search', 'tag']),
            'pagination' => [
                'current_page' => $posts->currentPage(),
                'total' => $posts->total(),
                'per_page' => $posts->perPage(),
                'last_page' => $posts->lastPage()
            ]
        ]);
    }

    public function show($slug)
    {
        $post = BlogPost::published()->where('slug', $slug)->firstOrFail();
        
        // Get related posts
        $relatedPosts = BlogPost::published()
            ->where('slug', '!=', $slug)
            ->where('category', $post->category)
            ->latest('published_at')
            ->take(3)
            ->get();
        
        // If not enough related posts, fill with others
        if ($relatedPosts->count() < 3) {
            $additional = BlogPost::published()
                ->where('slug', '!=', $slug)
                ->whereNotIn('id', $relatedPosts->pluck('id'))
                ->latest('published_at')
                ->take(3 - $relatedPosts->count())
                ->get();
            $relatedPosts = $relatedPosts->concat($additional);
        }
        
        return Inertia::render('Blog/Show', [
            'post' => $post,
            'relatedPosts' => $relatedPosts
        ]);
    }
}

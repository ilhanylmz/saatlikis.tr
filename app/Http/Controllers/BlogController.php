<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function index(Request $request)
    {
        $query = BlogPost::where('is_published', true)
                        ->where('published_at', '<=', now())
                        ->latest('published_at');
        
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
        
        // Tek sorgudan categories ve tags çıkar (ekstra sorgu yok)
        $allPublished = BlogPost::where('is_published', true)
                            ->where('published_at', '<=', now())
                            ->select('category', 'tags')
                            ->get();
        
        $categories = $allPublished->pluck('category')->unique()->filter()->values();
        
        $allTags = $allPublished->pluck('tags')->flatten()->unique()->filter()->values();
        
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
        $post = BlogPost::where('is_published', true)
                      ->where('published_at', '<=', now())
                      ->where('slug', $slug)
                      ->firstOrFail();
        
        // Increment view count (throttled by IP)
        $post->incrementViews(request()->ip());
        
        // Get related posts
        $relatedPosts = BlogPost::where('is_published', true)
                              ->where('published_at', '<=', now())
                              ->where('id', '!=', $post->id)
                              ->where('category', $post->category)
                              ->latest('published_at')
                              ->take(3)
                              ->get();
        
        // Format post data for frontend
        $postData = $post->toArray();
        $postData['reading_time'] = $post->reading_time;
        $postData['published_at_formatted'] = $post->published_at ? 
            $post->published_at->locale('tr')->isoFormat('D MMMM YYYY') : 
            $post->created_at->locale('tr')->isoFormat('D MMMM YYYY');
        
        return Inertia::render('Blog/Show', [
            'post' => $postData,
            'relatedPosts' => $relatedPosts
        ]);
    }

    public function byTag($tag)
    {
        $tagSlug = $tag;

        // Tüm yayınlanmış etiketleri al ve slug eşleşmesi yap
        $allPublished = BlogPost::where('is_published', true)
                            ->where('published_at', '<=', now())
                            ->select('category', 'tags')
                            ->get();

        $allTags = $allPublished->pluck('tags')->flatten()->unique()->filter()->values();
        
        // Slug'dan orijinal etiket adını bul
        $matchedTag = $allTags->first(function ($t) use ($tagSlug) {
            return \Illuminate\Support\Str::slug($t) === $tagSlug;
        });

        if (!$matchedTag) {
            abort(404);
        }

        $query = BlogPost::where('is_published', true)
                    ->where('published_at', '<=', now())
                    ->whereJsonContains('tags', $matchedTag)
                    ->latest('published_at');

        $posts = $query->paginate(9)->withQueryString();

        $categories = $allPublished->pluck('category')->unique()->filter()->values();

        return Inertia::render('Blog/Index', [
            'posts' => $posts->items(),
            'categories' => $categories,
            'tags' => $allTags,
            'filters' => ['tag' => $matchedTag],
            'activeTag' => $matchedTag,
            'pagination' => [
                'current_page' => $posts->currentPage(),
                'total' => $posts->total(),
                'per_page' => $posts->perPage(),
                'last_page' => $posts->lastPage()
            ]
        ]);
    }
}

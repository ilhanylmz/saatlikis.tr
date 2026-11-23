<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

class AdminBlogController extends Controller
{
    public function index()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $posts = BlogPost::latest()->paginate(20);

        return Inertia::render('Admin/Blog/Index', [
            'posts' => $posts
        ]);
    }

    public function create()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $categories = BlogPost::select('category')
            ->distinct()
            ->whereNotNull('category')
            ->pluck('category')
            ->toArray();

        return Inertia::render('Admin/Blog/Editor', [
            'post' => null,
            'categories' => $categories,
        ]);
    }

    public function store(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'category' => 'required|string',
            'image' => 'nullable|string',
            'author' => 'required|string',
            'tags' => 'nullable|array',
            'is_published' => 'boolean',
            'is_featured' => 'nullable|boolean',
            'published_at' => 'nullable|date',
            'seo_title' => 'nullable|string',
            'seo_description' => 'nullable|string',
            'meta_keywords' => 'nullable|array',
        ]);

        // Auto-generate slug if not provided
        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title']);
        }
        
        // Handle duplicate slug
        $originalSlug = $validated['slug'];
        $count = 1;
        while (BlogPost::where('slug', $validated['slug'])->exists()) {
            $validated['slug'] = $originalSlug . '-' . $count++;
        }

        // Set published_at if publishing
        if ($validated['is_published'] && empty($validated['published_at'])) {
            $validated['published_at'] = now();
        }

        // Convert meta_keywords array to JSON if present
        if (isset($validated['meta_keywords']) && is_array($validated['meta_keywords'])) {
            $validated['meta_keywords'] = $validated['meta_keywords'];
        }

        BlogPost::create($validated);

        return Redirect::route('admin.blog.index')->with('success', 'Blog yazısı başarıyla oluşturuldu!');
    }

    public function edit($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $post = BlogPost::findOrFail($id);

        $categories = BlogPost::select('category')
            ->distinct()
            ->whereNotNull('category')
            ->pluck('category')
            ->toArray();

        return Inertia::render('Admin/Blog/Editor', [
            'post' => $post,
            'categories' => $categories,
        ]);
    }

    public function update(Request $request, $id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $post = BlogPost::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:blog_posts,slug,' . $id,
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'category' => 'required|string',
            'image' => 'nullable|string',
            'author' => 'required|string',
            'tags' => 'nullable|array',
            'is_published' => 'boolean',
            'is_featured' => 'nullable|boolean',
            'published_at' => 'nullable|date',
            'seo_title' => 'nullable|string',
            'seo_description' => 'nullable|string',
            'meta_keywords' => 'nullable|array',
        ]);

        // Set published_at if publishing for the first time
        if ($validated['is_published'] && empty($validated['published_at']) && !$post->is_published) {
            $validated['published_at'] = now();
        }

        // Convert meta_keywords array to JSON if present
        if (isset($validated['meta_keywords']) && is_array($validated['meta_keywords'])) {
            $validated['meta_keywords'] = $validated['meta_keywords'];
        }

        $post->update($validated);

        return Redirect::route('admin.blog.index')->with('success', 'Blog yazısı başarıyla güncellendi!');
    }

    public function destroy($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $post = BlogPost::findOrFail($id);
        $post->delete();

        return Redirect::route('admin.blog.index')->with('success', 'Blog yazısı silindi.');
    }

    public function bulkDelete(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'ids' => 'required|array|min:1',
            'ids.*' => 'required|integer|exists:blog_posts,id'
        ]);

        $count = BlogPost::whereIn('id', $validated['ids'])->delete();

        return Redirect::route('admin.blog.index')->with('success', "{$count} blog yazısı başarıyla silindi!");
    }

    public function toggleFeatured($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $post = BlogPost::findOrFail($id);
        $post->is_featured = !$post->is_featured;
        $post->save();

        $status = $post->is_featured ? 'öne çıkarıldı' : 'öne çıkarmadan kaldırıldı';
        return Redirect::back()->with('success', "Blog yazısı {$status}!");
    }

    public function togglePublish($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $post = BlogPost::findOrFail($id);
        $post->is_published = !$post->is_published;
        
        if ($post->is_published && !$post->published_at) {
            $post->published_at = now();
        }
        
        $post->save();

        $status = $post->is_published ? 'yayınlandı' : 'taslağa alındı';
        return Redirect::back()->with('success', "Blog yazısı {$status}!");
    }
}

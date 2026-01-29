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

        return Inertia::render('Admin/Blog/Editor', [
            'post' => null
        ]);
    }

    public function store(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'category' => 'required|string',
            'image' => 'nullable|string',
            'author' => 'required|string',
            'tags' => 'nullable|array',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
            'seo_title' => 'nullable|string',
            'seo_description' => 'nullable|string',
        ]);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title']);
            
            // Handle duplicate slug
            $originalSlug = $validated['slug'];
            $count = 1;
            while (BlogPost::where('slug', $validated['slug'])->exists()) {
                $validated['slug'] = $originalSlug . '-' . $count++;
            }
        }

        if ($validated['is_published'] && empty($validated['published_at'])) {
            $validated['published_at'] = now();
        }

        BlogPost::create($validated);

        return Redirect::route('admin.blog.index')->with('success', 'Blog yazısı oluşturuldu.');
    }

    public function edit($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $post = BlogPost::findOrFail($id);

        return Inertia::render('Admin/Blog/Editor', [
            'post' => $post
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
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'category' => 'required|string',
            'image' => 'nullable|string',
            'author' => 'required|string',
            'tags' => 'nullable|array',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
            'seo_title' => 'nullable|string',
            'seo_description' => 'nullable|string',
            'slug' => 'required|string|unique:blog_posts,slug,' . $id,
        ]);

        if ($validated['is_published'] && empty($validated['published_at']) && !$post->is_published) {
            $validated['published_at'] = now();
        }

        $post->update($validated);

        return Redirect::route('admin.blog.index')->with('success', 'Blog yazısı güncellendi.');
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
}

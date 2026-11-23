<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
            \App\Http\Middleware\BlockAIBots::class,
            \App\Http\Middleware\SecurityHeaders::class,
            \App\Http\Middleware\InjectSEOMeta::class,
        ]);

        $middleware->alias([
            'admin.auth' => \App\Http\Middleware\AdminAuth::class,
        ]);

        // CSRF korumasından webhook'ları muaf tut
        $middleware->validateCsrfTokens(except: [
            'webhook/*',
            'whatsapp/webhook',
        ]);

        $middleware->throttleApi('60,1');
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Inertia hata sayfaları
        $exceptions->respond(function (\Symfony\Component\HttpFoundation\Response $response, \Throwable $exception, \Illuminate\Http\Request $request) {
            // Her zaman log'a yaz
            if ($response->getStatusCode() === 500) {
                \Illuminate\Support\Facades\Log::error('500 Error', [
                    'url' => $request->fullUrl(),
                    'message' => $exception->getMessage(),
                    'trace' => $exception->getTraceAsString(),
                ]);
            }

            // 404 için özel sayfa
            if ($response->getStatusCode() === 404) {
                return \Inertia\Inertia::render('Errors/404', [
                    'status' => 404,
                ])
                ->toResponse($request)
                ->setStatusCode(404);
            }

            // 500 hatalarında APP_DEBUG=true ise Laravel'in kendi hata sayfasını göster
            // APP_DEBUG=false ise özel 500 sayfasını göster (eğer build edilmişse)
            if (in_array($response->getStatusCode(), [500, 503]) && !config('app.debug')) {
                try {
                    return \Inertia\Inertia::render('Errors/500', [
                        'status' => $response->getStatusCode(),
                    ])
                    ->toResponse($request)
                    ->setStatusCode($response->getStatusCode());
                } catch (\Exception $e) {
                    // Eğer 500 sayfası render edilemezse, default response'u döndür
                    return $response;
                }
            }

            return $response;
        });
    })->create();

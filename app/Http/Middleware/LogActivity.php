<?php

namespace App\Http\Middleware;

use App\Models\ActivityLog;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class LogActivity
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if ($request->user() && $request->isMethod('post')) {
            $route = $request->route()?->getName() ?? $request->path();

            ActivityLog::create([
                'user_id' => $request->user()->id,
                'action' => $route,
                'description' => $this->getActionDescription($request),
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
            ]);
        }

        return $response;
    }

    private function getActionDescription(Request $request): string
    {
        $method = strtoupper($request->method());
        $path = $request->path();

        return "{$method}: {$path}";
    }
}

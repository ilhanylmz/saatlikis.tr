<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Artisan;
use Inertia\Inertia;
use ZipArchive;
use Carbon\Carbon;

class AdminBackupController extends Controller
{
    public function index()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        // Get existing backups
        $backups = $this->getBackupList();

        return Inertia::render('Admin/Backup/Index', [
            'backups' => $backups,
            'diskSpace' => $this->getDiskSpace(),
        ]);
    }

    public function createDatabaseBackup()
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        try {
            $filename = 'database_backup_' . date('Y-m-d_H-i-s') . '.sql';
            $path = storage_path('app/backups/' . $filename);

            // Create backups directory if not exists
            if (!file_exists(storage_path('app/backups'))) {
                mkdir(storage_path('app/backups'), 0755, true);
            }

            // Get database credentials
            $host = env('DB_HOST', '127.0.0.1');
            $port = env('DB_PORT', '3306');
            $database = env('DB_DATABASE');
            $username = env('DB_USERNAME');
            $password = env('DB_PASSWORD');

            // Create mysqldump command
            $command = sprintf(
                'mysqldump --host=%s --port=%s --user=%s --password=%s %s > %s',
                escapeshellarg($host),
                escapeshellarg($port),
                escapeshellarg($username),
                escapeshellarg($password),
                escapeshellarg($database),
                escapeshellarg($path)
            );

            // Execute command
            exec($command, $output, $returnVar);

            if ($returnVar !== 0) {
                throw new \Exception('Database backup failed');
            }

            // Compress the backup
            $zipPath = $path . '.zip';
            $zip = new ZipArchive();
            if ($zip->open($zipPath, ZipArchive::CREATE) === TRUE) {
                $zip->addFile($path, $filename);
                $zip->close();
                unlink($path); // Remove uncompressed file
            }

            return response()->json([
                'success' => true,
                'message' => 'Veritabanı yedeği başarıyla oluşturuldu!',
                'filename' => $filename . '.zip',
                'size' => filesize($zipPath),
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Yedekleme hatası: ' . $e->getMessage()
            ], 500);
        }
    }

    public function createFullBackup()
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        try {
            $filename = 'full_backup_' . date('Y-m-d_H-i-s') . '.zip';
            $zipPath = storage_path('app/backups/' . $filename);

            // Create backups directory if not exists
            if (!file_exists(storage_path('app/backups'))) {
                mkdir(storage_path('app/backups'), 0755, true);
            }

            $zip = new ZipArchive();
            if ($zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== TRUE) {
                throw new \Exception('Zip dosyası oluşturulamadı');
            }

            // Add important directories
            $this->addDirectoryToZip($zip, base_path('app'), 'app');
            $this->addDirectoryToZip($zip, base_path('config'), 'config');
            $this->addDirectoryToZip($zip, base_path('database'), 'database');
            $this->addDirectoryToZip($zip, base_path('resources'), 'resources');
            $this->addDirectoryToZip($zip, base_path('routes'), 'routes');
            $this->addDirectoryToZip($zip, public_path('images'), 'public/images');
            
            // Add important files
            $importantFiles = [
                'composer.json',
                'package.json',
                '.env.example',
                'artisan',
            ];

            foreach ($importantFiles as $file) {
                $filePath = base_path($file);
                if (file_exists($filePath)) {
                    $zip->addFile($filePath, $file);
                }
            }

            // Create database backup and add to zip
            $dbBackupName = 'database_' . date('Y-m-d_H-i-s') . '.sql';
            $dbBackupPath = storage_path('app/backups/temp_' . $dbBackupName);
            
            $host = env('DB_HOST', '127.0.0.1');
            $port = env('DB_PORT', '3306');
            $database = env('DB_DATABASE');
            $username = env('DB_USERNAME');
            $password = env('DB_PASSWORD');

            $command = sprintf(
                'mysqldump --host=%s --port=%s --user=%s --password=%s %s > %s',
                escapeshellarg($host),
                escapeshellarg($port),
                escapeshellarg($username),
                escapeshellarg($password),
                escapeshellarg($database),
                escapeshellarg($dbBackupPath)
            );

            exec($command);
            
            if (file_exists($dbBackupPath)) {
                $zip->addFile($dbBackupPath, 'database/' . $dbBackupName);
            }

            $zip->close();

            // Clean up temp database backup
            if (file_exists($dbBackupPath)) {
                unlink($dbBackupPath);
            }

            return response()->json([
                'success' => true,
                'message' => 'Tam sistem yedeği başarıyla oluşturuldu!',
                'filename' => $filename,
                'size' => filesize($zipPath),
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Yedekleme hatası: ' . $e->getMessage()
            ], 500);
        }
    }

    private function addDirectoryToZip($zip, $directory, $zipPath)
    {
        if (!is_dir($directory)) {
            return;
        }

        $files = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($directory),
            \RecursiveIteratorIterator::LEAVES_ONLY
        );

        foreach ($files as $file) {
            if (!$file->isDir()) {
                $filePath = $file->getRealPath();
                $relativePath = $zipPath . '/' . substr($filePath, strlen($directory) + 1);
                $zip->addFile($filePath, $relativePath);
            }
        }
    }

    public function download($filename)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $path = storage_path('app/backups/' . $filename);

        if (!file_exists($path)) {
            return Redirect::back()->with('error', 'Yedek dosyası bulunamadı!');
        }

        return response()->download($path);
    }

    public function delete($filename)
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $path = storage_path('app/backups/' . $filename);

        if (file_exists($path)) {
            unlink($path);
            return response()->json([
                'success' => true,
                'message' => 'Yedek dosyası silindi!'
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Dosya bulunamadı!'
        ], 404);
    }

    private function getBackupList()
    {
        $backupPath = storage_path('app/backups');
        
        if (!file_exists($backupPath)) {
            return [];
        }

        $files = scandir($backupPath);
        $backups = [];

        foreach ($files as $file) {
            if ($file === '.' || $file === '..') {
                continue;
            }

            $filePath = $backupPath . '/' . $file;
            $backups[] = [
                'name' => $file,
                'size' => filesize($filePath),
                'size_formatted' => $this->formatBytes(filesize($filePath)),
                'created_at' => date('Y-m-d H:i:s', filemtime($filePath)),
                'type' => strpos($file, 'database') !== false ? 'database' : 'full',
            ];
        }

        // Sort by creation date (newest first)
        usort($backups, function($a, $b) {
            return strtotime($b['created_at']) - strtotime($a['created_at']);
        });

        return $backups;
    }

    private function getDiskSpace()
    {
        $free = disk_free_space(storage_path());
        $total = disk_total_space(storage_path());
        $used = $total - $free;

        return [
            'free' => $this->formatBytes($free),
            'total' => $this->formatBytes($total),
            'used' => $this->formatBytes($used),
            'percentage' => round(($used / $total) * 100, 2),
        ];
    }

    private function formatBytes($bytes, $precision = 2)
    {
        $units = ['B', 'KB', 'MB', 'GB', 'TB'];
        $bytes = max($bytes, 0);
        $pow = floor(($bytes ? log($bytes) : 0) / log(1024));
        $pow = min($pow, count($units) - 1);
        $bytes /= pow(1024, $pow);

        return round($bytes, $precision) . ' ' . $units[$pow];
    }
}

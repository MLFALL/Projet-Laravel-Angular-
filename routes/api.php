<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\CommandeController;
use App\Http\Controllers\FactureController;
use App\Http\Controllers\ProduitController;
use App\Http\Controllers\PromotionController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

//Routes publiques
Route::get('produits', [ProduitController::class, 'index']);
Route::get('/produits/{id}', [ProduitController::class, 'show']);
Route::get('promotions', [PromotionController::class, 'index']);
Route::get('/promotions-public', [PromotionController::class, 'publicPromotions']);
Route::get('/produits-recents', [ProduitController::class, 'recents']);


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // ===================== ADMIN =====================
    Route::middleware(['auth:sanctum','role:admin'])->group(function () {
        Route::apiResource('users', UserController::class);        // gestion utilisateurs
        Route::apiResource('produits', ProduitController::class);  // gestion produits
        Route::apiResource('promotions', PromotionController::class);
        Route::apiResource('factures', FactureController::class);
        Route::get('chat', [ChatController::class, 'index']);      // voir tous les messages
        Route::post('chat/send', [ChatController::class, 'sendMessage']); // répondre
    });

    // ===================== EMPLOYE =====================
    Route::middleware(['auth:sanctum','role:employe'])->group(function () {
        Route::get('commandes', [CommandeController::class, 'index']);
        Route::patch('commandes/{commande}', [CommandeController::class, 'update']);
        Route::get('chat', [ChatController::class, 'index']);       // voir tous les messages
        Route::post('chat/send', [ChatController::class, 'sendMessage']); // répondre
    });

    // ===================== CLIENT =====================
    Route::middleware('role:public')->group(function () {
        // Commandes
        Route::post('commandes', [CommandeController::class, 'store']);
        Route::get('commandes', [CommandeController::class, 'myOrders']);
        Route::get('commandes/{commande}', [CommandeController::class, 'show']);

        // Factures
        Route::get('factures/{id}', [FactureController::class, 'show']);

        // Chat
        Route::get('chat/my', [ChatController::class, 'userMessages']);
        Route::post('chat/send', [ChatController::class, 'sendMessage']);

        // Notifications
        Route::get('/notifications', function (Request $request) {
            return $request->user()->notifications()->orderBy('created_at', 'desc')->get();
        });
        Route::post('/notifications/{id}/read', function (Request $request, $id) {
            $notification = $request->user()->notifications()->findOrFail($id);
            $notification->markAsRead();
            return $notification;
        });
    });

});

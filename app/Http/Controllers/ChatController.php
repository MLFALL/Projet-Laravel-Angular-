<?php

namespace App\Http\Controllers;

use App\Events\MessageSent;
use App\Models\Message;
use Illuminate\Http\Request;
use App\Services\AIChatService;
class ChatController extends Controller
{
    // Historique du chat global (admin/employé)
    public function index()
    {
        return Message::with('user')->orderBy('created_at', 'asc')->get();
    }

    // Historique du chat d’un utilisateur (public)
    // Historique des messages de l'utilisateur
    public function userMessages(Request $request)
    {
        return Message::with('user')
            ->where('user_id', $request->user()->id)
            ->orderBy('created_at', 'asc')
            ->get();
    }

    // Envoyer un message et obtenir la réponse IA
    public function sendMessage(Request $request, AIChatService $ai)
    {
        $request->validate([
            'contenu' => 'required|string'
        ]);

        $message = Message::create([
            'user_id' => $request->user()->id,
            'contenu' => $request->contenu
        ]);

        // Obtenir la réponse de l'IA
        $aiResponse = $ai->getResponse($request->contenu);

        // Optionnel : sauvegarder la réponse IA comme un "Message" de l'utilisateur système
        Message::create([
            'user_id' => 0, // ID = 0 pour le bot
            'contenu' => $aiResponse
        ]);

        return response()->json([
            'user_message' => $message,
            'ai_response' => $aiResponse
        ]);
    }
}

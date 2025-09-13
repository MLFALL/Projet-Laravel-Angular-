<?php

namespace App\Services;

use OpenAI;
use OpenAI\Client;

class AIChatService
{
    protected \OpenAI\Client $client;

    public function __construct()
    {
        $this->client = OpenAI::client(env('OPENAI_API_KEY'));
    }

    public function getResponse(string $message): string
    {
        $response = $this->client->chat()->create([
            'model' => 'gpt-4',
            'messages' => [
                ['role' => 'system', 'content' => 'Tu es un assistant pour conseiller les clients sur nos produits.'],
                ['role' => 'user', 'content' => $message]
            ],
        ]);

        return $response->choices[0]->message->content ?? "Désolé, pas de réponse.";
    }
}

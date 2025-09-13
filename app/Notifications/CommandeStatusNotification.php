<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class CommandeStatusNotification extends Notification
{
    use Queueable;
    private $commande;
    /**
     * CreateComponent a new notification instance.
     */
    public function __construct($commande) {
        $this->commande = $commande;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via($notifiable)
    {
        return ['mail', 'database'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail($notifiable) {
        return (new MailMessage)
            ->subject("Mise à jour de votre commande")
            ->line("Votre commande #{$this->commande->id} est maintenant : {$this->commande->statut}")
            ->action('Voir commande', url('/commandes/'.$this->commande->id));
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toDatabase($notifiable) {
        return [
            'commande_id' => $this->commande->id,
            'statut' => $this->commande->statut,
        ];
    }
}

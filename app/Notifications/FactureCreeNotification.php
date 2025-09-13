<?php

namespace App\Notifications;

use App\Models\Facture;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class FactureCreeNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    private $facture;

    public function __construct(Facture $facture)
    {
        $this->facture = $facture;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via($notifiable)
    {
        return ['mail', 'database']; // mail + stockage en DB
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail($notifiable)
    {
        return (new MailMessage)
            ->subject("Votre facture n°{$this->facture->id} est disponible")
            ->line("Votre facture pour la commande #{$this->facture->commande->id} a été générée.")
            ->action('Télécharger la facture', url('/factures/'.$this->facture->id.'/download'))
            ->line('Merci de votre confiance !');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toDatabase($notifiable)
    {
        return [
            'facture_id' => $this->facture->id,
            'commande_id' => $this->facture->commande->id,
        ];
    }
}

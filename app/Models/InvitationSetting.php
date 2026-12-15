<?php

namespace App\Models;

use Database\Factories\InvitationSettingFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InvitationSetting extends Model
{
    /** @use HasFactory<InvitationSettingFactory> */
    use HasFactory;

    public const DEFAULT_MESSAGE_TEMPLATE = "Kepada Yth.\nBapak/Ibu/Saudara/i\n{{nama_tamu}}\n\n"
        ."---\n\n"
        ."Assalamualaikum Warahmatullahi Wabarakatuh\n\n"
        ."Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i, teman sekaligus rekan, untuk menghadiri pernikahan kami pada Minggu 28 Maret 2027.\n\n"
        ."Berikut link undangan kami, untuk info lengkap dari acara, bisa kunjungi :\n\n"
        ."{{link_undangan}}\n\n"
        ."Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu.\n\n"
        ."Wassalamualaikum Warahmatullahi Wabarakatuh\n\n"
        ."Terima Kasih\n\n"
        ."Hormat kami,\n"
        .'Dotul & Rama';

    /** @var list<string> */
    protected $fillable = ['id', 'message_template', 'access_enabled', 'max_devices'];

    protected function casts(): array
    {
        return ['access_enabled' => 'boolean', 'max_devices' => 'integer'];
    }

    public static function current(): self
    {
        return static::query()->find(1) ?? new self([
            'message_template' => self::DEFAULT_MESSAGE_TEMPLATE,
            'access_enabled' => false,
            'max_devices' => 2,
        ]);
    }

    public static function messageTemplate(): string
    {
        return static::current()->message_template;
    }

    public static function renderMessage(string $template, string $guestName, string $invitationUrl): string
    {
        return strtr($template, [
            '{{nama_tamu}}' => "*{$guestName}*",
            '{{link_undangan}}' => $invitationUrl,
        ]);
    }
}

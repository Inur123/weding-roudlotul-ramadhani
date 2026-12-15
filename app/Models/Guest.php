<?php

namespace App\Models;

use Database\Factories\GuestFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property Carbon|null $opened_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Guest extends Model
{
    /** @use HasFactory<GuestFactory> */
    use HasFactory;

    /** @var list<string> */
    protected $fillable = [
        'name',
        'slug',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['opened_at' => 'datetime'];
    }

    protected static function booted(): void
    {
        static::creating(function (Guest $guest): void {
            if (empty($guest->slug)) {
                $guest->slug = static::generateUniqueSlug($guest->name);
            }
        });
    }

    public static function generateUniqueSlug(string $name): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $count = 2;

        while (static::query()->where('slug', $slug)->exists()) {
            $slug = "{$base}-{$count}";
            $count++;
        }

        return $slug;
    }

    public function getInvitationUrl(): string
    {
        return route('undangan', [
            'to' => $this->slug,
        ]);
    }

    public function markOpened(): void
    {
        static::query()
            ->whereKey($this->getKey())
            ->whereNull('opened_at')
            ->update(['opened_at' => now()]);
    }

    public function getShareMessage(?string $template = null): string
    {
        return InvitationSetting::renderMessage(
            $template ?? InvitationSetting::messageTemplate(),
            $this->name,
            $this->getInvitationUrl(),
        );
    }

    public function getWhatsappShareUrl(?string $template = null): string
    {
        $encodedMessage = rawurlencode($this->getShareMessage($template));

        return "https://api.whatsapp.com/send?text={$encodedMessage}";
    }
}

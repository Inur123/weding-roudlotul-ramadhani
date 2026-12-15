<?php

namespace Database\Factories;

use App\Models\InvitationSetting;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<InvitationSetting>
 */
class InvitationSettingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'message_template' => InvitationSetting::DEFAULT_MESSAGE_TEMPLATE,
            'access_enabled' => false,
            'max_devices' => 2,
        ];
    }
}

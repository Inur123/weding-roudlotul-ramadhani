<?php

namespace Database\Seeders;

use App\Models\InvitationSetting;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class InvitationSettingSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        InvitationSetting::query()->firstOrCreate(
            ['id' => 1],
            ['message_template' => InvitationSetting::DEFAULT_MESSAGE_TEMPLATE],
        );
    }
}

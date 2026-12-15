<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('guests', function (Blueprint $table) {
            $table->timestamp('opened_at')->nullable();
        });

        DB::table('guest_devices')
            ->select('guest_id')
            ->selectRaw('MIN(created_at) as first_opened_at')
            ->groupBy('guest_id')
            ->orderBy('guest_id')
            ->chunk(500, function ($openings): void {
                foreach ($openings as $opening) {
                    DB::table('guests')
                        ->where('id', $opening->guest_id)
                        ->update(['opened_at' => $opening->first_opened_at]);
                }
            });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('guests', function (Blueprint $table) {
            $table->dropColumn('opened_at');
        });
    }
};

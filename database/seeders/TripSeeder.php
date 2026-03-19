<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Trip;

class TripSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $destinations = ['Davao', 'Manila', 'Cebu', 'Bohol', 'Palawan'];

        foreach ($destinations as $destination) {
            Trip::factory()->count(10)->create([
                'destination' => $destination
            ]);
}
    }
}

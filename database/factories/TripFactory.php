<?php

namespace Database\Factories;

use App\Models\Trip;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Trip>
 */
class TripFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'destination' => $this->faker->city(),
            'distance' => $this->faker->numberBetween(10, 500),
            'cost' => $this->faker->randomFloat(2, 500, 5000),

        ];
    }
}

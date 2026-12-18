<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;

class InvestmentPlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        if (!Schema::hasTable('investment_plans')) {
            return;
        }

        // Delete all existing plans to avoid duplicates
        \App\Models\InvestmentPlan::query()->delete();

        $plans = [
            [
                'name' => 'Starter',
                'category' => 'Investment Tier',
                'description' => 'Start your investment journey with $500 and earn 6% daily returns for 30 days.',
                'amount' => 500,
                'interest_rate' => 6.0,
                'duration_days' => 30,
                'return_type' => 'daily',
                'is_active' => true,
            ],
            [
                'name' => 'Growth',
                'category' => 'Investment Tier',
                'description' => 'Scale your investments with $1,500 and earn 6% daily returns for 30 days.',
                'amount' => 1500,
                'interest_rate' => 6.0,
                'duration_days' => 30,
                'return_type' => 'daily',
                'is_active' => true,
            ],
            [
                'name' => 'Premium',
                'category' => 'Investment Tier',
                'description' => 'Maximize your returns with $2,000 and earn 6% daily returns for 30 days.',
                'amount' => 2000,
                'interest_rate' => 6.0,
                'duration_days' => 30,
                'return_type' => 'daily',
                'is_active' => true,
            ],
        ];

        foreach ($plans as $plan) {
            \App\Models\InvestmentPlan::create($plan);
        }
    }
}

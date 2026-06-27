<?php

namespace App\Actions\Category;

use App\Models\Category;

class IndexAction
{
    public function execute(): \Illuminate\Database\Eloquent\Collection
    {
        return Category::active()->orderBy('name')->get();
    }
}

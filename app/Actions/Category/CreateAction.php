<?php

namespace App\Actions\Category;

use App\Models\Category;

class CreateAction
{
    public function execute(array $data): Category
    {
        return Category::create($data);
    }
}

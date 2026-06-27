<?php

namespace App\Actions\Category;

use App\Models\Category;

class ShowAction
{
    public function execute(int $id): Category
    {
        return Category::active()->findOrFail($id);
    }
}

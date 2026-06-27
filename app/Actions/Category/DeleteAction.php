<?php

namespace App\Actions\Category;

use App\Models\Category;

class DeleteAction
{
    public function execute(int $id): void
    {
        $category = Category::findOrFail($id);
        $category->delete();
    }
}

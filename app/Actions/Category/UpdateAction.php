<?php

namespace App\Actions\Category;

use App\Models\Category;

class UpdateAction
{
    public function execute(int $id, array $data): Category
    {
        $category = Category::findOrFail($id);
        $category->update($data);
        return $category->fresh();
    }
}

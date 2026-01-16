<?php

namespace App\Application\Validator;

use App\Application\DTO\Request\CreateReviewRequest;

class ReviewValidator
{
    public function validate(CreateReviewRequest $request): array
    {
        $errors = [];

        if (empty($request->book_id) || $request->book_id <= 0) {
            $errors['book_id'] = 'Book ID is required and must be positive';
        }

        if (empty($request->rating) || $request->rating < 1 || $request->rating > 5) {
            $errors['rating'] = 'Rating must be between 1 and 5';
        }

        if (empty($request->comment)) {
            $errors['comment'] = 'Comment is required';
        }

        if (strlen(trim($request->comment)) < 10) {
            $errors['comment'] = 'Comment must be at least 10 characters';
        }

        if (strlen(trim($request->comment)) > 500) {
            $errors['comment'] = 'Comment must not exceed 500 characters';
        }

        if (empty($request->author)) {
            $errors['author'] = 'Author name is required';
        }

        if (strlen(trim($request->author)) > 100) {
            $errors['author'] = 'Author name must not exceed 100 characters';
        }

        return $errors;
    }
}

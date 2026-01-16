<?php

namespace App\Application\Validator;

use App\Domain\ValueObject\ISBN;

class BookValidator
{
    public function validateISBN(string $isbn): array
    {
        $errors = [];

        try {
            new ISBN($isbn);
        } catch (\Exception $e) {
            $errors['isbn'] = $e->getMessage();
        }

        return $errors;
    }

    public function validateTitle(string $title): array
    {
        $errors = [];

        if (empty(trim($title))) {
            $errors['title'] = 'Title is required';
        }

        if (strlen(trim($title)) > 255) {
            $errors['title'] = 'Title must not exceed 255 characters';
        }

        return $errors;
    }

    public function validateAuthor(string $author): array
    {
        $errors = [];

        if (empty(trim($author))) {
            $errors['author'] = 'Author is required';
        }

        if (strlen(trim($author)) > 100) {
            $errors['author'] = 'Author must not exceed 100 characters';
        }

        return $errors;
    }
}

<?php

namespace App\Domain\Repository;

use App\Domain\Entity\Book;

interface IBookRepository
{
    public function findById(int $id): ?Book;

    public function findAll(): array;

    public function search(string $query, int $page = 1, int $limit = 20): array;

    public function save(Book $book): void;

    public function delete(Book $book): void;
}

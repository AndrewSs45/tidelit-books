<?php

namespace App\Domain\Repository;

use App\Domain\Entity\Review;

interface IReviewRepository
{
    public function findById(int $id): ?Review;

    public function findByBook(int $bookId): array;

    public function findAll(): array;

    public function save(Review $review): void;

    public function delete(Review $review): void;
}

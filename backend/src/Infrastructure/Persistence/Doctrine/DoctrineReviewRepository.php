<?php

namespace App\Infrastructure\Persistence\Doctrine;

use App\Domain\Entity\Review;
use App\Domain\Repository\IReviewRepository;
use Doctrine\ORM\EntityManagerInterface;

class DoctrineReviewRepository implements IReviewRepository
{
    public function __construct(
        private EntityManagerInterface $entityManager
    ) {
    }

    public function findById(int $id): ?Review
    {
        return $this->entityManager->getRepository(Review::class)->find($id);
    }

    public function findByBook(int $bookId): array
    {
        return $this->entityManager->getRepository(Review::class)->findBy(
            ['book' => $bookId],
            ['createdAt' => 'DESC']
        );
    }

    public function findAll(): array
    {
        return $this->entityManager->getRepository(Review::class)->findAll();
    }

    public function save(Review $review): void
    {
        $this->entityManager->persist($review);
        $this->entityManager->flush();
    }

    public function delete(Review $review): void
    {
        $this->entityManager->remove($review);
        $this->entityManager->flush();
    }
}

<?php

namespace App\Infrastructure\Persistence\Doctrine;

use App\Domain\Entity\Book;
use App\Domain\Repository\IBookRepository;
use Doctrine\ORM\EntityManagerInterface;

class DoctrineBookRepository implements IBookRepository
{
    public function __construct(
        private EntityManagerInterface $entityManager
    ) {
    }

    public function findById(int $id): ?Book
    {
        return $this->entityManager->getRepository(Book::class)->find($id);
    }

    public function findAll(): array
    {
        return $this->entityManager->getRepository(Book::class)->findAll();
    }

    public function save(Book $book): void
    {
        $this->entityManager->persist($book);
        $this->entityManager->flush();
    }

    public function delete(Book $book): void
    {
        $this->entityManager->remove($book);
        $this->entityManager->flush();
    }
}

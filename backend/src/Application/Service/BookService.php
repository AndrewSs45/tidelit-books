<?php

namespace App\Application\Service;

use App\Domain\Repository\IBookRepository;
use App\Application\DTO\Response\BookDTO;

class BookService
{
    public function __construct(
        private IBookRepository $bookRepository
    ) {
    }

    public function getAllBooks(): array
    {
        $books = $this->bookRepository->findAll();
        $bookDTOs = [];

        foreach ($books as $book) {
            $bookDTOs[] = new BookDTO(
                $book->getId(),
                $book->getIsbn()->getValue(),
                $book->getTitle(),
                $book->getAuthor(),
                $book->getDescription(),
                $book->getCoverUrl(),
                $book->getAverageRating(),
                $book->getReviewCount(),
                $book->getViewCount(),
                $book->getCreatedAt(),
                $book->getUpdatedAt()
            );
        }

        return $bookDTOs;
    }

    public function getBookById(int $id): ?BookDTO
    {
        $book = $this->bookRepository->findById($id);

        if (!$book) {
            return null;
        }

        return new BookDTO(
            $book->getId(),
            $book->getIsbn()->getValue(),
            $book->getTitle(),
            $book->getAuthor(),
            $book->getDescription(),
            $book->getCoverUrl(),
            $book->getAverageRating(),
            $book->getReviewCount(),
            $book->getViewCount(),
            $book->getCreatedAt(),
            $book->getUpdatedAt()
        );
    }

    public function searchBooks(string $query): array
    {
        $allBooks = $this->getAllBooks();
        $query = strtolower($query);

        return array_filter($allBooks, function (BookDTO $book) use ($query) {
            return strpos(strtolower($book->title), $query) !== false ||
                   strpos(strtolower($book->author), $query) !== false ||
                   strpos(strtolower($book->isbn), $query) !== false;
        });
    }

    public function incrementViewCount(int $bookId): void
    {
        $book = $this->bookRepository->findById($bookId);

        if ($book) {
            $book->incrementViewCount();
            $this->bookRepository->save($book);
        }
    }
}

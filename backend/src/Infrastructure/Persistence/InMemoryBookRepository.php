<?php

namespace App\Infrastructure\Persistence;

use App\Domain\Entity\Book;
use App\Domain\ValueObject\ISBN;
use App\Domain\Repository\IBookRepository;
use DateTime;

class InMemoryBookRepository implements IBookRepository
{
    /** @var Book[] */
    private array $books = [];

    public function __construct()
    {
        // Seed with a sample book (valid ISBN13)
        $isbn = new ISBN('9783161484100');
        $book = new Book($isbn, 'Example Book', 'Jane Doe', 'Sample book description', null);

        // set private id via reflection
        $ref = new \ReflectionObject($book);
        if ($ref->hasProperty('id')) {
            $prop = $ref->getProperty('id');
            $prop->setAccessible(true);
            $prop->setValue($book, 1);
        }

        $this->books[] = $book;
    }

    public function findById(int $id): ?Book
    {
        foreach ($this->books as $book) {
            $ref = new \ReflectionObject($book);
            $prop = $ref->getProperty('id');
            $prop->setAccessible(true);
            if ($prop->getValue($book) === $id) {
                return $book;
            }
        }
        return null;
    }

    public function findAll(): array
    {
        return $this->books;
    }

    public function save(Book $book): void
    {
        $this->books[] = $book;
    }

    public function delete(Book $book): void
    {
        foreach ($this->books as $i => $b) {
            if ($b === $book) {
                unset($this->books[$i]);
                break;
            }
        }
    }

    public function search(string $query, int $page = 1, int $limit = 20): array
    {
        $query = strtolower($query);
        $filtered = array_filter($this->books, function (Book $book) use ($query) {
            return strpos(strtolower($book->getTitle()), $query) !== false ||
                   strpos(strtolower($book->getAuthor()), $query) !== false ||
                   strpos(strtolower($book->getIsbn()->getValue()), $query) !== false;
        });

        return array_slice(array_values($filtered), ($page - 1) * $limit, $limit);
    }
}

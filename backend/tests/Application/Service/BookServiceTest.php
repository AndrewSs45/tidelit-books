<?php

namespace App\Tests\Application\Service;

use App\Application\Service\BookService;
use App\Domain\Entity\Book;
use App\Domain\Repository\IBookRepository;
use PHPUnit\Framework\TestCase;

class BookServiceTest extends TestCase
{
    private IBookRepository $bookRepository;
    private BookService $bookService;

    protected function setUp(): void
    {
        $this->bookRepository = $this->createMock(IBookRepository::class);
        $this->bookService = new BookService($this->bookRepository);
    }

    public function testGetAllBooksReturnsArray(): void
    {
        $this->bookRepository
            ->method('findAll')
            ->willReturn([]);

        $books = $this->bookService->getAllBooks();

        $this->assertIsArray($books);
    }
}

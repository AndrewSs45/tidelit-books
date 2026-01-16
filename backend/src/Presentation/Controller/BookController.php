<?php

namespace App\Presentation\Controller;

use App\Application\Service\BookService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api/books', methods: ['GET'])]
class BookController extends AbstractController
{
    public function __construct(
        private BookService $bookService
    ) {
    }

    #[Route('', methods: ['GET'])]
    public function listBooks(Request $request): JsonResponse
    {
        try {
            $search = $request->query->get('search', '');
            
            if ($search) {
                $books = $this->bookService->searchBooks($search);
            } else {
                $books = $this->bookService->getAllBooks();
            }

            $data = array_map(fn($book) => $book->toArray(), $books);

            return $this->json([
                'success' => true,
                'data' => $data,
                'count' => count($data),
            ]);
        } catch (\Exception $e) {
            return $this->json([
                'success' => false,
                'message' => 'Error fetching books',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    #[Route('/{id}', methods: ['GET'])]
    public function getBook(int $id): JsonResponse
    {
        try {
            // Increment view count
            $this->bookService->incrementViewCount($id);

            $book = $this->bookService->getBookById($id);

            if (!$book) {
                return $this->json([
                    'success' => false,
                    'message' => 'Book not found',
                ], 404);
            }

            return $this->json([
                'success' => true,
                'data' => $book->toArray(),
            ]);
        } catch (\Exception $e) {
            return $this->json([
                'success' => false,
                'message' => 'Error fetching book',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}

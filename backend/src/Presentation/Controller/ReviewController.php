<?php

namespace App\Presentation\Controller;

use App\Application\Service\ReviewService;
use App\Application\Validator\ReviewValidator;
use App\Application\DTO\Request\CreateReviewRequest;
use Psr\Log\LoggerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use App\Domain\Exception\BookNotFoundException;

#[Route('/api/reviews')]
class ReviewController extends AbstractController
{
    public function __construct(
        private ReviewService $reviewService,
        private ReviewValidator $reviewValidator,
        private LoggerInterface $logger
    ) {
    }

    #[Route('', methods: ['GET'])]
    public function listReviews(): JsonResponse
    {
        try {
            $reviews = $this->reviewService->getAllReviews();
            $data = array_map(fn($review) => $review->toArray(), $reviews);

            return $this->json([
                'success' => true,
                'data' => $data,
                'count' => count($data),
            ]);
        } catch (\Exception $e) {
            $this->logger->error($e->getMessage(), ['exception' => $e]);
            return $this->json([
                'success' => false,
                'message' => 'Error fetching reviews',
            ], 500);
        }
    }

    #[Route('', methods: ['POST'])]
    public function createReview(Request $request): JsonResponse
    {
        try {
            $data = json_decode($request->getContent(), true);

            if (!$data) {
                return $this->json([
                    'success' => false,
                    'message' => 'Invalid JSON',
                ], 400);
            }

            $createReviewRequest = new CreateReviewRequest(
                $data['book_id'] ?? null,
                $data['rating'] ?? null,
                $data['comment'] ?? '',
                $data['author'] ?? ''
            );

            $errors = $this->reviewValidator->validate($createReviewRequest);

            if (!empty($errors)) {
                return $this->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $errors,
                ], 422);
            }

            $reviewDTO = $this->reviewService->createReview($createReviewRequest);

            return $this->json([
                'success' => true,
                'message' => 'Review created successfully',
                'data' => $reviewDTO->toArray(),
            ], 201);
        } catch (BookNotFoundException $e) {
            $this->logger->warning($e->getMessage(), ['exception' => $e]);
            return $this->json([
                'success' => false,
                'message' => 'Book not found',
            ], 404);
        } catch (\Exception $e) {
            $this->logger->error($e->getMessage(), ['exception' => $e]);
            return $this->json([
                'success' => false,
                'message' => 'Error creating review',
            ], 500);
        }
    }

    #[Route('/{id}', methods: ['GET'])]
    public function getReview(int $id): JsonResponse
    {
        try {
            $review = $this->reviewService->getReviewById($id);

            if (!$review) {
                return $this->json([
                    'success' => false,
                    'message' => 'Review not found',
                ], 404);
            }

            return $this->json([
                'success' => true,
                'data' => $review->toArray(),
            ]);
        } catch (\Exception $e) {
            $this->logger->error($e->getMessage(), ['exception' => $e]);
            return $this->json([
                'success' => false,
                'message' => 'Error fetching review',
            ], 500);
        }
    }

    #[Route('/book/{bookId}', methods: ['GET'])]
    public function getBookReviews(int $bookId): JsonResponse
    {
        try {
            $reviews = $this->reviewService->getBookReviews($bookId);
            $data = array_map(fn($review) => $review->toArray(), $reviews);

            return $this->json([
                'success' => true,
                'data' => $data,
                'count' => count($data),
            ]);
        } catch (\Exception $e) {
            $this->logger->error($e->getMessage(), ['exception' => $e]);
            return $this->json([
                'success' => false,
                'message' => 'Error fetching reviews',
            ], 500);
        }
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function deleteReview(int $id): JsonResponse
    {
        try {
            $review = $this->reviewService->getReviewById($id);

            if (!$review) {
                return $this->json([
                    'success' => false,
                    'message' => 'Review not found',
                ], 404);
            }

            $this->reviewService->deleteReview($id);

            return $this->json([
                'success' => true,
                'message' => 'Review deleted successfully',
            ], 200);
        } catch (\Exception $e) {
            $this->logger->error($e->getMessage(), ['exception' => $e]);
            return $this->json([
                'success' => false,
                'message' => 'Error deleting review',
            ], 500);
        }
    }
}

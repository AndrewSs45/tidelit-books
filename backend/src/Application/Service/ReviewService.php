<?php

namespace App\Application\Service;

use App\Domain\Repository\IBookRepository;
use App\Domain\Repository\IReviewRepository;
use App\Domain\Entity\Review;
use App\Domain\ValueObject\Rating;
use App\Domain\ValueObject\ReviewComment;
use App\Application\DTO\Request\CreateReviewRequest;
use App\Application\DTO\Response\ReviewDTO;
use App\Domain\Exception\BookNotFoundException;

class ReviewService
{
    public function __construct(
        private IBookRepository $bookRepository,
        private IReviewRepository $reviewRepository
    ) {
    }

    public function createReview(CreateReviewRequest $request): ReviewDTO
    {
        $book = $this->bookRepository->findById($request->book_id);

        if (!$book) {
            throw new BookNotFoundException(
                sprintf('Book with ID %d not found', $request->book_id)
            );
        }

        $rating = new Rating($request->rating);
        $comment = new ReviewComment($request->comment);

        $review = new Review(
            $book,
            $rating,
            $comment,
            trim($request->author)
        );

        $this->reviewRepository->save($review);

        return new ReviewDTO(
            $review->getId(),
            $review->getBook()->getId(),
            $review->getRating()->getValue(),
            $review->getComment()->getValue(),
            $review->getAuthor(),
            $review->getCreatedAt(),
            $review->getUpdatedAt()
        );
    }

    public function getBookReviews(int $bookId): array
    {
        $reviews = $this->reviewRepository->findByBook($bookId);
        $reviewDTOs = [];

        foreach ($reviews as $review) {
            $reviewDTOs[] = new ReviewDTO(
                $review->getId(),
                $review->getBook()->getId(),
                $review->getRating()->getValue(),
                $review->getComment()->getValue(),
                $review->getAuthor(),
                $review->getCreatedAt(),
                $review->getUpdatedAt()
            );
        }

        return $reviewDTOs;
    }

    public function getReviewById(int $id): ?ReviewDTO
    {
        $review = $this->reviewRepository->findById($id);

        if (!$review) {
            return null;
        }

        return new ReviewDTO(
            $review->getId(),
            $review->getBook()->getId(),
            $review->getRating()->getValue(),
            $review->getComment()->getValue(),
            $review->getAuthor(),
            $review->getCreatedAt(),
            $review->getUpdatedAt()
        );
    }

    public function getAllReviews(): array
    {
        $reviews = $this->reviewRepository->findAll();
        $reviewDTOs = [];

        foreach ($reviews as $review) {
            $reviewDTOs[] = new ReviewDTO(
                $review->getId(),
                $review->getBook()->getId(),
                $review->getRating()->getValue(),
                $review->getComment()->getValue(),
                $review->getAuthor(),
                $review->getCreatedAt(),
                $review->getUpdatedAt()
            );
        }

        return $reviewDTOs;
    }

    public function deleteReview(int $id): void
    {
        $review = $this->reviewRepository->findById($id);

        if ($review) {
            $this->reviewRepository->delete($review);
        }
    }
}

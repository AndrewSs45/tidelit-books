<?php

namespace App\Infrastructure\Persistence;

use App\Domain\Entity\Review;
use App\Domain\Entity\Book;
use App\Domain\ValueObject\Rating;
use App\Domain\ValueObject\ReviewComment;
use App\Domain\Repository\IReviewRepository;

class FileReviewRepository implements IReviewRepository
{
    private string $filePath;

    public function __construct(string $projectDir = null)
    {
        $projectDir = $projectDir ?: dirname(__DIR__, 3);
        // prefer a writable temp file to avoid permission issues in container
        $tmp = sys_get_temp_dir();
        $this->filePath = $tmp . '/tidelit_reviews.json';
        if (!file_exists($this->filePath)) {
            @file_put_contents($this->filePath, json_encode([]));
            @chmod($this->filePath, 0666);
        }
    }

    /** @return Review[] */
    private function readAll(): array
    {
        $data = @file_get_contents($this->filePath);
        if (!$data) {
            return [];
        }
        $items = json_decode($data, true) ?: [];
        $reviews = [];
        foreach ($items as $item) {
            $reviews[] = $this->hydrateReview($item);
        }
        return $reviews;
    }

    private function writeAll(array $reviewsData): void
    {
        file_put_contents($this->filePath, json_encode($reviewsData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
    }

    private function hydrateReview(array $item): Review
    {
        $book = new Book(
            new \App\Domain\ValueObject\ISBN($item['book']['isbn'] ?? '0000000000000'),
            $item['book']['title'] ?? 'Unknown',
            $item['book']['author'] ?? 'Unknown',
            $item['book']['description'] ?? '',
            $item['book']['coverUrl'] ?? null
        );
        // set book id
        $ref = new \ReflectionObject($book);
        if ($ref->hasProperty('id')) {
            $p = $ref->getProperty('id');
            $p->setAccessible(true);
            $p->setValue($book, $item['book']['id'] ?? 0);
        }

        $rating = new Rating($item['rating']);
        $comment = new ReviewComment($item['comment']);

        $review = new Review($book, $rating, $comment, $item['author'] ?? '');

        $refR = new \ReflectionObject($review);
        if ($refR->hasProperty('id')) {
            $p = $refR->getProperty('id');
            $p->setAccessible(true);
            $p->setValue($review, $item['id']);
        }

        if ($refR->hasProperty('createdAt') && isset($item['createdAt'])) {
            $p = $refR->getProperty('createdAt');
            $p->setAccessible(true);
            $p->setValue($review, new \DateTime($item['createdAt']));
        }
        if ($refR->hasProperty('updatedAt') && isset($item['updatedAt'])) {
            $p = $refR->getProperty('updatedAt');
            $p->setAccessible(true);
            $p->setValue($review, new \DateTime($item['updatedAt']));
        }

        return $review;
    }

    public function findById(int $id): ?Review
    {
        $all = $this->readAll();
        foreach ($all as $r) {
            $ref = new \ReflectionObject($r);
            $p = $ref->getProperty('id');
            $p->setAccessible(true);
            if ($p->getValue($r) === $id) {
                return $r;
            }
        }
        return null;
    }

    public function findByBook(int $bookId): array
    {
        $out = [];
        $all = $this->readAll();
        foreach ($all as $r) {
            $ref = new \ReflectionObject($r);
            $p = $ref->getProperty('book');
            $p->setAccessible(true);
            $book = $p->getValue($r);
            $bRef = new \ReflectionObject($book);
            $bp = $bRef->getProperty('id');
            $bp->setAccessible(true);
            if ($bp->getValue($book) === $bookId) {
                $out[] = $r;
            }
        }
        return $out;
    }

    public function findAll(): array
    {
        return $this->readAll();
    }

    public function save(Review $review): void
    {
        // read existing data
        $data = @file_get_contents($this->filePath);
        $items = json_decode($data, true) ?: [];

        // compute next id
        $max = 0;
        foreach ($items as $it) {
            if (isset($it['id']) && $it['id'] > $max) $max = $it['id'];
        }
        $nextId = $max + 1;

        $rRef = new \ReflectionObject($review);
        $idProp = $rRef->getProperty('id');
        $idProp->setAccessible(true);
        $currentId = null;
        if (method_exists($idProp, 'isInitialized')) {
            if ($idProp->isInitialized($review)) {
                $currentId = $idProp->getValue($review);
            }
        } else {
            try {
                $currentId = $idProp->getValue($review);
            } catch (\Throwable $e) {
                $currentId = null;
            }
        }
        if (empty($currentId)) {
            $idProp->setValue($review, $nextId);
        }

        // build array representation
        $bookRef = $rRef->getProperty('book');
        $bookRef->setAccessible(true);
        $book = $bookRef->getValue($review);
        $bRef = new \ReflectionObject($book);
        $bIdProp = $bRef->getProperty('id');
        $bIdProp->setAccessible(true);
        $bookId = $bIdProp->getValue($book) ?: 0;
        $isbn = null;
        try {
            $isbnProp = $bRef->getProperty('isbn');
            $isbnProp->setAccessible(true);
            $isbnObj = $isbnProp->getValue($book);
            $isbn = (string)$isbnObj;
        } catch (\ReflectionException $e) {
            $isbn = '0000000000000';
        }

        $ratingProp = $rRef->getProperty('rating');
        $ratingProp->setAccessible(true);
        $ratingObj = $ratingProp->getValue($review);

        $commentProp = $rRef->getProperty('comment');
        $commentProp->setAccessible(true);
        $commentObj = $commentProp->getValue($review);

        $authorProp = $rRef->getProperty('author');
        $authorProp->setAccessible(true);
        $author = $authorProp->getValue($review);

        $createdAtProp = $rRef->getProperty('createdAt');
        $createdAtProp->setAccessible(true);
        $createdAt = $createdAtProp->getValue($review);

        $updatedAtProp = $rRef->getProperty('updatedAt');
        $updatedAtProp->setAccessible(true);
        $updatedAt = $updatedAtProp->getValue($review);

        $items[] = [
            'id' => $idProp->getValue($review),
            'book' => [
                'id' => $bookId,
                'isbn' => $isbn,
                'title' => method_exists($book, 'getTitle') ? $book->getTitle() : null,
                'author' => method_exists($book, 'getAuthor') ? $book->getAuthor() : null,
                'description' => method_exists($book, 'getDescription') ? $book->getDescription() : null,
                'coverUrl' => method_exists($book, 'getCoverUrl') ? $book->getCoverUrl() : null,
            ],
            'rating' => method_exists($ratingObj, 'getValue') ? $ratingObj->getValue() : (int)$ratingObj,
            'comment' => method_exists($commentObj, 'getValue') ? $commentObj->getValue() : (string)$commentObj,
            'author' => $author,
            'createdAt' => $createdAt instanceof \DateTime ? $createdAt->format('Y-m-d H:i:s') : null,
            'updatedAt' => $updatedAt instanceof \DateTime ? $updatedAt->format('Y-m-d H:i:s') : null,
        ];

        $this->writeAll($items);
    }

    public function delete(Review $review): void
    {
        $items = json_decode(@file_get_contents($this->filePath), true) ?: [];
        $out = [];
        foreach ($items as $it) {
            if ($it['id'] !== $review->getId()) {
                $out[] = $it;
            }
        }
        $this->writeAll($out);
    }
}

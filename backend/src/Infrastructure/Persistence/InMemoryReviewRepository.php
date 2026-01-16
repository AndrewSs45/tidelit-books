<?php

namespace App\Infrastructure\Persistence;

use App\Domain\Entity\Review;
use App\Domain\Repository\IReviewRepository;

class InMemoryReviewRepository implements IReviewRepository
{
    /** @var Review[] */
    private array $reviews = [];

    public function __construct()
    {
        // empty
    }

    public function findById(int $id): ?Review
    {
        foreach ($this->reviews as $review) {
            $ref = new \ReflectionObject($review);
            $prop = $ref->getProperty('id');
            $prop->setAccessible(true);
            $value = null;
            if (method_exists($prop, 'isInitialized')) {
                if ($prop->isInitialized($review)) {
                    $value = $prop->getValue($review);
                }
            } else {
                try {
                    $value = $prop->getValue($review);
                } catch (\ReflectionException $e) {
                    $value = null;
                }
            }

            if ($value === $id) {
                return $review;
            }
        }
        return null;
    }

    public function findByBook(int $bookId): array
    {
        $out = [];
        foreach ($this->reviews as $review) {
            $ref = new \ReflectionObject($review);
            $bookProp = $ref->getProperty('book');
            $bookProp->setAccessible(true);
            $book = $bookProp->getValue($review);
            $bookRef = new \ReflectionObject($book);
            $bookIdProp = $bookRef->getProperty('id');
            $bookIdProp->setAccessible(true);
            $bookValue = null;
            if (method_exists($bookIdProp, 'isInitialized')) {
                if ($bookIdProp->isInitialized($book)) {
                    $bookValue = $bookIdProp->getValue($book);
                }
            } else {
                try {
                    $bookValue = $bookIdProp->getValue($book);
                } catch (\ReflectionException $e) {
                    $bookValue = null;
                }
            }

            if ($bookValue === $bookId) {
                $out[] = $review;
            }
        }
        return $out;
    }

    public function findAll(): array
    {
        return $this->reviews;
    }

    public function save(Review $review): void
    {
        // assign id if not set
        $ref = new \ReflectionObject($review);
        if ($ref->hasProperty('id')) {
            $prop = $ref->getProperty('id');
            $prop->setAccessible(true);
            $current = null;
            if (method_exists($prop, 'isInitialized')) {
                if ($prop->isInitialized($review)) {
                    $current = $prop->getValue($review);
                }
            } else {
                try {
                    $current = $prop->getValue($review);
                } catch (\ReflectionException $e) {
                    $current = null;
                }
            }

            if (empty($current)) {
                $prop->setValue($review, count($this->reviews) + 1);
            }
        }
        $this->reviews[] = $review;
    }

    public function delete(Review $review): void
    {
        foreach ($this->reviews as $i => $r) {
            if ($r === $review) {
                unset($this->reviews[$i]);
                break;
            }
        }
    }
}

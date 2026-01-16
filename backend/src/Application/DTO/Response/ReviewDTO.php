<?php

namespace App\Application\DTO\Response;

use DateTime;

class ReviewDTO
{
    public int $id;
    public int $bookId;
    public int $rating;
    public string $comment;
    public string $author;
    public DateTime $createdAt;
    public DateTime $updatedAt;

    public function __construct(
        int $id,
        int $bookId,
        int $rating,
        string $comment,
        string $author,
        DateTime $createdAt,
        DateTime $updatedAt
    ) {
        $this->id = $id;
        $this->bookId = $bookId;
        $this->rating = $rating;
        $this->comment = $comment;
        $this->author = $author;
        $this->createdAt = $createdAt;
        $this->updatedAt = $updatedAt;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'bookId' => $this->bookId,
            'rating' => $this->rating,
            'comment' => $this->comment,
            'author' => $this->author,
            'createdAt' => $this->createdAt->format('Y-m-d H:i:s'),
            'updatedAt' => $this->updatedAt->format('Y-m-d H:i:s'),
        ];
    }
}

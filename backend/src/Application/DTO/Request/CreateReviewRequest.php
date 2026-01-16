<?php

namespace App\Application\DTO\Request;

class CreateReviewRequest
{
    public int $book_id;
    public int $rating;
    public string $comment;
    public string $author;

    public function __construct(
        int $book_id,
        int $rating,
        string $comment,
        string $author
    ) {
        $this->book_id = $book_id;
        $this->rating = $rating;
        $this->comment = $comment;
        $this->author = $author;
    }
}

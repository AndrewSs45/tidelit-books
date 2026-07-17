<?php

namespace App\Domain\Entity;

use App\Domain\ValueObject\Rating;
use App\Domain\ValueObject\ReviewComment;
use Doctrine\ORM\Mapping as ORM;
use DateTime;

#[ORM\Entity]
#[ORM\Table(name: 'review')]
#[ORM\Index(name: 'review_book_idx', columns: ['book_id'])]
#[ORM\Index(name: 'review_created_idx', columns: ['created_at'])]
class Review
{
    private int $id;
    private Book $book;
    private Rating $rating;
    private ReviewComment $comment;
    private string $author;
    private DateTime $createdAt;
    private DateTime $updatedAt;

    public function __construct(
        Book $book,
        Rating $rating,
        ReviewComment $comment,
        string $author
    ) {
        $this->book = $book;
        $this->rating = $rating;
        $this->comment = $comment;
        $this->author = $author;
        $this->createdAt = new DateTime();
        $this->updatedAt = new DateTime();
    }

    public function getId(): int
    {
        return $this->id;
    }

    public function getBook(): Book
    {
        return $this->book;
    }

    public function setBook(Book $book): self
    {
        $this->book = $book;
        return $this;
    }

    public function getRating(): Rating
    {
        return $this->rating;
    }

    public function getComment(): ReviewComment
    {
        return $this->comment;
    }

    public function getAuthor(): string
    {
        return $this->author;
    }

    public function getCreatedAt(): DateTime
    {
        return $this->createdAt;
    }

    public function getUpdatedAt(): DateTime
    {
        return $this->updatedAt;
    }

    public function setUpdatedAt(DateTime $updatedAt): self
    {
        $this->updatedAt = $updatedAt;
        return $this;
    }
}

<?php

namespace App\Application\DTO\Response;

use DateTime;

class BookDTO
{
    public int $id;
    public string $isbn;
    public string $title;
    public string $author;
    public string $description;
    public ?string $coverUrl;
    public float $averageRating;
    public int $reviewCount;
    public int $viewCount;
    public DateTime $createdAt;
    public DateTime $updatedAt;

    public function __construct(
        int $id,
        string $isbn,
        string $title,
        string $author,
        string $description,
        ?string $coverUrl,
        float $averageRating,
        int $reviewCount,
        int $viewCount,
        DateTime $createdAt,
        DateTime $updatedAt
    ) {
        $this->id = $id;
        $this->isbn = $isbn;
        $this->title = $title;
        $this->author = $author;
        $this->description = $description;
        $this->coverUrl = $coverUrl;
        $this->averageRating = $averageRating;
        $this->reviewCount = $reviewCount;
        $this->viewCount = $viewCount;
        $this->createdAt = $createdAt;
        $this->updatedAt = $updatedAt;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'isbn' => $this->isbn,
            'title' => $this->title,
            'author' => $this->author,
            'description' => $this->description,
            'coverUrl' => $this->coverUrl,
            'averageRating' => $this->averageRating,
            'reviewCount' => $this->reviewCount,
            'viewCount' => $this->viewCount,
            'createdAt' => $this->createdAt->format('Y-m-d H:i:s'),
            'updatedAt' => $this->updatedAt->format('Y-m-d H:i:s'),
        ];
    }
}

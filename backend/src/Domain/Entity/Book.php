<?php

namespace App\Domain\Entity;

use App\Domain\ValueObject\ISBN;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use DateTime;

#[ORM\Entity]
#[ORM\Table(name: 'book')]
#[ORM\Index(name: 'search_idx', columns: ['title'])]
class Book
{
    private int $id;
    private ISBN $isbn;
    private string $title;
    private string $author;
    private string $description;
    private ?string $coverUrl;
    private int $viewCount = 0;
    private Collection $reviews;
    private DateTime $createdAt;
    private DateTime $updatedAt;

    public function __construct(
        ISBN $isbn,
        string $title,
        string $author,
        string $description,
        ?string $coverUrl = null
    ) {
        $this->isbn = $isbn;
        $this->title = $title;
        $this->author = $author;
        $this->description = $description;
        $this->coverUrl = $coverUrl;
        $this->reviews = new ArrayCollection();
        $this->createdAt = new DateTime();
        $this->updatedAt = new DateTime();
    }

    public function getId(): int
    {
        return $this->id;
    }

    public function getIsbn(): ISBN
    {
        return $this->isbn;
    }

    public function getTitle(): string
    {
        return $this->title;
    }

    public function getAuthor(): string
    {
        return $this->author;
    }

    public function getDescription(): string
    {
        return $this->description;
    }

    public function getCoverUrl(): ?string
    {
        return $this->coverUrl;
    }

    public function getReviews(): Collection
    {
        return $this->reviews;
    }

    public function addReview(Review $review): self
    {
        if (!$this->reviews->contains($review)) {
            $this->reviews->add($review);
            $review->setBook($this);
        }
        return $this;
    }

    public function removeReview(Review $review): self
    {
        $this->reviews->removeElement($review);
        return $this;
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

    public function getViewCount(): int
    {
        return $this->viewCount;
    }

    public function setViewCount(int $viewCount): self
    {
        $this->viewCount = $viewCount;
        return $this;
    }

    public function incrementViewCount(): self
    {
        $this->viewCount++;
        return $this;
    }

    public function getAverageRating(): float
    {
        if ($this->reviews->isEmpty()) {
            return 0.0;
        }

        $sum = 0;
        foreach ($this->reviews as $review) {
            $sum += $review->getRating()->getValue();
        }

        return round($sum / $this->reviews->count(), 2);
    }

    public function getReviewCount(): int
    {
        return $this->reviews->count();
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'isbn' => $this->isbn->getValue(),
            'title' => $this->title,
            'author' => $this->author,
            'description' => $this->description,
            'coverUrl' => $this->coverUrl,
            'averageRating' => $this->getAverageRating(),
            'reviewCount' => $this->getReviewCount(),
            'viewCount' => $this->viewCount,
            'createdAt' => $this->createdAt->format('Y-m-d\TH:i:s\Z'),
            'updatedAt' => $this->updatedAt->format('Y-m-d\TH:i:s\Z'),
        ];
    }
}

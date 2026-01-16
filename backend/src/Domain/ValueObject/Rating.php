<?php

namespace App\Domain\ValueObject;

use App\Domain\Exception\InvalidRatingException;

final class Rating
{
    private int $value;

    public function __construct(int $value)
    {
        if ($value < 1 || $value > 5) {
            throw new InvalidRatingException(sprintf('Rating must be between 1 and 5, got %d', $value));
        }
        $this->value = $value;
    }

    public function getValue(): int
    {
        return $this->value;
    }

    public function __toString(): string
    {
        return (string)$this->value;
    }
}

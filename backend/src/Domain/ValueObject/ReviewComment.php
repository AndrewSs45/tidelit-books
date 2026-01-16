<?php

namespace App\Domain\ValueObject;

use App\Domain\Exception\InvalidCommentException;

final class ReviewComment
{
    private string $value;

    public function __construct(string $value)
    {
        $length = strlen(trim($value));
        
        if ($length < 10 || $length > 500) {
            throw new InvalidCommentException(
                sprintf('Comment must be between 10 and 500 characters, got %d', $length)
            );
        }
        
        $this->value = trim($value);
    }

    public function getValue(): string
    {
        return $this->value;
    }

    public function __toString(): string
    {
        return $this->value;
    }
}

<?php

namespace App\Domain\ValueObject;

use App\Domain\Exception\InvalidISBNException;

final class ISBN
{
    private string $value;

    public function __construct(string $value)
    {
        if (!$this->isValid($value)) {
            throw new InvalidISBNException(sprintf('Invalid ISBN format: %s', $value));
        }
        $this->value = $value;
    }

    private function isValid(string $isbn): bool
    {
        $isbn = str_replace(['-', ' '], '', $isbn);
        
        if (strlen($isbn) === 10) {
            return $this->isValidISBN10($isbn);
        }
        
        if (strlen($isbn) === 13) {
            return $this->isValidISBN13($isbn);
        }
        
        return false;
    }

    private function isValidISBN10(string $isbn): bool
    {
        if (!ctype_digit($isbn)) {
            return false;
        }
        
        $sum = 0;
        for ($i = 0; $i < 10; $i++) {
            $sum += (int)$isbn[$i] * (10 - $i);
        }
        
        return $sum % 11 === 0;
    }

    private function isValidISBN13(string $isbn): bool
    {
        if (!ctype_digit($isbn)) {
            return false;
        }
        
        $sum = 0;
        for ($i = 0; $i < 13; $i++) {
            $sum += (int)$isbn[$i] * ($i % 2 === 0 ? 1 : 3);
        }
        
        return $sum % 10 === 0;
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

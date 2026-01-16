<?php

namespace App\Application\DTO\Response;

class BookListDTO
{
    public bool $success;
    public array $data;
    public int $count;
    public ?string $message;

    public function __construct(
        bool $success,
        array $data,
        int $count,
        ?string $message = null
    ) {
        $this->success = $success;
        $this->data = $data;
        $this->count = $count;
        $this->message = $message;
    }

    public function toArray(): array
    {
        return [
            'success' => $this->success,
            'data' => $this->data,
            'count' => $this->count,
            'message' => $this->message,
        ];
    }
}

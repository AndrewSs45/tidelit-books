<?php

namespace App\Application\DTO\Request;

class ListBooksRequest
{
    public ?string $search = null;
    public ?string $author = null;
    public int $limit = 50;
    public int $offset = 0;

    public function __construct(
        ?string $search = null,
        ?string $author = null,
        int $limit = 50,
        int $offset = 0
    ) {
        $this->search = $search;
        $this->author = $author;
        $this->limit = $limit;
        $this->offset = $offset;
    }
}

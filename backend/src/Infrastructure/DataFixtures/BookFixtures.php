<?php

namespace App\Infrastructure\DataFixtures;

use App\Domain\Entity\Book;
use App\Domain\ValueObject\ISBN;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class BookFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $books = [
            [
                'isbn' => '978-0-06-112008-4',
                'title' => 'To Kill a Mockingbird',
                'author' => 'Harper Lee',
                'description' => 'A gripping tale of racial injustice and childhood innocence in the American South.',
                'coverUrl' => 'https://covers.example.com/mockingbird.jpg',
            ],
            [
                'isbn' => '978-0-14-028329-7',
                'title' => '1984',
                'author' => 'George Orwell',
                'description' => 'A dystopian novel depicting a totalitarian society under constant surveillance.',
                'coverUrl' => 'https://covers.example.com/1984.jpg',
            ],
            [
                'isbn' => '978-0-486-27557-7',
                'title' => 'Pride and Prejudice',
                'author' => 'Jane Austen',
                'description' => 'A romantic novel about marriage, social class, and personal growth in Regency England.',
                'coverUrl' => 'https://covers.example.com/pride.jpg',
            ],
            [
                'isbn' => '978-0-7432-7356-5',
                'title' => 'The Great Gatsby',
                'author' => 'F. Scott Fitzgerald',
                'description' => 'A tragedy about the American Dream, wealth, and love in the Jazz Age.',
                'coverUrl' => 'https://covers.example.com/gatsby.jpg',
            ],
            [
                'isbn' => '978-0-451-52494-2',
                'title' => 'Crime and Punishment',
                'author' => 'Fyodor Dostoevsky',
                'description' => 'A psychological novel exploring morality, guilt, and redemption in 19th century Russia.',
                'coverUrl' => 'https://covers.example.com/crime.jpg',
            ],
        ];

        foreach ($books as $bookData) {
            $isbn = new ISBN($bookData['isbn']);
            $book = new Book(
                $isbn,
                $bookData['title'],
                $bookData['author'],
                $bookData['description'],
                $bookData['coverUrl']
            );
            $manager->persist($book);
            $this->setReference('book_' . strtolower(str_replace(' ', '_', $bookData['title'])), $book);
        }

        $manager->flush();
    }
}

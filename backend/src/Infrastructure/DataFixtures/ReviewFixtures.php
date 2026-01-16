<?php

namespace App\Infrastructure\DataFixtures;

use App\Domain\Entity\Review;
use App\Domain\ValueObject\Rating;
use App\Domain\ValueObject\ReviewComment;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Common\DataFixtures\DependentFixtureInterface;
use Doctrine\Persistence\ObjectManager;

class ReviewFixtures extends Fixture implements DependentFixtureInterface
{
    public function load(ObjectManager $manager): void
    {
        $reviews = [
            [
                'book' => 'book_to_kill_a_mockingbird',
                'rating' => 5,
                'comment' => 'Absolutely brilliant and thought-provoking. Harper Lee masterfully portrays the complexities of racial injustice.',
                'author' => 'John Reader',
            ],
            [
                'book' => 'book_to_kill_a_mockingbird',
                'rating' => 4,
                'comment' => 'A classic that everyone should read. The story is compelling and the characters are memorable and well-developed.',
                'author' => 'Jane Writer',
            ],
            [
                'book' => 'book_1984',
                'rating' => 5,
                'comment' => 'A chilling and powerful dystopia that feels increasingly relevant. Orwell\'s vision of totalitarianism is terrifyingly accurate.',
                'author' => 'Alex Thinker',
            ],
            [
                'book' => 'book_pride_and_prejudice',
                'rating' => 4,
                'comment' => 'Austen\'s wit and social commentary are as sharp as ever. Elizabeth Bennet is an unforgettable protagonist.',
                'author' => 'Emma Bookworm',
            ],
            [
                'book' => 'book_the_great_gatsby',
                'rating' => 5,
                'comment' => 'A masterpiece of American literature. Fitzgerald captures the decadence and disillusionment of the Jazz Age perfectly.',
                'author' => 'David Literary',
            ],
        ];

        foreach ($reviews as $reviewData) {
            $book = $this->getReference($reviewData['book']);
            $rating = new Rating($reviewData['rating']);
            $comment = new ReviewComment($reviewData['comment']);

            $review = new Review(
                $book,
                $rating,
                $comment,
                $reviewData['author']
            );

            $manager->persist($review);
        }

        $manager->flush();
    }

    public function getDependencies(): array
    {
        return [
            BookFixtures::class,
        ];
    }
}

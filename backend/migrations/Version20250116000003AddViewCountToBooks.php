<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250116000003AddViewCountToBooks extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add view_count column to books table';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE books ADD COLUMN view_count INT NOT NULL DEFAULT 0');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE books DROP COLUMN view_count');
    }
}

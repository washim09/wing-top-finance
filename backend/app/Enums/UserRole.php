<?php

namespace App\Enums;

enum UserRole: string
{
    case SUPER_ADMIN = 'super_admin';
    case ADMIN = 'admin';
    case CONTENT_MANAGER = 'content_manager';
    case SALES_EXECUTIVE = 'sales_executive';

    public function label(): string
    {
        return match ($this) {
            self::SUPER_ADMIN => 'Super Admin',
            self::ADMIN => 'Admin',
            self::CONTENT_MANAGER => 'Content Manager',
            self::SALES_EXECUTIVE => 'Sales Executive',
        };
    }
}

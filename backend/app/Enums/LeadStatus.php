<?php

namespace App\Enums;

enum LeadStatus: string
{
    case NEW = 'new';
    case CONTACTED = 'contacted';
    case IN_PROGRESS = 'in_progress';
    case DOCUMENTS_PENDING = 'documents_pending';
    case APPROVED = 'approved';
    case REJECTED = 'rejected';
    case DISBURSED = 'disbursed';
    case CLOSED = 'closed';

    public function label(): string
    {
        return match ($this) {
            self::NEW => 'New',
            self::CONTACTED => 'Contacted',
            self::IN_PROGRESS => 'In Progress',
            self::DOCUMENTS_PENDING => 'Documents Pending',
            self::APPROVED => 'Approved',
            self::REJECTED => 'Rejected',
            self::DISBURSED => 'Disbursed',
            self::CLOSED => 'Closed',
        };
    }

    public function color(): string
    {
        return match ($this) {
            self::NEW => '#2563EB',
            self::CONTACTED => '#7C3AED',
            self::IN_PROGRESS => '#F59E0B',
            self::DOCUMENTS_PENDING => '#D97706',
            self::APPROVED => '#10B981',
            self::REJECTED => '#EF4444',
            self::DISBURSED => '#22C55E',
            self::CLOSED => '#6B7280',
        };
    }
}

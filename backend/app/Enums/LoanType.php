<?php

namespace App\Enums;

enum LoanType: string
{
    case PERSONAL = 'personal-loan';
    case BUSINESS = 'business-loan';
    case HOME = 'home-loan';
    case CAR = 'car-loan';
    case LOAN_AGAINST_PROPERTY = 'loan-against-property';

    public function label(): string
    {
        return match ($this) {
            self::PERSONAL => 'Personal Loan',
            self::BUSINESS => 'Business Loan',
            self::HOME => 'Home Loan',
            self::CAR => 'Car Loan',
            self::LOAN_AGAINST_PROPERTY => 'Loan Against Property',
        };
    }
}

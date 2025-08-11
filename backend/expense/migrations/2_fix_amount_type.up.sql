-- Migration to ensure amount is stored as BIGINT (cents)
-- This migration handles existing data by converting any decimal amounts to cents
UPDATE expenses SET amount = ROUND(amount * 100) WHERE amount < 1000000;

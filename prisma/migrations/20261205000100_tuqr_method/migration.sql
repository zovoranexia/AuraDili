-- TuQR: sixth payment method (QR wallet, verified manually like T-Pay / Mosan).
-- The PaymentMethodConfig row itself is created by the seed (npm run db:seed, runs on every container start).
ALTER TYPE "PaymentMethodKey" ADD VALUE IF NOT EXISTS 'TUQR';

-- Display order is now BANK_BNCTL, ATM_BNCTL, TUQR (3), MOSAN (4), TPAY (5), COD (6).
-- Only rows still on the old seeded positions are moved, so an order the shop owner customised stays as is.
UPDATE "PaymentMethodConfig" SET "sortOrder" = 6 WHERE "key" = 'COD' AND "sortOrder" = 5;
UPDATE "PaymentMethodConfig" SET "sortOrder" = 5 WHERE "key" = 'TPAY' AND "sortOrder" = 3;

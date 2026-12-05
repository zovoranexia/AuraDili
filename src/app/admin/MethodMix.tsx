import { formatUSD } from '@/lib/money';
import { HBars } from '@/components/admin/charts';

const COLORS: Record<string, string> = { BANK_BNCTL: '#14263F', ATM_BNCTL: '#2F4A73', TUQR: '#C9A56A', MOSAN: '#D9A78E', TPAY: '#8A6A3E', COD: '#6B7A90' };

/** Payment-method breakdown: share of paid revenue per method (BNCTL bank vs ATM vs TuQR vs Mosan vs T-Pay vs COD). */
export function MethodMix({ rows, orderLabel, revenueLabel, empty }: {
  rows: { key: string; label: string; orders: number; revenueCents: number }[]; orderLabel: string; revenueLabel: string; empty: string;
}) {
  const total = rows.reduce((s, r) => s + r.revenueCents, 0);
  return (
    <div>
      <HBars empty={empty} rows={rows.map((r) => ({
        label: r.label, value: r.revenueCents || r.orders / 1000, display: formatUSD(r.revenueCents),
        sub: `${r.orders} ${orderLabel}${total ? ` · ${Math.round((r.revenueCents / total) * 100)}%` : ''}`, color: COLORS[r.key],
      }))} />
      {total > 0 && <p className="mt-3 text-[11px] text-taupe">{revenueLabel}: {formatUSD(total)}</p>}
    </div>
  );
}

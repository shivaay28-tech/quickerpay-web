'use client'

import type { ReactNode } from 'react'
import { Check, Landmark, Loader2 } from 'lucide-react'
import type { PaymentMethod } from '@quickerpay/shared-types'
import { UpiIcon, UsdtIcon } from './PaymentMethodCard'

/** Fixed card order, so a card never moves when the payer switches. */
const METHOD_ORDER: PaymentMethod[] = ['UPI', 'MANUAL_BANK', 'USDT_TRC20']

const ICON_SIZE = 'h-8 w-8 shrink-0 md:h-10 md:w-10'

const METHOD_CARD: Record<PaymentMethod, { title: string; caption: ReactNode; icon: ReactNode }> = {
  UPI: {
    title: 'UPI',
    caption: 'Any UPI app',
    icon: <UpiIcon className={ICON_SIZE} />,
  },
  MANUAL_BANK: {
    title: 'Bank Transfer',
    caption: (
      <>
        IMPS · NEFT<span className="hidden md:inline"> · RTGS</span>
      </>
    ),
    icon: (
      <span className={`${ICON_SIZE} flex items-center justify-center rounded-lg bg-qp-accent text-white md:rounded-[10px]`}>
        <Landmark className="h-5 w-5 md:h-6 md:w-6" strokeWidth={2.2} aria-hidden />
      </span>
    ),
  },
  USDT_TRC20: {
    title: 'USDT',
    caption: 'TRC20',
    icon: <UsdtIcon className={ICON_SIZE} />,
  },
}

interface PaymentMethodPickerProps {
  current: PaymentMethod
  /** Methods the payer can switch to. The current one is always shown as selected. */
  switchable: PaymentMethod[]
  loadingMethod: PaymentMethod | null
  disabled: boolean
  onSelect: (method: PaymentMethod) => void
}

/** Method cards above the payment details: a row on phones, a list beside the details from `md`. */
export function PaymentMethodPicker({
  current,
  switchable,
  loadingMethod,
  disabled,
  onSelect,
}: PaymentMethodPickerProps) {
  const methods = METHOD_ORDER.filter((method) => method === current || switchable.includes(method))

  return (
    <section aria-labelledby="pay-method-heading">
      <h2 id="pay-method-heading" className="mb-2.5 text-xs font-bold text-qp-ink-2">
        Choose how to pay
      </h2>
      <div
        className={`grid gap-2 md:grid-cols-1 md:gap-2.5 ${methods.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}
      >
        {methods.map((method) => {
          const card = METHOD_CARD[method]
          const isCurrent = method === current
          const isLoading = method === loadingMethod
          const marked = isLoading || (isCurrent && loadingMethod === null)
          return (
            <button
              key={method}
              type="button"
              aria-pressed={isCurrent}
              aria-busy={isLoading}
              disabled={disabled}
              onClick={() => {
                if (!isCurrent) onSelect(method)
              }}
              className={`relative flex min-w-0 flex-col items-center gap-1.5 rounded-xl border-2 px-0.5 py-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--qp-primary-ring)] disabled:cursor-not-allowed md:flex-row md:gap-3 md:p-3 md:text-left ${
                marked
                  ? 'border-qp-primary bg-qp-primary-light'
                  : 'border-qp-border-dark bg-qp-card hover:bg-qp-muted disabled:opacity-60'
              }`}
            >
              {card.icon}
              <span className="min-w-0 md:flex-1">
                <span className="block whitespace-nowrap text-[11px] font-bold leading-4 text-qp-ink min-[360px]:text-[13px] md:text-[15px] md:leading-5">
                  {card.title}
                </span>
                <span className="mt-0.5 block whitespace-nowrap text-[11px] font-medium leading-[13px] text-qp-subtle md:mt-0 md:text-xs">
                  {isLoading ? 'Switching…' : card.caption}
                </span>
              </span>
              <span
                aria-hidden
                className={`absolute -right-1.5 -top-2 h-5 w-5 items-center justify-center rounded-full md:static md:h-[22px] md:w-[22px] md:shrink-0 ${
                  marked ? 'flex bg-qp-primary text-white' : 'hidden border-2 border-qp-border-dark bg-qp-card md:flex'
                }`}
              >
                {isLoading ? (
                  <Loader2 className="h-3 w-3 animate-spin" strokeWidth={3} />
                ) : marked ? (
                  <Check className="h-3 w-3" strokeWidth={3.5} />
                ) : null}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

import { forwardRef, useId } from 'react'
import {
  CircleCheck,
  CircleDashed,
  CircleX,
  Info,
  SearchX,
  TriangleAlert,
  X,
} from 'lucide-react'

const BADGE_ICONS = {
  neutral: CircleDashed,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleX,
}

const BTN_ICON_PX = {
  xs: 14,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  icon: 16,
}

/**
 * Mirrors G:\Cw\saffron-skylark\code\components\ui\button.tsx
 * Variants: primary | secondary | outline | ghost | destructive | link
 * Sizes: xs (24) | sm (28) | md (32) | lg (36) | xl (40) | icon (32)
 */
export const TqButton = forwardRef(function TqButton(
  {
    variant = 'primary',
    size = 'sm',
    loading = false,
    leftIcon: Left,
    rightIcon: Right,
    forceState = '',
    disabled = false,
    className = '',
    children,
    type = 'button',
    onClick,
    ...props
  },
  ref,
) {
  const iconSize = BTN_ICON_PX[size] || 14
  const stateCls =
    forceState === 'hover'
      ? 'is-hover'
      : forceState === 'active'
        ? 'is-active'
        : forceState === 'focus'
          ? 'is-focus'
          : forceState === 'disabled'
            ? 'is-disabled'
            : ''
  const cls = ['tq-btn', `v-${variant}`, `sz-${size}`, stateCls, className].filter(Boolean).join(' ')

  return (
    <button
      ref={ref}
      type={type}
      className={cls}
      disabled={disabled || forceState === 'disabled'}
      aria-busy={loading || undefined}
      onClick={loading ? (e) => e.preventDefault() : onClick}
      {...props}
    >
      {loading ? <span className="tq-spinner" aria-hidden="true" /> : Left ? <Left size={iconSize} aria-hidden="true" /> : null}
      {children}
      {Right && !loading ? <Right size={iconSize} aria-hidden="true" /> : null}
    </button>
  )
})

/**
 * Mirrors G:\Cw\saffron-skylark\code\components\ui\badge.tsx
 * Tones: neutral | info | success | warning | error
 * Variants: soft | outline | solid
 * Sizes: sm (20) | md (24) | lg (28)
 */
export function TqBadge({
  tone = 'neutral',
  variant = 'soft',
  size = 'md',
  icon = false,
  onRemove,
  className = '',
  children,
  ...props
}) {
  const Icon = BADGE_ICONS[tone] || CircleDashed
  const cls = ['tq-badge', `t-${tone}`, `v-${variant}`, `sz-${size}`, onRemove ? 'has-rm' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={cls} {...props}>
      {icon && <Icon size={12} aria-hidden="true" />}
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          className="tq-badge-rm"
          onClick={onRemove}
          aria-label={`Remove ${typeof children === 'string' ? children : 'tag'}`}
        >
          <X size={12} aria-hidden="true" />
        </button>
      )}
    </span>
  )
}

/**
 * Mirrors G:\Cw\saffron-skylark\code\components\ui\field.tsx & input.tsx
 * Sizes: sm (28) | md (32) | lg (36)
 */
export function TqField({
  label,
  description,
  error,
  success,
  required = false,
  disabled = false,
  size = 'sm',
  leading,
  trailing,
  forceState = '',
  className = '',
  inputProps = {},
}) {
  const id = useId()
  const msg = error ?? success ?? description
  const msgId = msg ? `${id}-msg` : undefined
  const isInvalid = Boolean(error) || forceState === 'invalid'
  const isDisabled = disabled || forceState === 'disabled'
  const isReadOnly = Boolean(inputProps.readOnly) || forceState === 'readonly'
  const inputCls = [
    'tq-input',
    `sz-${size}`,
    leading ? 'has-lead' : '',
    trailing ? 'has-trail' : '',
    forceState === 'focus' ? 'is-focus' : '',
    isInvalid ? 'is-invalid' : '',
    isReadOnly ? 'is-readonly' : '',
    isDisabled ? 'is-disabled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={`tq-field ${className}`}>
      {label && (
        <label htmlFor={id} className={`tq-field-label ${isDisabled ? 'is-disabled' : ''}`}>
          {label}
          {required && <span className="tq-field-req" aria-hidden="true"> *</span>}
        </label>
      )}
      <div className="tq-input-box">
        {leading && <span className="tq-input-lead" aria-hidden="true">{leading}</span>}
        <input
          id={id}
          disabled={isDisabled}
          readOnly={isReadOnly}
          aria-invalid={isInvalid || undefined}
          aria-describedby={msgId}
          className={inputCls}
          {...inputProps}
        />
        {trailing && <span className="tq-input-trail">{trailing}</span>}
      </div>
      {msg && (
        <p id={msgId} className={`tq-field-msg ${error ? 'is-error' : success ? 'is-success' : ''}`}>
          {error && <CircleX size={14} aria-hidden="true" />}
          {success && !error && <CircleCheck size={14} aria-hidden="true" />}
          <span>{msg}</span>
        </p>
      )}
    </div>
  )
}

/**
 * Mirrors G:\Cw\saffron-skylark\code\components\ui\empty-state.tsx
 */
export function TqEmptyState({ title, description, action }) {
  return (
    <div className="tq-empty">
      <span className="tq-empty-icon" aria-hidden="true">
        <SearchX size={28} strokeWidth={1.5} />
      </span>
      <h4>{title}</h4>
      {description && <p>{description}</p>}
      {action}
    </div>
  )
}

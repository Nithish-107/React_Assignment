import React from 'react'
import { cn } from '../utils/classnames'

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'onChange'> {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  helperText?: string
  errorMessage?: string
  invalid?: boolean
  variant?: 'filled' | 'outlined' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  clearable?: boolean
  passwordToggle?: boolean
  id?: string
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(function InputField(
  {
    value,
    onChange,
    label,
    placeholder,
    helperText,
    errorMessage,
    disabled,
    invalid,
    variant = 'filled',
    size = 'md',
    loading = false,
    clearable = false,
    passwordToggle = false,
    id,
    type = 'text',
    className,
    ...rest
  },
  ref
) {
  const [localType, setLocalType] = React.useState(type)
  const uid = React.useId()
  const inputId = id ?? `input-${uid}`
  const helpId = helperText || errorMessage ? `${inputId}-help` : undefined
  const showError = invalid || !!errorMessage

  React.useEffect(() => { setLocalType(type) }, [type])

  const sizeClasses = {
    sm: 'text-sm h-10 px-4 rounded-xl',
    md: 'text-base h-12 px-5 rounded-2xl',
    lg: 'text-lg h-14 px-6 rounded-[1.75rem]',
  }[size]

  const baseWrap =
    'relative flex items-center transition-all focus-within:ring-2 focus-within:ring-indigo-500/70 focus-within:shadow-soft'

  const variantClasses = {
    filled: cn(
      'border bg-white/90 dark:bg-slate-900/90 backdrop-blur',
      showError ? 'border-rose-500 focus-within:ring-rose-500' : 'border-slate-400 dark:border-slate-600'
    ),
    outlined: cn(
      'border bg-transparent',
      showError ? 'border-rose-500 focus-within:ring-rose-500' : 'border-slate-400 dark:border-slate-600'
    ),
    ghost: cn(
      'border border-transparent bg-transparent',
      showError ? 'focus-within:ring-rose-500' : 'focus-within:ring-indigo-500/80'
    ),
  }[variant]

  const inputBase =
    'w-full appearance-none outline-none bg-transparent placeholder:text-gray-800 dark:placeholder:text-gray-200 disabled:opacity-70 disabled:cursor-not-allowed text-gray-900 dark:text-gray-100'

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-green-900 dark:text-white-100"
        >
          {label}
        </label>
      )}

      <div className={cn(baseWrap, sizeClasses, variantClasses)}>
        <input
          id={inputId}
          ref={ref}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={localType}
          disabled={disabled}
          aria-invalid={showError || undefined}
          aria-describedby={helpId}
          className={inputBase}
          {...rest}
        />

        {loading && (
          <svg
            aria-hidden
            className="absolute right-3 animate-spin h-5 w-5 text-gray-900 dark:text-gray-100"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
        )}

        {!loading && clearable && !!value && (
          <button
            type="button"
            aria-label="Clear input"
            className="absolute right-2 rounded-lg px-2.5 py-1 text-xs text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700"
            onClick={(e) => {
              e.preventDefault()
              const target = { target: { value: '' } } as unknown as React.ChangeEvent<HTMLInputElement>
              onChange?.(target)
            }}
          >
            Clear
          </button>
        )}

        {!loading && passwordToggle && (type === 'password' || localType === 'password' || localType === 'text') && (
          <button
            type="button"
            aria-label={localType === 'password' ? 'Show password' : 'Hide password'}
            className="absolute right-2 rounded-lg px-2.5 py-1 text-xs text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700"
            onClick={(e) => {
              e.preventDefault()
              setLocalType((t) => (t === 'password' ? 'text' : 'password'))
            }}
          >
            {localType === 'password' ? 'Show' : 'Hide'}
          </button>
        )}
      </div>

      {(helperText || errorMessage) && (
        <p
          id={helpId}
          className={cn(
            'mt-1.5 text-xs',
            showError ? 'text-rose-600 dark:text-rose-400' : 'text-gray-900 dark:text-gray-300'
          )}
        >
          {showError ? errorMessage || helperText : helperText}
        </p>
      )}
    </div>
  )
})

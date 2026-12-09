'use client'

import type { ReactNode } from 'react'

import { frFR } from '@clerk/localizations'
import { ClerkProvider as BaseClerkProvider } from '@clerk/nextjs'
import { useMemo } from 'react'

type ClerkProviderProps = {
  children: ReactNode
  locale?: string
}

export const ClerkProvider = ({
  children,
  locale = 'en',
}: ClerkProviderProps) => {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  const localization = locale === 'fr' ? frFR : undefined

  const appearance = useMemo(
    () => ({
      baseTheme: undefined,
      cssLayerName: 'clerk', // Ensure Clerk is compatible with Tailwind CSS v4
      elements: {
        // Main container styling
        card: '!bg-surface !border !border-border !rounded-lg !shadow-lg',
        headerTitle: '!text-text !font-semibold !text-xl',
        headerSubtitle: '!text-text-muted !text-base',

        // Form elements - using !important to override Clerk defaults
        formButtonPrimary:
          '!rounded !border !font-medium !transition-all !duration-200 !border-primary !bg-primary !text-background hover:!bg-primary-hover !text-base !text-center',
        formFieldInput:
          '!bg-background !border !border-border !rounded !px-3 !py-2 !text-text focus:!outline-none focus:!border-primary focus:!ring-2 focus:!ring-primary/30 !transition-all !duration-200 placeholder:!text-text-muted',
        formFieldLabel: '!text-text-muted !font-medium !text-sm !mb-2',
        formFieldInputShowPasswordButton:
          '!text-text-muted hover:!text-text !transition-colors',

        // Social buttons
        socialButtonsBlockButton:
          '!rounded !border !font-medium !transition-all !duration-200 !border-border !bg-background !text-text hover:!bg-border !px-4 !py-2 !text-sm !text-center',
        socialButtonsBlockButtonText: '!font-medium !text-text',

        // Divider
        dividerLine: '!bg-border',
        dividerText: '!text-text-muted !font-medium',

        // Footer
        footerActionText: '!text-text-muted',
        footerActionLink:
          '!text-primary hover:!text-primary-hover !font-medium hover:!underline !transition-colors',

        // Identity preview
        identityPreviewText: '!text-text-muted',
        identityPreviewEditButton:
          '!text-primary hover:!text-primary-hover !transition-colors',

        // Form resend button
        formResendCodeLink:
          '!text-primary hover:!text-primary-hover !font-medium hover:!underline !transition-colors',

        // Alert styling
        alert:
          '!bg-background !border !border-border !text-text-muted !rounded !p-3',
        alertText: '!text-text-muted',

        // Modal styling
        modalBackdrop: '!bg-ink/60 !backdrop-blur-sm',
        modalContent:
          '!bg-surface !border !border-border !rounded-lg !shadow-lg',

        // Form field wrapper
        formField: '!space-y-2',

        // Error messages
        formFieldErrorText: '!text-red-700 !text-sm',

        // Success messages
        formFieldSuccessText: '!text-green-700 !text-sm',

        // Additional input styling
        input:
          '!bg-background !border !border-border !rounded !px-3 !py-2 !text-text focus:!outline-none focus:!border-primary focus:!ring-2 focus:!ring-primary/30 !transition-all !duration-200',
      },
      variables: {
        colorPrimary: 'var(--color-primary)',
        colorText: 'var(--color-text)',
        colorTextSecondary: 'var(--color-text-muted)',
        colorBackground: 'var(--color-surface)',
        colorInputBackground: 'var(--color-background)',
        colorInputText: 'var(--color-text)',
        borderRadius: '0.375rem', // rounded
        fontFamily: 'var(--font-sans)',
      },
    }),
    []
  )

  // Skip ClerkProvider when no publishable key is configured
  if (!publishableKey) {
    return <>{children}</>
  }

  return (
    <BaseClerkProvider
      publishableKey={publishableKey}
      localization={localization}
      appearance={appearance}
      signInUrl='/'
      signUpUrl='/'
      signInFallbackRedirectUrl='/profile'
      signUpFallbackRedirectUrl='/profile'
      afterSignOutUrl='/'
    >
      {children}
    </BaseClerkProvider>
  )
}

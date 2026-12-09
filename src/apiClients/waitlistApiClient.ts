import gql from 'graphql-tag'

import { useJoinWaitlistMutation } from '@/graphql/generated/graphql'

// GraphQL Operations
export const JOIN_WAITLIST = gql`
  mutation JoinWaitlist($input: JoinWaitlistInput!) {
    joinWaitlist(input: $input) {
      id
      email
      launchCode
      createdAt
      confirmationSent
    }
  }
`

// Hooks for components
export const useJoinWaitlist = (): ReturnType<typeof useJoinWaitlistMutation> =>
  useJoinWaitlistMutation()

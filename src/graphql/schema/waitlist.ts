import { Field, ID, InputType, ObjectType } from 'type-graphql'

@InputType('JoinWaitlistInput')
export class JoinWaitlistInput {
  @Field(() => String)
  email!: string

  @Field(() => Boolean)
  consent!: boolean

  @Field(() => String)
  sourcePage!: string

  @Field(() => String, {
    nullable: true,
    description: 'Honeypot: real visitors never fill this in',
  })
  website?: string
}

@ObjectType('WaitlistSignup')
export class WaitlistSignup {
  @Field(() => ID)
  id!: string

  @Field(() => String)
  email!: string

  @Field(() => String, {
    nullable: true,
    description:
      'Only set for a new signup; repeat signups get it by email instead',
  })
  launchCode?: string

  @Field(() => String)
  createdAt!: string

  @Field(() => Boolean, {
    description: 'True when the confirmation email went out',
  })
  confirmationSent!: boolean
}

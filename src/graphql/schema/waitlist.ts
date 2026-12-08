import { Field, ID, InputType, ObjectType } from 'type-graphql'

@InputType('JoinWaitlistInput')
export class JoinWaitlistInput {
  @Field(() => String)
  email!: string

  @Field(() => Boolean)
  consent!: boolean

  @Field(() => String)
  sourcePage!: string
}

@ObjectType('WaitlistSignup')
export class WaitlistSignup {
  @Field(() => ID)
  id!: string

  @Field(() => String)
  email!: string

  @Field(() => String)
  launchCode!: string

  @Field(() => String)
  createdAt!: string

  @Field(() => Boolean, {
    description: 'True when this email was already on the waitlist',
  })
  alreadyJoined!: boolean
}

import { i } from '@instantdb/core'

export const schema = i.schema({
  entities: {
    memes: i.entity({
      userId: i.string().indexed(),
      imageData: i.string(), // base64 string
      textElements: i.string(), // JSON string
      imageElements: i.string(), // JSON string
      createdAt: i.number().indexed(),
      upvoteCount: i.number(),
    }),
    upvotes: i.entity({
      memeId: i.string().indexed(),
      userId: i.string().indexed(),
      createdAt: i.number(),
    }),
  },
})


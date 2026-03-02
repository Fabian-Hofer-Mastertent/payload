import type { CollectionConfig } from 'payload'

export const LocalizedValuesCollection: CollectionConfig = {
  slug: 'localized-values',
  admin: {
    useAsTitle: 'key',
  },
  fields: [
    {
      name: 'key',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'value',
      type: 'text',
      localized: true,
      required: false,
    },
  ],
}

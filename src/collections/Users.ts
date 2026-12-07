import type { CollectionConfig } from 'payload'
import { authenticated } from '../access'
import { t } from '../fields'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: t('مستخدم', 'User'), plural: t('المستخدمون', 'Users') },
  auth: { tokenExpiration: 60 * 60 * 24 * 7, useAPIKey: false },
  access: {
    read: authenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
    group: t('النظام', 'System'),
  },
  fields: [
    { name: 'name', type: 'text', label: t('الاسم', 'Name') },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      label: t('الصلاحية', 'Role'),
      options: [
        { label: t('مدير', 'Admin'), value: 'admin' },
        { label: t('محرر محتوى', 'Editor'), value: 'editor' },
      ],
    },
  ],
}

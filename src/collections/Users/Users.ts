import type { CollectionConfig } from 'payload'
import { usersConstants } from './constants'
import { userEndpoints } from './endpoints'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'surname', 'email', 'role'],
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Name',
      required: true,
    },
    {
      name: 'surname',
      type: 'text',
      label: 'Surname',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      label: 'Role',
      options: usersConstants.userRoleOptions,
      required: true,
      hasMany: true,
      defaultValue: usersConstants.userDefaults.role,
    },
  ],
  endpoints: [
    userEndpoints.loginEndpoint,
    userEndpoints.feLoginEndpoint,
    userEndpoints.logoutEndpoint,
  ],
}

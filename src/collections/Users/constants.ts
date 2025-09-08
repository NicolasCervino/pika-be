const userRoleOptions = [
  { label: 'Administrator', value: 'admin' },
  { label: 'Provider', value: 'provider' },
  { label: 'Customer', value: 'customer' },
]

const userDefaults = {
  role: ['customer'],
  name: '',
  surname: '',
}

export const usersConstants = {
  userRoleOptions,
  userDefaults,
}

export function hasRole(user: any, roles: string[] = []) {
  if (!user) return false
  const userRoles = (user.roles || []).map((r: any) => r.role.name)
  return roles.some((r) => userRoles.includes(r))
}

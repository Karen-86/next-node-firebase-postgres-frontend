const hierarchy = {
  user: 1,
  moderator: 2,
  admin: 3,
  superAdmin: 4,
}

const getHighestRoleLevel = (roles = [], roleHierarchy = {}) => {
  return roles.reduce((max, role) => Math.max(max, roleHierarchy[role] || 0), 0)
}

const checkRoleHierarchy = ({
  user = "",
  foundUser = "",
  allowOwner = false,
  roleHierarchy = hierarchy,
  ignoreTargetUserNotFound = false,
}: any = {}) => {
  if (!user) return false
  if (!foundUser && !ignoreTargetUserNotFound) return false

  const actingUser = user
  const targetUser = foundUser

   // 1. if target user dont exist allow superior user to proceed
  if (!targetUser) {
    if (getHighestRoleLevel(actingUser.roles, roleHierarchy) > 1) return true
    return false
  }

  // 2. allow owner to proceed
  if (allowOwner && actingUser.uid.toString() === targetUser.uid.toString()) return true

  const actingLevel = getHighestRoleLevel(actingUser.roles, roleHierarchy)
  const targetLevel = getHighestRoleLevel(targetUser.roles, roleHierarchy)

 // 3. allow superior user to proceed
  if (actingLevel > targetLevel) return true

  return false
}

export default checkRoleHierarchy

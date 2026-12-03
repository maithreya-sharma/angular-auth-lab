export * from './lib/auth.service';  // AuthService, the shared singleton holding the user
export * from './lib/auth.guard';    // "must be logged in" guard
export * from './lib/role.guard';    // "must have role X" guard (reads route data.roles)
export * from './lib/has-role';      // *hasRole structural directive
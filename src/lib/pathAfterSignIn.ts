// coding-standard: maintained
/** The page to open after signing in: `?next=` when it is a path of this site, otherwise the account. */
export function pathAfterSignIn() {
  const next = new URLSearchParams(window.location.search).get("next") ?? "";
  // "//host" and "/\host" would leave the site.
  return /^\/(?![/\\])/.test(next) ? next : "/account";
}

/** Options of AllinOneAccessibilityPlugin() in sanity.config */
export interface AllinOneAccessibilityOptions {
  /** Website domain whose widget is set up, e.g. "www.example.com". Default: the Studio's hostname. */
  websiteUrl?: string
  /** Admin name sent once, when a new website is registered. Default: the signed-in user's name. */
  username?: string
  /** Admin email sent once, when a new website is registered. Default: the signed-in user's email. */
  email?: string
}

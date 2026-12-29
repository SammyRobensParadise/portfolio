import React from 'react'

import SocialLinks from './SocialLinks'

/* Hidden below md: as a fixed overlay it sat on top of the page heading on
   narrow viewports. The footer renders the same links for small screens. */
const Sidebar = (): JSX.Element => (
  <SocialLinks className="social-sidebar hidden md:flex fixed right-12 bottom-1/3 flex-col text-cerulaen dark:text-off-white space-y-8 z-40" />
)

export default Sidebar

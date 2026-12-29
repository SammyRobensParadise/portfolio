import React from 'react'

import Linkedin from '../../global/assets/linkedin.svg'
import Github from '../../global/assets/github.svg'
import Dribbble from '../../global/assets/dribbble.svg'
import Medium from '../../global/assets/medium.svg'
import constants from '../../global/constants/constants'

const Sidebar = (): JSX.Element => (
  /* Hidden below md: as a fixed overlay at z-50 it sat on top of the page
       heading on narrow viewports. The same four links are rendered inline in
       the footer for small screens. */
  <div className="hidden md:flex fixed right-12 bottom-1/3 flex-col text-cerulaen dark:text-off-white space-y-8 z-50">
    <a
      href={constants.urls.LINKEDIN_URL}
      className="transform transition hover:scale-200 focus:scale-200 outline-none"
    >
      <Linkedin />
    </a>
    <a
      href={constants.urls.GITHUB_URL}
      className="transform transition hover:scale-200 focus:scale-200 outline-none"
    >
      <Github />
    </a>
    <a
      href={constants.urls.DRIBBBLE_URL}
      className="transform transition hover:scale-200 focus:scale-200 outline-none"
    >
      <Dribbble />
    </a>
    <a
      href={constants.urls.MEDIUM_URL}
      className="transform transition hover:scale-200 focus:scale-200 outline-none"
    >
      <Medium />
    </a>
  </div>
)

export default Sidebar

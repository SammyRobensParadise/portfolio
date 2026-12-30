import React from 'react'

import Linkedin from '../../global/assets/linkedin.svg'
import Github from '../../global/assets/github.svg'
import Dribbble from '../../global/assets/dribbble.svg'
import Medium from '../../global/assets/medium.svg'
import constants from '../../global/constants/constants'

type SvgIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>

const LINKS: { name: string; href: string; Icon: SvgIcon }[] = [
  {
    name: 'LinkedIn',
    href: constants.urls.LINKEDIN_URL,
    Icon: Linkedin as SvgIcon
  },
  { name: 'GitHub', href: constants.urls.GITHUB_URL, Icon: Github as SvgIcon },
  {
    name: 'Dribbble',
    href: constants.urls.DRIBBBLE_URL,
    Icon: Dribbble as SvgIcon
  },
  { name: 'Medium', href: constants.urls.MEDIUM_URL, Icon: Medium as SvgIcon }
]

export default function SocialLinks({
  className
}: {
  className: string
}): JSX.Element {
  return (
    <div className={className}>
      {LINKS.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          className="transform transition hover:scale-150 focus:scale-150"
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

import type { SVGProps } from 'react'

function Icon({ children, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const ArrowIcon = () => (
  <Icon className="icon icon-arrow">
    <path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" />
  </Icon>
)

export const CheckIcon = () => (
  <Icon className="icon icon-check">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Icon>
)

export const MenuIcon = () => (
  <Icon className="icon">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
)

export const PlusIcon = () => (
  <Icon className="icon icon-plus">
    <path d="M12 5v14M5 12h14" />
  </Icon>
)

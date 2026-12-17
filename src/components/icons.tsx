import type { SVGProps } from 'react'

const paths = {
  bag: 'M4 8h16l-1.2 12.5H5.2zM8.5 8V6.5a3.5 3.5 0 0 1 7 0V8',
  heart:
    'M12 20.5S3.5 15.5 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.2-8.5 11.2-8.5 11.2z',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 21 21',
  close: 'M5 5l14 14M19 5 5 19',
  check: 'M4 12.5 9.5 18 20 6.5',
  down: 'M5 9l7 7 7-7',
  right: 'M9 5l7 7-7 7',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  bin: 'M4 6.5h16M9 6V3.5h6V6M6 6.5 7 21h10l1-14.5M10 10.5v6.5M14 10.5v6.5',
  copy: 'M8.5 8.5h12v12h-12zM15.5 8.5v-5h-12v12h5',
  lock: 'M5 10.5h14v10H5zM8 10.5V7.5a4 4 0 0 1 8 0v3',
  share: 'M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12v8.5h14V12',
  save: 'M12 3.5V15M7.5 10.5 12 15l4.5-4.5M4 20.5h16',
}

export type IconName = keyof typeof paths

interface Props extends SVGProps<SVGSVGElement> {
  name: IconName
  fill?: string
}

export const Icon = ({ name, fill = 'none', className = 'size-5', ...rest }: Props) => (
  <svg
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinejoin="round"
    strokeLinecap="round"
    aria-hidden
    className={`${className} shrink-0`}
    {...rest}
  >
    <path d={paths[name]} />
  </svg>
)

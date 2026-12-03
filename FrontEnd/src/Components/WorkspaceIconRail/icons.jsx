/* Iconos decorativos del rail izquierdo (estilo feather, currentColor). */

const base_props = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
}


export function BotIcon() {
    return (
        <svg {...base_props}>
            <rect x='4' y='8' width='16' height='11' rx='2' />
            <line x1='12' y1='8' x2='12' y2='5' />
            <circle cx='12' cy='4' r='1' />
            <line x1='9' y1='12' x2='9' y2='13' />
            <line x1='15' y1='12' x2='15' y2='13' />
        </svg>
    )
}


export function HomeIcon() {
    return (
        <svg {...base_props}>
            <path d='M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' />
            <polyline points='9 22 9 12 15 12 15 22' />
        </svg>
    )
}


export function BellIcon() {
    return (
        <svg {...base_props}>
            <path d='M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9' />
            <path d='M13.73 21a2 2 0 0 1-3.46 0' />
        </svg>
    )
}


export function FileIcon() {
    return (
        <svg {...base_props}>
            <path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
            <polyline points='14 2 14 8 20 8' />
        </svg>
    )
}


export function LayersIcon() {
    return (
        <svg {...base_props}>
            <polygon points='12 2 2 7 12 12 22 7 12 2' />
            <polyline points='2 17 12 22 22 17' />
            <polyline points='2 12 12 17 22 12' />
        </svg>
    )
}


export function UserIcon() {
    return (
        <svg {...base_props}>
            <path d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' />
            <circle cx='12' cy='7' r='4' />
        </svg>
    )
}


export function MoonIcon() {
    return (
        <svg {...base_props}>
            <path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
        </svg>
    )
}


export function PlusIcon() {
    return (
        <svg {...base_props}>
            <line x1='12' y1='5' x2='12' y2='19' />
            <line x1='5' y1='12' x2='19' y2='12' />
        </svg>
    )
}

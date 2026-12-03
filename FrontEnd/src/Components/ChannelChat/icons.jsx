// Iconos SVG en linea (estilo feather) usados por el chat de canales.
// Todos heredan el color de texto actual via currentColor.

const base_props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
}


export function StarIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' />
        </svg>
    )
}


export function UserPlusIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' />
            <circle cx='8.5' cy='7' r='4' />
            <line x1='20' y1='8' x2='20' y2='14' />
            <line x1='23' y1='11' x2='17' y2='11' />
        </svg>
    )
}


export function HeadphonesIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M3 18v-6a9 9 0 0 1 18 0v6' />
            <path d='M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z' />
        </svg>
    )
}


export function BellIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9' />
            <path d='M13.73 21a2 2 0 0 1-3.46 0' />
        </svg>
    )
}


export function SearchIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <circle cx='11' cy='11' r='8' />
            <line x1='21' y1='21' x2='16.65' y2='16.65' />
        </svg>
    )
}


export function KebabIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <circle cx='12' cy='5' r='1.4' fill='currentColor' stroke='none' />
            <circle cx='12' cy='12' r='1.4' fill='currentColor' stroke='none' />
            <circle cx='12' cy='19' r='1.4' fill='currentColor' stroke='none' />
        </svg>
    )
}


export function ChatBubbleIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
        </svg>
    )
}


export function CanvasIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <rect x='3' y='3' width='18' height='18' rx='2' />
            <line x1='3' y1='9' x2='21' y2='9' />
        </svg>
    )
}


export function ChevronDownIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M6 9l6 6 6-6' />
        </svg>
    )
}


export function LinkIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' />
            <path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' />
        </svg>
    )
}


export function ListOrderedIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <line x1='10' y1='6' x2='21' y2='6' />
            <line x1='10' y1='12' x2='21' y2='12' />
            <line x1='10' y1='18' x2='21' y2='18' />
            <path d='M4 6h1v4' />
            <path d='M4 10h2' />
            <path d='M6 18H4c0-.5.2-1 1.5-1C7 17 7 16.5 7 16s-.5-1-1.5-1H4' />
        </svg>
    )
}


export function ListUnorderedIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <line x1='8' y1='6' x2='21' y2='6' />
            <line x1='8' y1='12' x2='21' y2='12' />
            <line x1='8' y1='18' x2='21' y2='18' />
            <circle cx='3.5' cy='6' r='1' fill='currentColor' stroke='none' />
            <circle cx='3.5' cy='12' r='1' fill='currentColor' stroke='none' />
            <circle cx='3.5' cy='18' r='1' fill='currentColor' stroke='none' />
        </svg>
    )
}


export function QuoteIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4' />
            <path d='M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4' />
        </svg>
    )
}


export function CodeIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <polyline points='16 18 22 12 16 6' />
            <polyline points='8 6 2 12 8 18' />
        </svg>
    )
}


export function CodeBlockIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <rect x='2.5' y='5' width='19' height='14' rx='2' />
            <polyline points='9 11 11 13 9 15' />
            <polyline points='15 11 13 13 15 15' />
        </svg>
    )
}


export function SmileIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <circle cx='12' cy='12' r='10' />
            <path d='M8 14s1.5 2 4 2 4-2 4-2' />
            <line x1='9' y1='9' x2='9.01' y2='9' />
            <line x1='15' y1='9' x2='15.01' y2='9' />
        </svg>
    )
}


export function VideoIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M23 7l-7 5 7 5V7z' />
            <rect x='1' y='5' width='15' height='14' rx='2' />
        </svg>
    )
}


export function MicIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <path d='M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z' />
            <path d='M19 10v2a7 7 0 0 1-14 0v-2' />
            <line x1='12' y1='19' x2='12' y2='23' />
        </svg>
    )
}


export function SendIcon(props) {
    return (
        <svg {...base_props} {...props}>
            <line x1='22' y1='2' x2='11' y2='13' />
            <polygon points='22 2 15 22 11 13 2 9 22 2' />
        </svg>
    )
}

export type ProjectLink = {
    label: string;
    href: string;
};

export type ProjectMeta = {
    id: string;
    tech: string[];
    links: ProjectLink[];
};

export const projectMeta: Record<string, ProjectMeta> = {
    'hatsuboshi-gakuen-tribute': {
        id: 'hatsuboshi-gakuen-tribute',
        tech: ['Astro', 'TypeScript', 'Lucide'],
        links: [
            { label: 'Website', href: 'https://hatsuboshi-gakuen-tribute.vercel.app/' },
            { label: 'Repository', href: 'https://github.com/dankehidayat/hatsuboshi-gakuen-tribute' }
        ]
    },
    selene: {
        id: 'selene',
        tech: ['React', 'TypeScript', 'Fastify', 'Bun', 'PostgreSQL', 'TimescaleDB', 'MQTT', 'EMQX', 'Docker', 'Caddy'],
        links: [
            { label: 'Website', href: 'https://selene.dankehidayat.my.id/' },
            { label: 'Repository', href: 'https://github.com/dankehidayat/Selene' }
        ]
    },
    'flowpoint-next': {
        id: 'flowpoint-next',
        tech: ['Next.js', 'React', 'Prisma', 'Vercel Postgres', 'Tailwind CSS', 'Recharts'],
        links: [
            { label: 'Website', href: 'https://flowpoint.dankehidayat.my.id/' },
            { label: 'Repository', href: 'https://github.com/dankehidayat/FlowPoint-Next' }
        ]
    },
    flora: {
        id: 'flora',
        tech: ['ESP32', 'Arduino', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Blynk IoT', 'RTC DS3231'],
        links: [
            { label: 'Website', href: 'https://flora.dankehidayat.my.id/' },
            { label: 'Repository', href: 'https://github.com/dankehidayat/Flora' }
        ]
    },
    neon: {
        id: 'neon',
        tech: ['Next.js', 'TypeScript'],
        links: [
            { label: 'Website', href: 'https://search.dankehidayat.my.id/' },
            { label: 'Repository', href: 'https://github.com/dankehidayat/neon' }
        ]
    },
    'eco-office': {
        id: 'eco-office',
        tech: ['ESP32', 'Arduino', 'DHT11', 'PZEM-004T', 'MQTT', 'TimescaleDB', 'Google Sheets'],
        links: [
            { label: 'Repository', href: 'https://github.com/dankehidayat/Eco-Office' },
            { label: 'Data', href: 'https://ipb.link/energy-temperature-monitoring-data' }
        ]
    },
    'ecobin-sorter': {
        id: 'ecobin-sorter',
        tech: ['ESP32', 'Arduino', 'Blynk IoT', 'WiFiManager', 'Servo & DC motors', '20×4 LCD'],
        links: [{ label: 'Repository', href: 'https://github.com/dankehidayat/EcoBin-Sorter' }]
    },
    hydrolevi: {
        id: 'hydrolevi',
        tech: ['ESP32', 'Arduino', 'Laravel'],
        links: [{ label: 'Repository', href: 'https://github.com/dankehidayat/HydroleVI' }]
    }
};

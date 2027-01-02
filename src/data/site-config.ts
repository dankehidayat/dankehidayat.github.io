export type SiteLink = {
    label: string;
    href?: string;
    handle?: string;
    icon: string;
    brandColor?: string;
    darkBrandColor?: string;
};

export type LinkGroup = {
    label: string;
    links: readonly SiteLink[];
};

export const siteConfig = {
    name: 'Danke Hidayat',
    website: 'https://dankehidayat.my.id',
    description:
        "Hello, welcome to my tiny corner on the internet. I'm a software developer with a clinical research background and the occasional DevOps on the side.",
    ao3Url: 'https://archiveofourown.org/users/nishimiya',
    linkGroups: [
        {
            label: 'Danke Hidayat',
            links: [
                {
                    label: 'GitHub',
                    href: 'https://github.com/dankehidayat',
                    icon: 'simple-icons:github',
                    brandColor: '#24292f',
                    darkBrandColor: '#c9d1d9'
                },
                {
                    label: 'Bluesky',
                    href: 'https://bsky.app/profile/dankehidayat.my.id',
                    icon: 'simple-icons:bluesky',
                    brandColor: '#0285ff',
                    darkBrandColor: '#58a6ff'
                },
                {
                    label: 'Email',
                    href: 'mailto:contact@dankehidayat.my.id',
                    icon: 'lucide:mail',
                    brandColor: '#900000',
                    darkBrandColor: '#ea9480'
                }
            ]
        },
        {
            label: 'Nishimiya',
            links: [
                {
                    label: 'AniList',
                    href: 'https://anilist.co/user/Nishihime/',
                    icon: 'simple-icons:anilist',
                    brandColor: '#02a9ff',
                    darkBrandColor: '#39b8ff'
                },
                {
                    label: 'AO3',
                    href: 'https://archiveofourown.org/users/nishimiya',
                    icon: 'simple-icons:archiveofourown',
                    brandColor: '#990000',
                    darkBrandColor: '#ea9480'
                },
                {
                    label: 'GitHub',
                    href: 'https://github.com/nishimi-ya',
                    icon: 'simple-icons:github',
                    brandColor: '#24292f',
                    darkBrandColor: '#c9d1d9'
                },
                {
                    label: 'teal.fm',
                    href: 'https://teal.fm/profile/nishi-miya.bsky.social',
                    icon: 'lucide:music-2',
                    brandColor: '#0d7d7d',
                    darkBrandColor: '#36b5b5'
                },
                {
                    label: 'Discord',
                    handle: 'nishimiya2438',
                    icon: 'simple-icons:discord',
                    brandColor: '#5865f2',
                    darkBrandColor: '#7c85f7'
                }
            ]
        }
    ] satisfies readonly LinkGroup[]
} as const;

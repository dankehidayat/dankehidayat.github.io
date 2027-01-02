export type SetupItem = {
    name: string;
    note: string;
    href?: string;
};

export const setupDesk: SetupItem[] = [
    { name: 'MacBook Pro (M1 Pro)', note: 'My main machine, running macOS.' },
    { name: 'Fantech Sakura VX7', note: 'The mouse currently on my desk.' },
    { name: 'Fantech Sakura mousepad', note: 'The mousepad under it.' },
    { name: 'Moondrop Space Travel 2', note: 'My daily earphones.' }
];

export const setupKeyboards: { name: string; note?: string }[] = [
    { name: 'CIY Tester 68' },
    { name: 'CIY Novice 100' },
    { name: 'Weikav Alice Record', note: 'MMD Holy Panda switches, stock stabilizers.' }
];

export const setupSwitches: string[] = [
    'Akko Matcha',
    'Akko Lavender Purple',
    'Aflion Holy Panda',
    'WS Morandi',
    'C3 Equalz Banana Split',
    'Akko Sakura Pink'
];

export const setupTools: SetupItem[] = [
    { name: 'Brave', href: 'https://brave.com', note: 'My browser.' },
    { name: 'VS Code', href: 'https://code.visualstudio.com', note: 'Editor for bigger projects.' },
    {
        name: 'Neovim',
        href: 'https://neovim.io',
        note: 'My terminal editor, set up with Rosé Pine and Flutter tools.'
    },
    { name: 'opencode', href: 'https://opencode.ai', note: 'An AI coding agent that lives in the terminal.' },
    { name: 'iTerm2', href: 'https://iterm2.com', note: 'My terminal.' },
    {
        name: 'Hyprland bootstrap',
        href: 'https://github.com/nishimi-ya/hyprland-bootstrap',
        note: 'A small helper from 2024 for starting a fresh Hyprland setup.'
    }
];

export const setupReleases: { version: string; year: string; name: string; note?: string; href: string }[] = [
    {
        version: 'Version 1.0',
        year: '2019',
        name: 'Archrice',
        note: 'Older BSPWM dotfiles.',
        href: 'https://github.com/nishimi-ya/Archrice'
    },
    {
        version: 'Version 2.0',
        year: '2022',
        name: 'BSPWM dotfiles',
        note: 'Improved BSPWM setup.',
        href: 'https://github.com/nishimi-ya/dotfiles'
    },
    {
        version: 'Version 3.0',
        year: '2023',
        name: 'Openbox dotfiles',
        href: 'https://github.com/nishimi-ya/dotfiles/tree/openbox'
    },
    {
        version: 'Version 4.0',
        year: '2024',
        name: 'Hyprland dotfiles',
        href: 'https://github.com/nishimi-ya/hyprland-dotfiles'
    }
];

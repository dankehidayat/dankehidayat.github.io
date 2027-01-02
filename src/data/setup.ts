export type SetupItem = {
    name: string;
    note: string;
    href?: string;
};

export const setupHardware: SetupItem[] = [
    { name: 'MacBook Pro (M1 Pro)', note: 'My main machine, running macOS.' },
    {
        name: 'Weikav Alice Record',
        note: 'My keyboard, with MMD Holy Panda switches and stock stabilizers.'
    },
    {
        name: 'Spare switches',
        note: 'A small stash of Akko Matcha, Akko Lavender Purple, Aflion Holy Panda, WS Morandi, C3 Equalz Banana Split, and Akko Sakura Pink.'
    },
    { name: 'Fantech Sakura VX7', note: 'Mouse.' },
    { name: 'Logitech M170', note: 'Mouse.' },
    { name: 'Tecware Torque Plus', note: 'Mouse.' },
    { name: 'Fantech Sakura mousepad', note: 'Mousepad.' },
    { name: 'Moondrop Space Travel 2', note: 'Daily earphones.' },
    { name: 'CCA C10', note: 'Wired earphones, desk only.' },
    { name: 'Casio G-Shock GA-100-1A4', note: 'Watch.' },
    { name: 'Ugreen 36 W Dual PD', note: 'Charger with two USB-C PD ports.' }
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
    { name: 'iTerm2', href: 'https://iterm2.com', note: 'My terminal.' }
];

export const setupRepos: SetupItem[] = [
    {
        name: 'Archrice',
        href: 'https://github.com/nishimi-ya/Archrice',
        note: 'My 2019 Arch Linux setup.'
    },
    {
        name: 'BSPWM dotfiles',
        href: 'https://github.com/nishimi-ya/dotfiles',
        note: 'The bspwm dotfiles I keep around.'
    },
    {
        name: 'Openbox dotfiles',
        href: 'https://github.com/nishimi-ya/dotfiles/tree/openbox',
        note: 'An older Openbox branch of the same dotfiles.'
    },
    {
        name: 'Hyprland dotfiles',
        href: 'https://github.com/nishimi-ya/hyprland-dotfiles',
        note: 'Dotfiles for my Hyprland setup.'
    },
    {
        name: 'Hyprland bootstrap',
        href: 'https://github.com/nishimi-ya/hyprland-bootstrap',
        note: 'A small helper for starting a fresh Hyprland setup.'
    }
];

import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'ESYT',
    },
    githubUrl: 'https://github.com/ESHAYAT102/esyt',
    links: [
      {
        text: 'Docs',
        url: '/docs',
        secondary: false,
      },
      {
        type: 'icon',
        label: 'open in ProductHunt website',
        icon: <svg className="w-6 h-7 sm:w-8 sm:h-9 md:w-10 md:h-12" width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M113.367 70H84.9917V100H113.367C117.345 100 121.16 98.4196 123.973 95.6066C126.786 92.7936 128.367 88.9782 128.367 85C128.367 81.0217 126.786 77.2064 123.973 74.3934C121.16 71.5804 117.345 70 113.367 70ZM100 0C44.7667 0 0 44.7667 0 100C0 155.233 44.7667 200 100 200C155.233 200 200 155.233 200 100C200 44.7667 155.233 0 100 0ZM113.367 120H84.9917V150H65.0083V50H113.375C122.658 50.0011 131.56 53.6897 138.123 60.2542C144.685 66.8188 148.372 75.7216 148.371 85.0042C148.37 94.2867 144.681 103.189 138.117 109.752C131.552 116.315 122.649 120.001 113.367 120Z" fill="#e0e0e0"></path></svg>,
        text: 'ProductHunt',
        url: 'https://producthunt.com/products/esyt',
        secondary: true
      },
      {
        type: 'icon',
        label: 'open in npm website',
        icon: <svg className="w-6 h-7 sm:w-8 sm:h-9 md:w-10 md:h-12" width="200" height="200" viewBox="0 0 200 200" fill="none"><path d="M0 11.0339C0 5.03887 5.03887 0 11.0339 0H188.964C194.961 0 200 5.03887 200 11.0339V188.964C200 194.961 194.961 200 188.964 200H11.0339C5.03887 200 0 194.961 0 188.964V11.0339ZM37.0142 163.4H100.129L100.207 71.9472H130.665L130.587 163.476H161.122L161.2 41.489L39.2125 41.3328L39.0563 163.4H37.0142Z" fill="#e0e0e0"></path></svg>,
        text: 'npm',
        url: 'https://npmjs.com/package/create-esyt',
        secondary: true
      },
    ],
  };
}

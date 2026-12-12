// components/layout/Header.tsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { LiquidGlass } from '../ui/liquid-glass'

const WHATSAPP_URL =
  'https://wa.me/573235619283?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20el%20servicio%20de%20landing%20pages%20para%20mi%20proyecto%20inmobiliario.'

const NAV_LINKS = [
  { name: 'Servicio', href: '#servicio' },
  { name: 'Proceso', href: '#proceso' },
  { name: 'Demo', href: '#demo' },
  { name: 'Planes', href: '#pricing' },
  { name: 'Preguntas', href: '#faq' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen((prev) => !prev)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="fixed bottom-4 inset-x-0 z-50">
      <div className="container-site relative md:max-w-md md:mx-auto">
        <nav
          aria-label="Navegación principal"
          className={`absolute bottom-18 inset-x-0 origin-bottom transition-all duration-200 ${
            isOpen
              ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-2 scale-95 opacity-0'
          }`}
        >
          <LiquidGlass
            radius={24}
            bevelDepth={16}
            scale={200}
            aberration={0}
            frost={2}
            tint={0.08}
            contentClassName="p-2"
            className="bg-black/45 shadow-[0_16px_40px_rgb(0_0_0/0.35),inset_0_1px_0_rgb(255_255_255/0.3)]"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </LiquidGlass>
        </nav>

        <LiquidGlass
          radius={999}
          bevelDepth={14}
          scale={100}
          aberration={0}
          frost={1}
          tint={0.08}
          contentClassName="flex items-center justify-between h-15 w-full px-2.5"
          className="bg-black/35 shadow-[0_12px_36px_rgb(0_0_0/0.28),inset_0_1px_0_rgb(255_255_255/0.35)]"
        >
          <Link
            href="https://sebastianarias.com"
            onClick={closeMenu}
            className="flex shrink-0 items-center justify-center"
          >
            <Image
              src="/images/sebastian-profile.jpg"
              alt="Sebastian Arias"
              width={44}
              height={44}
              className="rounded-full object-cover"
            />
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 flex h-10 w-full items-center justify-center rounded-full bg-neutral-200 text-sm font-medium text-black shadow-inner shadow-white transition-colors hover:bg-neutral-300"
          >
            Contactar
          </a>

          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/15"
          >
            <div className="flex flex-col items-end justify-center gap-1">
              <span
                className={`h-[2px] w-4 rounded-full bg-neutral-200 transition-all duration-300 ease-in-out ${
                  isOpen ? 'translate-y-[6px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-[2px] w-4 rounded-full bg-neutral-200 transition-all duration-300 ease-in-out ${
                  isOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`h-[2px] w-4 rounded-full bg-neutral-200 transition-all duration-300 ease-in-out ${
                  isOpen ? 'w-4 -translate-y-[6px] -rotate-45' : 'w-4'
                }`}
              />
            </div>
          </button>
        </LiquidGlass>
      </div>
    </header>
  )
}
import React from 'react';
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { ProjectWhatsappButton } from './project-whatsapp-button';
import { buildWhatsappHref, WhatsappButton } from './whatsapp-button';

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: Record<string, unknown>) => (
    <a href={href as string} {...props}>
      {children as React.ReactNode}
    </a>
  ),
}));

vi.mock('@phosphor-icons/react/ssr', async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>;
  return {
    ...actual,
    WhatsappLogoIcon: () => <span data-testid="whatsapp-icon" />,
  };
});

describe('WhatsApp Button Components', () => {
  const observe = vi.fn();
  const disconnect = vi.fn();
  let notify: (entries: Pick<IntersectionObserverEntry, 'target' | 'isIntersecting'>[]) => void;

  beforeEach(() => {
    observe.mockClear();
    disconnect.mockClear();
    vi.stubGlobal('IntersectionObserver', class {
      observe = observe;
      disconnect = disconnect;
      constructor(callback: typeof notify) {
        notify = callback;
      }
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('buildWhatsappHref', () => {
    it('deve formatar o link do whatsapp corretamente', () => {
      const href = buildWhatsappHref('55 (11) 99999-9999', 'Olá Mundo');
      expect(href).toBe('https://wa.me/5511999999999?text=Ol%C3%A1%20Mundo');
    });
  });

  describe('WhatsappButton', () => {
    it('reposiciona o botão ao entrar e sair do rodapé e desconecta o observador', () => {
      const { unmount } = render(
        <>
          <button data-scroll-top-link>Voltar ao topo</button>
          <WhatsappButton phoneNumber="5511999999999" message="Olá" />
        </>
      );
      const target = screen.getByRole('button', { name: 'Voltar ao topo' });
      const floating = screen.getByRole('link').closest<HTMLElement>('[data-whatsapp-float]')!;
      expect(observe).toHaveBeenCalledWith(target);
      expect(floating.style.bottom).toBe('');
      act(() => notify([{ target, isIntersecting: true }]));
      expect(floating.style.bottom).not.toBe('');
      act(() => notify([{ target, isIntersecting: false }]));
      expect(floating.style.bottom).toBe('');
      unmount();
      expect(disconnect).toHaveBeenCalled();
    });

    it('deve renderizar o link de whatsapp com os atributos corretos', () => {
      render(<WhatsappButton phoneNumber="5511999999999" message="Olá" />);
      const link = screen.getByRole('link', { name: /falar pelo whatsapp/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', 'https://wa.me/5511999999999?text=Ol%C3%A1');
      expect(link).toHaveAttribute('target', '_blank');
    });
  });

  describe('ProjectWhatsappButton', () => {
    it('deve renderizar com mensagem padrão quando o slug do projeto não está registrado', () => {
      render(<ProjectWhatsappButton projectSlug="projeto-inexistente" projectTitle="Projeto X" />);
      const link = screen.getByRole('link', { name: /falar pelo whatsapp/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute(
        'href',
        'https://wa.me/5500000000000?text=Oi%2C%20Projeto%20X.%20Quero%20saber%20mais%20sobre%20o%20projeto.'
      );
    });

    it('deve carregar a configuração correta para o projeto flow', () => {
      render(<ProjectWhatsappButton projectSlug="flow" projectTitle="FLOW" />);
      const link = screen.getByRole('link', { name: /falar pelo whatsapp/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute(
        'href',
        'https://wa.me/5500000000000?text=' +
          encodeURIComponent('Oi, FLOW! Quero orientação para montar ou evoluir meu aquário marinho.')
      );
    });
  });
});

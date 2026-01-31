import { useEffect, useState, useRef } from 'react';

/**
 * Security: Hook para gerenciar CSRF tokens
 * Protege contra ataques Cross-Site Request Forgery (CSRF)
 * 
 * Token gerado por sessão e validado no servidor
 */
export const useCsrfToken = () => {
  const [token, setToken] = useState<string>('');
  const [isReady, setIsReady] = useState(false);
  const tokenRef = useRef<string>('');

  useEffect(() => {
    // Gerar token CSRF se não existir
    const generateToken = (): string => {
      // Tentar recuperar token existente
      const storedToken = sessionStorage.getItem('csrf-token');
      if (storedToken) {
        return storedToken;
      }

      // Gerar novo token usando crypto seguro
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      const token = Array.from(bytes)
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');

      // Armazenar em sessionStorage (perdido ao fechar aba)
      sessionStorage.setItem('csrf-token', token);
      return token;
    };

    const csrfToken = generateToken();
    tokenRef.current = csrfToken;
    setToken(csrfToken);
    setIsReady(true);
  }, []);

  /**
   * Obter token atual (usa ref para evitar re-renders desnecessários)
   */
  const getToken = (): string => {
    return tokenRef.current || token;
  };

  /**
   * Headers para incluir em requisições
   */
  const getHeaders = (): Record<string, string> => {
    return {
      'X-CSRF-Token': getToken(),
      'Content-Type': 'application/json',
    };
  };

  /**
   * Validar token (lado cliente - apenas verificação básica)
   */
  const isValidToken = (receivedToken: string): boolean => {
    return receivedToken === getToken() && receivedToken.length === 64;
  };

  return {
    token,
    getToken,
    getHeaders,
    isValidToken,
    isReady,
  };
};

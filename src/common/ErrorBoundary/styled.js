import { Button } from "common/Button";
import styled from "styled-components";

export const FallbackWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  text-align: center;
  background: var(--color-background);
  color: var(--color-text-primary);
`;

export const FallbackTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
`;

export const FallbackMessage = styled.p`
  margin: 0;
  max-width: 42ch;
  color: var(--color-text-secondary);
`;

export const ReloadButton = styled(Button)`
  margin-top: var(--spacing-sm);

  @media (max-width: ${({ theme }) => theme.breakpoint.md}) {
    width: auto;
  }
`;

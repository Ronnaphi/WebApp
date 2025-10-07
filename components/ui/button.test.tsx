import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Button } from './button';
import { vi } from 'vitest';

test('Button renders with default props', () => {
  render(<Button>Click me</Button>);
  const buttonElement = screen.getByRole('button', { name: /click me/i });
  expect(buttonElement).toBeInTheDocument();
  expect(buttonElement).toHaveClass('bg-primary');
});

test('Button applies variant and size classes', () => {
  render(<Button variant="destructive" size="lg">Delete</Button>);
  const buttonElement = screen.getByRole('button', { name: /delete/i });
  expect(buttonElement).toHaveClass('bg-destructive');
  expect(buttonElement).toHaveClass('h-11'); // 'lg' size
});

test('Button renders as a child element', () => {
  render(<Button asChild><a href="/">Link</a></Button>);
  const linkElement = screen.getByRole('link', { name: /link/i });
  expect(linkElement).toBeInTheDocument();
  // Check that it's an anchor tag, not a button
  expect(linkElement.tagName).toBe('A');
});

test('Button onClick handler is called', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    const buttonElement = screen.getByRole('button', { name: /click me/i });
    buttonElement.click();
    expect(handleClick).toHaveBeenCalledTimes(1);
});
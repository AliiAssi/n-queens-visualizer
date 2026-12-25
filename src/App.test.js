import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { solve } from './logic/algorithm';

function runWith(size) {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/board size/i), { target: { value: size } });
  fireEvent.click(screen.getByText('Run'));
}

test.each([1, 4, 5, 8, 12])('places %i queens that do not attack each other', (n) => {
  const board = solve(n).slice(1);
  const columns = board.map((row) => row.indexOf('Q'));

  expect(columns).toHaveLength(n);
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      expect(columns[a]).not.toBe(columns[b]);
      expect(Math.abs(columns[a] - columns[b])).not.toBe(b - a);
    }
  }
});

test('draws one queen per row', () => {
  runWith('8');
  expect(screen.getAllByText('👸')).toHaveLength(8);
});

test.each(['2', '3'])('says there is no solution for size %s', (size) => {
  runWith(size);
  expect(screen.getByRole('alert')).toHaveTextContent('no solution');
});

test.each(['', '0', '-4', '21'])('rejects "%s" as a size', (size) => {
  runWith(size);
  expect(screen.getByRole('alert')).toHaveTextContent('from 1 to 20');
});

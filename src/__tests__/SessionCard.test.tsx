import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import SessionCard from '@/components/SessionCard';
import { makeSession } from '@/testUtils/fixtures';

describe('SessionCard', () => {
  it('shows the subject, the first letter and the schedule', () => {
    render(
      <SessionCard session={makeSession()} booked={false} onPress={jest.fn()} />,
    );

    expect(screen.getByText('Data Structures')).toBeTruthy();
    expect(screen.getByText('D')).toBeTruthy();
    expect(screen.getByText(/Mon 15:00/)).toBeTruthy();
  });

  it('shows the Booked badge only when booked', () => {
    const { rerender } = render(
      <SessionCard
        session={makeSession()}
        booked={false}
        onPress={jest.fn()}
      />,
    );

    expect(screen.queryByText('Booked')).toBeNull();
    rerender(
      <SessionCard session={makeSession()} booked onPress={jest.fn()} />,
    );
    expect(screen.getByText('Booked')).toBeTruthy();
  });

  it('calls onPress with the session id', () => {
    const onPress = jest.fn();
    render(
      <SessionCard
        session={makeSession({ id: 7 })}
        booked={false}
        onPress={onPress}
      />,
    );

    fireEvent.press(screen.getByText('Data Structures'));
    expect(onPress).toHaveBeenCalledWith(7);
  });
});
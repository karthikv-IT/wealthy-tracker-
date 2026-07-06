import React from 'react';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { formatCurrency } from '../../utils/formatters';

export default function AnimatedNumber({ value, currency = 'INR', suffix, className }) {
  const animated = useAnimatedNumber(value);
  if (suffix) {
    return (
      <span className={className}>
        {animated.toFixed(1)}
        {suffix}
      </span>
    );
  }
  return <span className={className}>{formatCurrency(animated, currency)}</span>;
}

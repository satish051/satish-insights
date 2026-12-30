import React from 'react';

// React removes the whole page when a component throws and nothing catches it.
// Wrapping each visual effect in one of these means only that effect disappears.
export default class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn(`${this.props.name || 'Component'} was turned off:`, error?.message);
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}

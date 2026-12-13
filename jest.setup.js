/* global jest */
jest.mock('expo-router', () => {
  const React = require('react');
  const { View } = require('react-native');
  const router = {
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    canGoBack: jest.fn(() => false),
  };
  return {
    router,
    Link: ({ children, asChild, href, ...props }) => {
      if (asChild && React.isValidElement(children)) {
        const childOnPress = children.props.onPress;
        return React.cloneElement(children, {
          ...props,
          'data-href': typeof href === 'string' ? href : JSON.stringify(href),
          onPress: (...args) => {
            childOnPress?.(...args);
            router.push(href);
          },
        });
      }
      return React.createElement(View, props, children);
    },
  };
});

jest.mock('expo-image', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    Image: ({ accessibilityLabel, source, contentFit, contentPosition, style, ...rest }) =>
      React.createElement(View, {
        ...rest,
        accessibilityRole: 'image',
        accessibilityLabel,
        style,
        testID: rest.testID || 'expo-image',
        'data-source': typeof source === 'string' ? source : String(source),
        'data-content-fit': contentFit,
        'data-content-position': contentPosition ? JSON.stringify(contentPosition) : undefined,
      }),
  };
});

jest.mock('@expo/vector-icons/Feather', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return function MockFeather({ name }) {
    return React.createElement(Text, { testID: `feather-icon-${name}` }, name);
  };
});

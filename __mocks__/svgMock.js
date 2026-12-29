/* @svgr/webpack turns SVG imports into React components in the real build. */
const React = require('react')

const SvgMock = React.forwardRef((props, ref) =>
  React.createElement('svg', { ref, ...props })
)
SvgMock.displayName = 'SvgMock'

module.exports = SvgMock
module.exports.default = SvgMock
module.exports.ReactComponent = SvgMock

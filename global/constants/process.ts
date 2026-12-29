/** The stages of my design process, in the order they usually start. */
export const STAGES = [
  {
    name: 'Frame',
    text: 'Work out who has the problem, in what setting, and what better would look like.'
  },
  {
    name: 'Investigate',
    text: 'Learn from people where they are. What they say, do and need can be three different things.'
  },
  {
    name: 'Define',
    text: 'Turn what we learned into a problem we can test, and find the tasks where a mistake matters most.'
  },
  {
    name: 'Explore',
    text: 'Try several directions and make rough versions early, before getting attached to one.'
  },
  {
    name: 'Converge',
    text: 'Test the riskiest assumptions, choose a direction and write down what was set aside.'
  },
  {
    name: 'Specify',
    text: 'Describe how it behaves, including when things go wrong, clearly enough to build.'
  },
  {
    name: 'Support',
    text: 'Stay close to the build and settle edge cases as they appear.'
  },
  {
    name: 'Evaluate',
    text: 'Check whether it solved the problem, and take what we learned into the next round.'
  }
] as const

export type Stage = (typeof STAGES)[number]['name']

/** The stages of my design process, in the order they usually start. */
export const STAGES = [
  {
    name: 'Frame',
    text: 'Establish who is affected by the problem, in what context, and what a successful outcome would look like.'
  },
  {
    name: 'Investigate',
    text: 'Study users in their own environment, distinguishing between what they say, what they do and what they need.'
  },
  {
    name: 'Define',
    text: 'Synthesize the research into a problem statement that can be tested, and identify the tasks where an error is most consequential.'
  },
  {
    name: 'Explore',
    text: 'Generate several directions and prototype them at low fidelity before committing to one.'
  },
  {
    name: 'Converge',
    text: 'Test the riskiest assumptions, select a direction and document what was set aside.'
  },
  {
    name: 'Specify',
    text: 'Describe the behavior of the solution, including its error states, in enough detail to be built.'
  },
  {
    name: 'Support',
    text: 'Work with engineering throughout implementation and resolve edge cases as they emerge.'
  },
  {
    name: 'Evaluate',
    text: 'Assess whether the solution addressed the problem, and apply the findings to the next cycle.'
  }
] as const

export type Stage = (typeof STAGES)[number]['name']

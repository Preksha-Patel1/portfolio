export const CP_CONTENT = {
  id: 'competitive-programming',
  eyebrow: 'Competitive Programming',
  heading: 'Algorithmic thinking & contests.',
  intro:
    'Practicing data structures and algorithms regularly with a focus on Arrays, Strings, Recursion, Greedy Algorithms, and Dynamic Programming.',
  topics: ['Arrays', 'Strings', 'Recursion', 'Greedy Algorithms', 'Dynamic Programming'],
  profiles: [
    {
      id: 'codeforces',
      platform: 'Codeforces',
      handle: 'Preksha_Patel',
      monogram: 'CF',
      url: 'https://codeforces.com/profile/Preksha_Patel',
    },
    {
      id: 'codechef',
      platform: 'CodeChef',
      handle: 'prekshapatel_7',
      monogram: 'CC',
      url: 'https://www.codechef.com/users/prekshapatel_7',
    },
    {
      id: 'leetcode',
      platform: 'LeetCode',
      handle: 'patel_preksha',
      monogram: 'LC',
      url: 'https://leetcode.com/u/patel_preksha/',
    },
  ],
  activityLabel: 'Live Codeforces submission activity',
  activityNote: 'Fetched live from the public Codeforces API — no ratings or solved counts invented.',
} as const;

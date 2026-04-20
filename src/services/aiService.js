import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use(config => {
  // Uncomment below and add your key for real OpenAI calls:
  // config.headers['Authorization'] = `Bearer ${import.meta.env.VITE_OPENAI_KEY}`
  return config
})

const MOCK_DELAY = 1500

function mockSummary(topic) {
  return `## Summary: ${topic}

**${topic}** is a foundational concept in its field that encompasses several key ideas:

### Core Principles
Understanding ${topic} requires grasping its theoretical foundations, practical applications, and problem-solving frameworks. The concept sits at the intersection of abstract theory and real-world utility.

### Key Areas
- **Definitions & Terminology**: The language used to describe ${topic} is precise and context-sensitive.
- **Historical Development**: ${topic} evolved over time through contributions from many researchers and practitioners.
- **Primary Theorems / Models**: Several core models underpin ${topic} and guide its application.
- **Real-world Applications**: From engineering to everyday life, ${topic} appears in many practical contexts.

### Common Pitfalls
Students often confuse ${topic} with adjacent concepts. Focus on the distinguishing characteristics to avoid errors.

### Study Tips
Regular practice with varied problem types is the most effective way to master ${topic}.`
}

function mockQuestions(topic) {
  return `## Practice Questions: ${topic}

**Q1.** Define the core principle of **${topic}** and explain why it is significant in this domain. Provide at least two real-world examples where this principle applies.

---

**Q2.** Compare and contrast two major approaches or theories related to **${topic}**. What are the trade-offs between them in terms of accuracy, complexity, and applicability?

---

**Q3.** A real-world scenario involving **${topic}** presents the following challenge: a practitioner must make a decision with incomplete information. How would you approach solving it using the concepts from **${topic}**?

---

**Q4.** What are the most common mistakes students make when studying **${topic}**, and what strategies can be used to avoid them? Be specific.

---

**Q5.** How does **${topic}** connect to adjacent concepts in the same subject area? Provide two concrete examples of how mastering **${topic}** enables understanding of related topics.`
}

export const aiService = {
  async getSummary(topic) {
    // Real call would be:
    // return apiClient.post('/chat/completions', {
    //   model: 'gpt-4o',
    //   messages: [{ role: 'user', content: `Summarize the topic: ${topic}` }]
    // })
    await new Promise(r => setTimeout(r, MOCK_DELAY))
    return { data: mockSummary(topic) }
  },

  async getPracticeQuestions(topic) {
    await new Promise(r => setTimeout(r, MOCK_DELAY))
    return { data: mockQuestions(topic) }
  },
}

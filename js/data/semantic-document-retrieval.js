const SEMANTIC_DOCUMENT_RETRIEVAL_STUDY = {
  description: 'Improving factual question answering with document retrieval and exploring when a model needs to search again.',
  context: 'ECE 1508 · Deep Learning · University of Toronto',
  collaborator: 'Axel Tang, Wenlong Zheng and Zihan Gong',
  intro: 'Some questions can be answered without a search. Others require facts that a language model may not know, or evidence scattered across several documents. We looked at how to retrieve that evidence without making every question go through the same expensive process.',
  technologies: ['Python', 'FAISS', 'DPR', 'BGE-M3', 'Qwen2.5', 'RAG', 'GRPO'],
  skills: ['Semantic search', 'Vector embeddings', 'LLM integration', 'Retrieval evaluation', 'Experiment design', 'Adaptive retrieval'],
  hideLeadImage: true,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/semantic-document-retrieval/thumbnail.png', width: 1774, height: 887,
      alt: 'Editorial illustration of a research workspace showing a question and the two relevant reported benchmark values',
      caption: 'Conceptual cover illustration using the project’s reported benchmark values; not a screenshot of the original system.',
    },
    {
      src: 'assets/projects/semantic-document-retrieval/baseline-results.png', width: 1440, height: 680,
      alt: 'Exact-match accuracy increased from 54.1 to 64.0 percent on TriviaQA and from 21.8 to 44.9 percent on Natural Questions',
      caption: 'Reported baseline experiments using 1,000 questions per benchmark. The comparison is between no retrieval and single-step DPR retrieval.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I worked on connecting the retrieval and generation modules and running experiments. My part of the integration involved making the retrieved context available to the language model and helping compare answers produced with and without that context.',
        'I wanted to understand whether better retrieval actually translated into better answers, rather than assuming that more context always helped.',
      ],
    },
    {
      heading: 'Finding the missing evidence',
      paragraphs: [
        'Our pipeline represented Wikipedia passages as dense vectors and used a FAISS index to find relevant text for a question. The answer model received both the original question and the retrieved passages.',
        'For a harder question, one search might not provide enough information. Our adaptive design used a small Qwen2.5-0.5B router to decide whether to request more context or stop. The methodology combined BGE-M3 retrieval with a Qwen2.5-7B answer model and explored GRPO for training the router.',
        'The example below uses our own benchmark table to illustrate why a question can require more than one piece of evidence.',
      ],
      retrievalWalkthrough: true,
    },
    {
      heading: 'Results',
      paragraphs: [
        'We compared the same Qwen2.5-7B Instruct checkpoint on 1,000 questions each from TriviaQA and Natural Questions. Adding single-step DPR retrieval raised exact-match accuracy by 9.9 and 23.1 percentage points, respectively. On Natural Questions, the accuracy more than doubled.',
        'The retrieved passages contained the reference answer in 68.66% of TriviaQA cases and 66.24% of Natural Questions cases. That gave us a separate measure of the retriever, beyond whether the final answer was correct. These figures are the single-step baseline, rather than a measured improvement from the adaptive router.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'The integration made me think about RAG as a systems problem. Retrieving useful context and turning that context into a correct answer are separate challenges. Testing them separately helps identify where the pipeline needs improvement.',
        'I also learned to consider the cost of searching. Another retrieval step is useful only when the extra evidence justifies the additional computation and context.',
      ],
    },
  ],
  links: [],
};

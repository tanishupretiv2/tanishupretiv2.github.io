function RagEvidenceWalkthrough() {
  const [step, setStep] = React.useState(0);
  const passages = [
    { title: 'TriviaQA', before: '54.1%', after: '64.0%', gain: '+9.9 pp' },
    { title: 'Natural Questions', before: '21.8%', after: '44.9%', gain: '+23.1 pp' },
  ];

  return (
    <figure className="my-8 border-y border-[#34383e] py-6">
      <h4 className="mb-2 text-xl font-semibold leading-snug">
        Which benchmark benefited more from retrieval?
      </h4>
      <p className="text-sm text-[#b7c3cc]">
        Compare the evidence before forming an answer.
      </p>
      <div className="mt-5 space-y-4" aria-live="polite">
        {passages.slice(0, step === 0 ? 1 : 2).map((passage) => (
          <div key={passage.title} className="border-l-2 border-[#a9c8b5] pl-4">
            <div className="mb-2 font-semibold">{passage.title}</div>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="m text-[#b7c3cc]">{passage.before}</span>
              <span aria-hidden="true">→</span>
              <span className="font-semibold text-[#a9c8b5]">{passage.after}</span>
              <span className="m text-[#b7c3cc]">{passage.gain}</span>
            </div>
            <div className="mt-1 text-xs text-[#b7c3cc]">No retrieval → single-step RAG</div>
          </div>
        ))}
        {step === 0 && <p className="text-sm">One result is not enough to compare both benchmarks.</p>}
        {step === 1 && <p className="text-sm">Both results are available. No further retrieval is needed for this comparison.</p>}
        {step === 2 && (
          <p className="border-t border-[#34383e] pt-4">
            <strong>Natural Questions.</strong> Retrieval improved exact-match accuracy by 23.1 percentage points, compared with 9.9 for TriviaQA.
          </p>
        )}
      </div>
      <button
        type="button"
        className="m mt-4 inline-flex items-center gap-2 rounded border border-[#636b70] px-3 py-2 text-sm hover:border-[#a9c8b5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a9c8b5]"
        onClick={() => setStep((current) => current === 2 ? 0 : current + 1)}
      >
        {step === 0 ? 'Retrieve second result' : step === 1 ? 'Show supported answer' : 'Restart example'}
      </button>
      <figcaption className="mt-4 text-xs text-[#b7c3cc]">
        Illustrative walkthrough using reported benchmark data, not live inference or a saved model response.
      </figcaption>
    </figure>
  );
}

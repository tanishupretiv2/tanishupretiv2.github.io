import os
os.environ.setdefault("GRADIO_ANALYTICS_ENABLED","False")
import gradio as gr
# Recovered original examples and outputs (Nov 3, 2026). This replay
# does not perform new inference or claim to have the missing checkpoints.
results = {
    "The film was painfully dull and completely predictable .": ("Subjective", "1.0000", "Subjective", "1.0000"),
    "A detective travels to another city to find her missing brother .": ("Objective", "0.0016", "Objective", "0.0016"),
    "The film follows the characters through their ordinary daily routines .": ("Subjective", "0.6465", "Objective", "0.2036"),
    "The ending is surprisingly quiet .": ("Subjective", "0.9941", "Subjective", "0.9869"),
}
def classify(sentence):
    key = " ".join(sentence.split())
    if key not in results:
        raise gr.Error("Only the four recorded examples are available in this replay.")
    return results[key]
demo = gr.Interface(
    fn=classify,
    inputs=gr.Textbox(label="Sentence", lines=2),
    outputs=[
        gr.Textbox(label="Baseline classification"),
        gr.Textbox(label="Baseline P(subjective)"),
        gr.Textbox(label="CNN classification"),
        gr.Textbox(label="CNN P(subjective)"),
    ],
    title="Subjective / Objective Classifier",
    examples=[[s] for s in results],
    cache_examples=False,
    analytics_enabled=False,
)
if __name__ == "__main__":
    demo.launch(server_name="127.0.0.1",server_port=7866,share=False,show_error=True)

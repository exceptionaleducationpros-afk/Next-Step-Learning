"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Subject = "Math" | "Reading" | "Writing" | "Science" | "Social Studies" | "Learning Strategies";
type Question = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  skill: string;
  explanation: string;
  lessonSlug: string;
  lessonTitle: string;
  recommendation: string;
};

const diagnostics: Record<Subject, Question[]> = {
  Math: [
    { id: "math-1", prompt: "What is the best first step to solve 3x + 2 = 14?", options: ["Divide both sides by 3", "Subtract 2 from both sides", "Add 2 to both sides"], answer: 1, skill: "Two-step equations", explanation: "Undo addition first: subtract 2 from both sides, then divide by 3.", lessonSlug: "solving-two-step-equations", lessonTitle: "Solving Two-Step Equations", recommendation: "Practice reversing operations and keeping both sides of an equation balanced." },
    { id: "math-2", prompt: "What number comes next: 4, 9, 14, 19, …?", options: ["22", "23", "24"], answer: 2, skill: "Arithmetic sequences", explanation: "The sequence increases by 5 each time, so 19 + 5 = 24.", lessonSlug: "arithmetic-sequences", lessonTitle: "Arithmetic Sequences", recommendation: "Find the repeated difference between neighboring terms before predicting the next term." },
    { id: "math-3", prompt: "Solve 5x − 4 = 21.", options: ["x = 5", "x = 4", "x = 17"], answer: 0, skill: "Solving equations", explanation: "Add 4 to get 5x = 25, then divide by 5.", lessonSlug: "solving-two-step-equations", lessonTitle: "Solving Two-Step Equations", recommendation: "Practice undoing the operations in reverse order, then check your answer." },
    { id: "math-4", prompt: "What is the common difference in 12, 9, 6, 3, …?", options: ["−2", "−3", "−4"], answer: 1, skill: "Patterns and common difference", explanation: "Each term decreases by 3.", lessonSlug: "arithmetic-sequences", lessonTitle: "Arithmetic Sequences", recommendation: "Compare consecutive terms and include the sign of the change." },
    { id: "math-5", prompt: "If 2x = 18, what is x?", options: ["9", "16", "20"], answer: 0, skill: "Inverse operations", explanation: "Divide both sides by 2 to get x = 9.", lessonSlug: "solving-two-step-equations", lessonTitle: "Solving Two-Step Equations", recommendation: "Choose the inverse operation that isolates the variable." }
  ],
  Reading: [
    { id: "read-1", prompt: "A paragraph explains that city trees provide shade, absorb rainwater, and support wildlife. What is its main idea?", options: ["Tree roots grow underground", "City trees provide several benefits", "Every city has the same weather"], answer: 1, skill: "Main idea", explanation: "The main idea connects the paragraph's details into one broader point.", lessonSlug: "finding-the-main-idea", lessonTitle: "Finding the Main Idea", recommendation: "State what the whole passage is mostly about, then check that the details support it." },
    { id: "read-2", prompt: "Which detail best supports the idea that walking to school can be beneficial?", options: ["Some backpacks are blue", "Walking can add daily physical activity", "School starts at different times"], answer: 1, skill: "Supporting evidence", explanation: "The detail directly explains one benefit of walking to school.", lessonSlug: "finding-the-main-idea", lessonTitle: "Finding the Main Idea", recommendation: "Choose details that directly support the author's main point." },
    { id: "read-3", prompt: "Maya packed a raincoat after seeing dark clouds. What can you reasonably infer?", options: ["She expects rain may be coming", "She is going swimming", "She forgot the weather"], answer: 0, skill: "Inference", explanation: "An inference combines a clue (dark clouds) with what you know about weather.", lessonSlug: "finding-the-main-idea", lessonTitle: "Finding the Main Idea", recommendation: "Combine a specific text clue with what you already know; avoid guesses unsupported by the text." },
    { id: "read-4", prompt: "A passage describes a plant growing toward a sunny window. Which detail is most relevant to explaining the plant's growth?", options: ["The pot is blue", "The window faces a sunny yard", "The room has a rug"], answer: 1, skill: "Relevant details", explanation: "Sunlight relates directly to a plant's growth, unlike the pot's color or the rug.", lessonSlug: "finding-the-main-idea", lessonTitle: "Finding the Main Idea", recommendation: "Separate relevant evidence from interesting but unrelated details." },
    { id: "read-5", prompt: "Which is usually the strongest summary of a passage?", options: ["A list of every small detail", "One sentence that captures the main idea and key points", "Your opinion about the topic only"], answer: 1, skill: "Summarizing", explanation: "A summary keeps the main point and important details without adding unrelated opinions.", lessonSlug: "finding-the-main-idea", lessonTitle: "Finding the Main Idea", recommendation: "Practice writing a brief summary that keeps the central idea and most important evidence." }
  ],
  Writing: [
    { id: "write-1", prompt: "Which is the strongest topic sentence for a paragraph about school gardens?", options: ["Plants need water.", "School gardens give students hands-on ways to learn about plants.", "I went outside yesterday."], answer: 1, skill: "Topic sentences", explanation: "The sentence gives a clear, focused point that can be supported with details.", lessonSlug: "building-a-clear-paragraph", lessonTitle: "Building a Clear Paragraph", recommendation: "Start with one clear point that the rest of the paragraph can explain or support." },
    { id: "write-2", prompt: "After a topic sentence says that reading daily builds vocabulary, which detail best supports it?", options: ["Reading exposes students to unfamiliar words in context", "Books have different cover colors", "Some classrooms have windows"], answer: 0, skill: "Supporting details", explanation: "The detail directly explains how reading can build vocabulary.", lessonSlug: "building-a-clear-paragraph", lessonTitle: "Building a Clear Paragraph", recommendation: "Use examples, facts, or explanations that connect directly to your main point." },
    { id: "write-3", prompt: "Which sequence is the clearest paragraph structure?", options: ["Closing sentence, unrelated detail, topic sentence", "Topic sentence, supporting details, closing sentence", "Several topic sentences with no details"], answer: 1, skill: "Paragraph structure", explanation: "A clear paragraph introduces its point, supports it, and then wraps it up.", lessonSlug: "building-a-clear-paragraph", lessonTitle: "Building a Clear Paragraph", recommendation: "Organize the paragraph around one point: introduce it, support it, and close it." },
    { id: "write-4", prompt: "Which transition best shows a contrast between two ideas?", options: ["For example", "Similarly", "However"], answer: 2, skill: "Transitions", explanation: "However signals a difference or contrast.", lessonSlug: "building-a-clear-paragraph", lessonTitle: "Building a Clear Paragraph", recommendation: "Choose transitions based on the relationship between ideas: addition, example, sequence, or contrast." },
    { id: "write-5", prompt: "What should a strong closing sentence do?", options: ["Introduce a completely new topic", "Reinforce the paragraph's main point", "Repeat every sentence word for word"], answer: 1, skill: "Closing sentences", explanation: "A closing sentence wraps up the point without opening an unrelated topic.", lessonSlug: "building-a-clear-paragraph", lessonTitle: "Building a Clear Paragraph", recommendation: "End by reinforcing the main point in fresh words." }
  ],
  Science: [
    { id: "science-1", prompt: "In grass → rabbit → fox, where does the rabbit get its energy?", options: ["From the grass", "From the fox", "Directly from sunlight"], answer: 0, skill: "Food chains and energy", explanation: "The rabbit gets energy by eating grass; arrows show energy moving to the organism that eats.", lessonSlug: "understanding-food-chains", lessonTitle: "Understanding Food Chains", recommendation: "Trace the arrows from food to consumer and identify the source of energy." },
    { id: "science-2", prompt: "Which cell structure controls what enters and leaves a cell?", options: ["Cell membrane", "Nucleus", "Chloroplast"], answer: 0, skill: "Cell structures", explanation: "The cell membrane acts as a selective barrier.", lessonSlug: "cell-organelles", lessonTitle: "Cell Organelles", recommendation: "Match each cell structure with the job it performs." },
    { id: "science-3", prompt: "What is the role of a producer such as grass in a food chain?", options: ["It gets energy by eating a fox", "It makes food using an energy source such as sunlight", "It does not need energy"], answer: 1, skill: "Producers", explanation: "Producers make their own food, often using sunlight, and supply energy to the rest of the food chain.", lessonSlug: "understanding-food-chains", lessonTitle: "Understanding Food Chains", recommendation: "Review how producers, consumers, and decomposers contribute to energy flow." },
    { id: "science-4", prompt: "Which cell structure stores DNA and helps direct cell activities?", options: ["Cell membrane", "Nucleus", "Cell wall"], answer: 1, skill: "Cell structures", explanation: "The nucleus contains most of the cell's DNA and helps coordinate activities.", lessonSlug: "cell-organelles", lessonTitle: "Cell Organelles", recommendation: "Review organelle structure and function using a reference chart." },
    { id: "science-5", prompt: "If the number of rabbits in a food chain drops sharply, what may happen to foxes that eat them?", options: ["They may have less food available", "They instantly become producers", "They no longer need energy"], answer: 0, skill: "Ecosystem relationships", explanation: "A drop in prey can reduce the food available to predators and affect the wider ecosystem.", lessonSlug: "understanding-food-chains", lessonTitle: "Understanding Food Chains", recommendation: "Practice explaining how a change in one population can affect other parts of an ecosystem." }
  ],
  "Social Studies": [
    { id: "social-1", prompt: "A town adds a bus route, and more students begin taking the bus. The new route is the…", options: ["Effect", "Cause", "Unrelated detail"], answer: 1, skill: "Cause and effect", explanation: "The new route happened first and helped lead to the change, so it is a cause.", lessonSlug: "cause-and-effect", lessonTitle: "Understanding Cause and Effect", recommendation: "Identify what happened first, then connect it to a result using evidence." },
    { id: "social-2", prompt: "Which source would most directly show what a person wrote in a diary during a historical event?", options: ["A diary entry from that time", "A modern fictional movie", "A current weather forecast"], answer: 0, skill: "Historical sources", explanation: "A diary written at the time is a primary source created by a participant or observer.", lessonSlug: "cause-and-effect", lessonTitle: "Understanding Cause and Effect", recommendation: "Compare sources and ask who created them, when, and for what purpose." },
    { id: "social-3", prompt: "A factory closes, and many nearby workers lose their jobs. The job losses are a likely…", options: ["Cause of the factory closing", "Effect of the factory closing", "Timeline"], answer: 1, skill: "Cause and effect", explanation: "The job losses follow the closure and are a likely effect.", lessonSlug: "cause-and-effect", lessonTitle: "Understanding Cause and Effect", recommendation: "Practice distinguishing an event's causes from the outcomes that follow it." },
    { id: "social-4", prompt: "Why is a timeline useful when studying events?", options: ["It shows events in chronological order", "It proves every event has one cause", "It replaces the need for sources"], answer: 0, skill: "Chronology", explanation: "A timeline makes it easier to see the order in which events occurred.", lessonSlug: "cause-and-effect", lessonTitle: "Understanding Cause and Effect", recommendation: "Put events in chronological order before analyzing how they may be connected." },
    { id: "social-5", prompt: "What is the strongest way to support a claim about why an event happened?", options: ["Use relevant evidence from reliable sources", "Use only a guess", "Choose the first explanation you hear"], answer: 0, skill: "Evidence and claims", explanation: "Relevant evidence helps support a claim and lets readers evaluate the reasoning.", lessonSlug: "cause-and-effect", lessonTitle: "Understanding Cause and Effect", recommendation: "Connect claims to specific evidence and explain how the evidence supports your reasoning." }
  ],
  "Learning Strategies": [
    { id: "study-1", prompt: "Which study plan is the most specific?", options: ["Study science sometime", "Review cell vocabulary for 10 minutes and then self-test", "Do better in class"], answer: 1, skill: "Specific study goals", explanation: "A helpful plan names a task and a manageable time frame.", lessonSlug: "study-strategies", lessonTitle: "Study Strategies", recommendation: "Turn broad goals into a small task with a clear finish point." },
    { id: "study-2", prompt: "What is retrieval practice?", options: ["Copying a page without thinking", "Trying to recall an idea without looking at the answer", "Highlighting every line"], answer: 1, skill: "Retrieval practice", explanation: "Retrieval practice means actively bringing information to mind, then checking it.", lessonSlug: "study-strategies", lessonTitle: "Study Strategies", recommendation: "Practice explaining or recalling key ideas before checking notes." },
    { id: "study-3", prompt: "A task has six directions. What is a useful first step?", options: ["Ignore the directions", "Break them into a short checklist", "Try to remember them all at once"], answer: 1, skill: "Breaking down tasks", explanation: "A checklist turns a large task into visible, manageable steps.", lessonSlug: "study-strategies", lessonTitle: "Study Strategies", recommendation: "Turn directions into a numbered checklist and mark each step as you complete it." },
    { id: "study-4", prompt: "After checking a practice answer, what should you do if it is incorrect?", options: ["Review the reasoning, correct it, and try a similar problem", "Hide the result", "Assume you can never learn it"], answer: 0, skill: "Using feedback", explanation: "Feedback is useful when you use it to adjust a strategy and try again.", lessonSlug: "study-strategies", lessonTitle: "Study Strategies", recommendation: "Use feedback to identify the next small step, then practice the skill again." },
    { id: "study-5", prompt: "Which is a reasonable way to prepare for a quiz over several days?", options: ["Wait until the last minute", "Use brief review sessions on different days", "Read everything once without checking your memory"], answer: 1, skill: "Spacing practice", explanation: "Short review sessions spaced across several days help you revisit material over time.", lessonSlug: "study-strategies", lessonTitle: "Study Strategies", recommendation: "Plan short, repeated practice sessions instead of relying on one long session." }
  ]
};

const subjectOptions: Subject[] = ["Math", "Reading", "Writing", "Science", "Social Studies", "Learning Strategies"];

function getLevel(score: number) {
  if (score <= 1) return { title: "Build the foundations", detail: "Start with a clear example and practice one step at a time." };
  if (score <= 3) return { title: "Practice and connect ideas", detail: "You have some useful building blocks. Focus on the skills you missed and try again." };
  if (score === 4) return { title: "Ready to apply your skills", detail: "You answered most questions correctly. Strengthen one area, then try a more complex example." };
  return { title: "Ready for an extra challenge", detail: "You answered all five questions correctly. Try applying the ideas in a new context or a harder practice set." };
}

export default function StudentDashboardPage() {
  const [subject, setSubject] = useState<Subject>("Math");
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const questions = diagnostics[subject];
  const currentQuestion = questions[questionIndex];
  const correctCount = useMemo(
    () => questions.filter((question) => answers[question.id] === question.answer).length,
    [answers, questions],
  );
  const missedQuestions = questions.filter((question) => answers[question.id] !== question.answer);
  const recommendations = Array.from(
    new Map(missedQuestions.map((question) => [question.lessonSlug, {
      slug: question.lessonSlug,
      title: question.lessonTitle,
      recommendation: question.recommendation,
      skills: missedQuestions.filter((item) => item.lessonSlug === question.lessonSlug).map((item) => item.skill),
    }])).values(),
  );
  const fallbackRecommendation = questions[0];

  function startDiagnostic() {
    setAnswers({});
    setQuestionIndex(0);
    setFinished(false);
    setStarted(true);
  }

  function resetDiagnostic() {
    setStarted(false);
    setFinished(false);
    setAnswers({});
    setQuestionIndex(0);
  }

  return (
    <main id="main" className="container">
      <section className="hero student-hero">
        <div className="doodle" aria-hidden="true">✎ ✦ ? ✦</div>
        <div className="kidcore-sticker-row" aria-label="Your learning tools">
          <span className="kidcore-sticker">CHECK IT</span>
          <span className="kidcore-sticker">FIND YOUR FLOW</span>
          <span className="kidcore-sticker">LEVEL UP</span>
        </div>
        <p className="eyebrow">Student dashboard · Your next step starts here</p>
        <h1>Find your learning starting point.</h1>
        <p>Take a quick subject check-in. See which skills are feeling solid, which ones to practice, and what lesson to try next.</p>
        <p className="small">No name or personal information needed. Your answers stay in this page and are not saved to a student account.</p>
      </section>

      {!started && (
        <section className="card diagnostic-start">
          <p className="eyebrow">01 · Choose a subject</p>
          <h2>What would you like to check in on?</h2>
          <p>Choose one subject for a five-question diagnostic. You can take another subject check whenever you are ready.</p>
          <label htmlFor="diagnostic-subject">Subject</label>
          <select id="diagnostic-subject" value={subject} onChange={(event) => setSubject(event.target.value as Subject)}>
            {subjectOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          <div className="diagnostic-note">
            <strong>What this check-in does:</strong> it estimates a useful practice starting point from a short set of questions. It is not a formal grade placement, diagnosis, or complete measure of what you know.
          </div>
          <div className="actions">
            <button type="button" onClick={startDiagnostic}>Begin 5-question diagnostic →</button>
            <Link className="button secondary" href="/learn">Browse lessons instead</Link>
          </div>
        </section>
      )}

      {started && !finished && currentQuestion && (
        <section className="card diagnostic-question" aria-live="polite">
          <div className="diagnostic-question-top">
            <div>
              <p className="eyebrow">02 · {subject} check-in</p>
              <h2>Question {questionIndex + 1} of {questions.length}</h2>
            </div>
            <span className="diagnostic-counter">{Object.keys(answers).length} answered</span>
          </div>
          <div className="diagnostic-progress" role="progressbar" aria-label="Diagnostic progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={questionIndex + 1}>
            <span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} />
          </div>
          <h3 className="diagnostic-prompt">{currentQuestion.prompt}</h3>
          <fieldset className="diagnostic-options">
            <legend>Choose one answer</legend>
            {currentQuestion.options.map((option, index) => (
              <label key={option} className={answers[currentQuestion.id] === index ? "diagnostic-option is-selected" : "diagnostic-option"}>
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={index}
                  checked={answers[currentQuestion.id] === index}
                  onChange={() => setAnswers((previous) => ({ ...previous, [currentQuestion.id]: index }))}
                />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>
          <div className="actions">
            {questionIndex > 0 && <button type="button" className="button secondary" onClick={() => setQuestionIndex((index) => index - 1)}>← Previous</button>}
            <button type="button" disabled={answers[currentQuestion.id] === undefined} onClick={() => questionIndex === questions.length - 1 ? setFinished(true) : setQuestionIndex((index) => index + 1)}>
              {questionIndex === questions.length - 1 ? "See my recommendations →" : "Next question →"}
            </button>
          </div>
        </section>
      )}

      {finished && (
        <section className="diagnostic-results">
          <article className="hero student-result-hero">
            <p className="eyebrow">03 · Your practice snapshot</p>
            <h2>{getLevel(correctCount).title}</h2>
            <div className="diagnostic-score"><strong>{correctCount}/5</strong><span>correct in {subject}</span></div>
            <p>{getLevel(correctCount).detail}</p>
            <p className="small">This is a starting-point suggestion from five sample questions, not an official grade-level score.</p>
          </article>

          <section className="card">
            <p className="eyebrow">Recommended next steps</p>
            <h2>Here is what to work on next.</h2>
            {missedQuestions.length > 0 ? (
              <>
                <p>Focus on these skills first. You do not need to master everything at once.</p>
                <ul className="diagnostic-skill-list">
                  {missedQuestions.map((question) => (
                    <li key={question.id}>
                      <strong>{question.skill}</strong>
                      <p>{question.recommendation}</p>
                      <p className="small muted">{question.explanation}</p>
                    </li>
                  ))}
                </ul>
                <h3>Lessons matched to your results</h3>
                <div className="grid">
                  {recommendations.map((recommendation) => (
                    <article className="card diagnostic-recommendation" key={recommendation.slug}>
                      <p className="eyebrow">Recommended practice</p>
                      <h3>{recommendation.title}</h3>
                      <p>{recommendation.recommendation}</p>
                      <p className="small muted">Skills: {Array.from(new Set(recommendation.skills)).join(", ")}</p>
                      <Link className="button" href={`/learn/${recommendation.slug}`}>Practice this skill →</Link>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p>You answered all five questions correctly. Keep stretching your thinking by applying the skills in a new setting.</p>
                <div className="card diagnostic-recommendation">
                  <p className="eyebrow">Next challenge</p>
                  <h3>{fallbackRecommendation.lessonTitle}</h3>
                  <p>Try explaining the strategy you used, then make a new example or connect the idea to a real-world situation.</p>
                  <Link className="button" href={`/learn/${fallbackRecommendation.lessonSlug}`}>Open a challenge lesson →</Link>
                </div>
              </>
            )}
            <div className="actions">
              <button type="button" onClick={resetDiagnostic}>Try another subject</button>
              <Link href="/learn" className="button secondary">Browse all lessons</Link>
            </div>
          </section>
        </section>
      )}
    </main>
  );
}
